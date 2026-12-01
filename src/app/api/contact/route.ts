import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { saveEnquiryFallback } from "@/lib/enquiryFallback";

interface BasketItemInput {
  name?: unknown;
  qty?: unknown;
}

interface ContactRequestBody {
  topic?: unknown;
  name?: unknown;
  location?: unknown;
  phoneOrEmail?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
  turnstileToken?: unknown;
  basketItems?: unknown;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function formatBasketSummary(rawItems: unknown): string {
  if (!Array.isArray(rawItems) || rawItems.length === 0) return "";
  const lines = rawItems
    .slice(0, 20)
    .map((item: BasketItemInput) => {
      const itemName = cleanString(item?.name, 80);
      const qty =
        typeof item?.qty === "number" && Number.isFinite(item.qty) && item.qty > 0
          ? Math.floor(item.qty)
          : 1;
      return itemName ? `${itemName} x${qty}` : "";
    })
    .filter(Boolean);
  return lines.join(", ");
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string
): Promise<boolean> {
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  let body: ContactRequestBody;
  try {
    body = (await req.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept bot submissions without forwarding
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim()) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many enquiries sent. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const topic = cleanString(body.topic, 120) || "General Product Enquiry";
  const name = cleanString(body.name, 100);
  const location = cleanString(body.location, 120);
  const phoneOrEmail = cleanString(body.phoneOrEmail, 120);
  const message = cleanString(body.message, 800);
  const basketSummary = formatBasketSummary(body.basketItems);

  if (!name || !location || !phoneOrEmail || !message) {
    return NextResponse.json(
      { ok: false, error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = cleanString(body.turnstileToken, 2048);
    if (!token || !(await verifyTurnstile(token, turnstileSecret, clientIp))) {
      return NextResponse.json(
        { ok: false, error: "CAPTCHA verification failed. Please try again." },
        { status: 400 }
      );
    }
  }

  const waToken = process.env.WA_TOKEN;
  const phoneNumberId = process.env.PHONE_NUMBER_ID;
  const ownerNumber = process.env.OWNER_NUMBER;
  const templateName = process.env.WA_TEMPLATE_NAME || "new_enquiry";
  const templateLang = process.env.WA_TEMPLATE_LANG || "en";

  const baseRecord = {
    timestamp: new Date().toISOString(),
    topic,
    name,
    location,
    phoneOrEmail,
    message,
    basketSummary,
  };

  if (!waToken || !phoneNumberId || !ownerNumber) {
    await saveEnquiryFallback({
      ...baseRecord,
      reason: "missing_whatsapp_env",
    });
    return NextResponse.json(
      {
        ok: false,
        fallbackSaved: true,
        error:
          "WhatsApp delivery is not configured yet. Your enquiry has been saved to the server log.",
      },
      { status: 503 }
    );
  }

  const param1 = `${name} (${topic})`.slice(0, 200);
  const param2 = `${phoneOrEmail} | ${location}`.slice(0, 200);
  const combinedBody = basketSummary
    ? `${message} [Basket: ${basketSummary}]`
    : message;
  const param3 = combinedBody.slice(0, 900);

  try {
    const waRes = await fetch(
      `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${waToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: ownerNumber,
          type: "template",
          template: {
            name: templateName,
            language: { code: templateLang },
            components: [
              {
                type: "body",
                parameters: [
                  { type: "text", text: param1 },
                  { type: "text", text: param2 },
                  { type: "text", text: param3 },
                ],
              },
            ],
          },
        }),
      }
    );

    if (!waRes.ok) {
      const errorText = await waRes.text().catch(() => "");
      console.error("WhatsApp Cloud API error:", waRes.status, errorText);
      await saveEnquiryFallback({
        ...baseRecord,
        reason: `whatsapp_http_${waRes.status}`,
      });
      return NextResponse.json(
        {
          ok: false,
          fallbackSaved: true,
          error:
            "Unable to deliver to WhatsApp right now. Your enquiry has been saved.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("WhatsApp Cloud API request failed:", err);
    await saveEnquiryFallback({
      ...baseRecord,
      reason: "whatsapp_network_error",
    });
    return NextResponse.json(
      {
        ok: false,
        fallbackSaved: true,
        error:
          "Unable to reach WhatsApp service right now. Your enquiry has been saved.",
      },
      { status: 502 }
    );
  }
}
