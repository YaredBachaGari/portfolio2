import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Unbounded } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yared Gari — Hydraulic engineer turned AI builder",
    template: "%s · Yared Gari",
  },
  description:
    "Full-stack engineer designing agentic systems, LLM pipelines and automation for water, permitting and compliance.",
  authors: [{ name: "Yared Gari" }],
  openGraph: {
    title: "Yared Gari — Hydraulic engineer turned AI builder",
    description:
      "Agents, rules engines & automation for real industries. Full-stack engineer based in Seattle, WA.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#191D29",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-bold text-alice focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Nav />
          <div id="main" className="flex flex-1 flex-col" tabIndex={-1}>
            {children}
          </div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
