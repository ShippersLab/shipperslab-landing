import { GeistSerif } from "geist/font/serif/variable";
import { Inter } from "next/font/google";

const fontSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const fontVariables = [fontSans, GeistSerif].map((font) => font.variable).join(" ");
