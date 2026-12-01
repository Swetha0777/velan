import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export interface FallbackEnquiryRecord {
  timestamp: string;
  reason: string;
  topic: string;
  name: string;
  location: string;
  phoneOrEmail: string;
  message: string;
  basketSummary: string;
}

/**
 * Appends an enquiry to a server-side JSONL file so leads are preserved
 * even if WhatsApp Cloud API credentials are missing or the request fails.
 */
export async function saveEnquiryFallback(
  record: FallbackEnquiryRecord
): Promise<void> {
  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    const filePath = path.join(dir, "enquiries-fallback.jsonl");
    await appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
  } catch (err) {
    console.error("Failed to write enquiry fallback log:", err);
  }
}
