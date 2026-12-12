import { GeistSerif } from "geist/font/serif";
import { DM_Mono, Inter } from "next/font/google";

const fontSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fontMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

export const fontVariables = [fontSans, fontMono, GeistSerif]
  .map((font) => font.variable)
  .join(" ");
