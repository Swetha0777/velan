import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { EnquiryBasket } from "@/components/EnquiryBasket";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3DAE49",
};

export const metadata: Metadata = {
  title: {
    default: "VELAN COMMERCIALS | Supermarket & Food-Products Supplier",
    template: "%s | VELAN COMMERCIALS",
  },
  description:
    "VELAN COMMERCIALS — fresh vegetables, leafy greens, seasonal fruits, spices, and dried & processed food products including onion flakes, tomato dry powder, and drumstick dry powder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-mesh-fresh text-ink-900 selection:bg-brand-500 selection:text-white">
        <EnquiryProvider>
          <Navbar />
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <Footer />
          <MobileTabBar />
          <EnquiryBasket />
        </EnquiryProvider>
      </body>
    </html>
  );
}
