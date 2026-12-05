import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Baloo_2, Poppins } from "next/font/google";
import { MotionConfig } from "motion/react";
import AmbientContours from "@/components/AmbientContours";
import PointerAccent from "@/components/PointerAccent";
import { profile } from "@/data/nawwa";
import "./styles/tokens.css";
import "./styles/main.css";
import "./styles/brand.css";
import { publicAsset } from "@/data/assets";
import { SiteContentProvider } from "@/components/SiteContentProvider";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} | Managerial & Executive Portfolio`,
  description: profile.tagline,
  icons: { icon: publicAsset("/assets/favicon.svg") },
};

export const viewport: Viewport = {
  themeColor: "#cfea43",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${baloo.variable} ${poppins.variable}`}>
      <body id="top">
        <AmbientContours />
        <SiteContentProvider>
          <MotionConfig reducedMotion="user">
            {children}
            <PointerAccent />
          </MotionConfig>
        </SiteContentProvider>
      </body>
    </html>
  );
}
