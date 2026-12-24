import type { Metadata } from "next";
import { Cormorant, Jost, Manrope } from "next/font/google";
import { SideRail } from "@/components/layout/SideRail";
import { Footer } from "@/components/layout/Footer";
import { ChatProvider } from "@/components/chat/ChatWidget";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
// Stand-ins for the licensed Futura and Canela faces used in the Figma file.
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "500"], display: "swap" });
const cormorant = Cormorant({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300", "400"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Gera Developments", template: "%s | Gera Developments" },
  description: "Gera Developments — WellnessCentric™ and ChildCentric® homes in Pune and Goa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables sit on <html> so the :root font stacks in globals.css can resolve them.
    <html lang="en-IN" className={`${manrope.variable} ${jost.variable} ${cormorant.variable}`}>
      <body>
        <ChatProvider>
          <SideRail />
          <div className="lg:pl-[var(--rail-width)]">
            <main>{children}</main>
            <Footer />
          </div>
        </ChatProvider>
      </body>
    </html>
  );
}
