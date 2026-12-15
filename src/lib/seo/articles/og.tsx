import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ARTICLE_OG_HEIGHT, ARTICLE_OG_WIDTH } from "@/lib/seo/articles/og-path";

const LOGO_WIDTH = 110;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 179) / 325);
const PAPER = "#FAF9F6";
const ACCENT = "#FE5634";

export const articleOgSize = {
  width: ARTICLE_OG_WIDTH,
  height: ARTICLE_OG_HEIGHT,
};

function toDataUri(mime: string, data: Buffer) {
  return `data:${mime};base64,${data.toString("base64")}`;
}

export async function loadArticleOgAssets() {
  const [heading, body, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/GeistSerif-Regular.woff")),
    readFile(join(process.cwd(), "src/assets/fonts/Inter-Regular.woff")),
    readFile(join(process.cwd(), "public/logo/white.svg")),
  ]);

  const paperLogo = Buffer.from(
    logo.toString("utf8").replace(/fill="#F2F3F5"/gi, `fill="${PAPER}"`),
  );

  return {
    fonts: [
      { name: "Geist Serif", data: heading, style: "normal" as const, weight: 400 as const },
      { name: "Inter", data: body, style: "normal" as const, weight: 400 as const },
    ],
    logoSrc: toDataUri("image/svg+xml", paperLogo),
  };
}

type ArticleOgCardProps = {
  title: string;
  label: string;
  logoSrc: string;
};

export function ArticleOgCard({ title, label, logoSrc }: ArticleOgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: ACCENT,
        padding: "72px 80px",
        color: PAPER,
      }}
    >
      <div style={{ display: "flex" }}>
        <img src={logoSrc} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" />
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Geist Serif",
          fontSize: 76,
          fontWeight: 400,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          width: 1000,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          fontFamily: "Inter",
          fontWeight: 400,
          fontSize: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "8px 16px",
            border: "1px solid rgba(250, 249, 246, 0.5)",
            borderRadius: 8,
          }}
        >
          {label}
        </div>
        <div style={{ display: "flex" }}>shipperslab.tech</div>
      </div>
    </div>
  );
}
