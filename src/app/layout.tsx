import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { MotionRoot } from "@/components/motion";
import { themeInitScript } from "@/components/theme-toggle";
import "./globals.css";

// Plus Jakarta Sans: rekomendasi design system (SaaS, B2B, dashboard), dirancang di Indonesia
// Instrument Serif miring: aksen satu frasa per layar, sama dengan baris kedua headline landing
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: "italic" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "RAB Mate: aplikasi RAB, invoice, dan BAST untuk kontraktor", template: "%s · RAB Mate" },
  description: "Susun RAB, tagih per termin, dan terbitkan BAST dengan kop surat, cap, dan tanda tangan perusahaan Anda.",
};

export const viewport: Viewport = { themeColor: "#f8fafc" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} ${serif.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full">
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
