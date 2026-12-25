import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = "Sapthagiri Hatcheries | Empowering the Future of Global Aquaculture";
const description =
  "Sapthagiri Hatcheries breeds, screens and delivers Specific Pathogen Free vannamei post-larvae to shrimp farmers across India.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sapthagirihatcheries.com"),
  title: { default: title, template: "%s | Sapthagiri Hatcheries" },
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", images: ["/images/hero-3.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#123568" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
