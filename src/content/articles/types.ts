export type ArticleEntry = {
  slug: string;
  category: "systems" | "pricing" | "web" | "automation";
  datePublished: string;
  dateModified: string;
  authorId: string;
  published: boolean;
  cover: string;
};

type ArticleTable = {
  caption: string;
  labelColumn: string;
  columns: readonly string[];
  rows: readonly { label: string; cells: readonly string[] }[];
};

type ArticleLink = {
  label: string;
  href: string;
};

type ArticleSection = {
  title: string;
  paragraphs: readonly string[];
  ordered?: boolean;
  items?: readonly string[];
  closing?: string;
  table?: ArticleTable;
  link?: ArticleLink;
  download?: ArticleLink;
};

export type ArticleContent = {
  title: string;
  metaDescription: string;
  excerpt: string;
  coverAlt: string;
  intro: readonly string[];
  sections: readonly ArticleSection[];
  checklist: {
    title: string;
    intro: string;
    items: readonly string[];
    closing: string;
  };
  faq: {
    title: string;
    items: readonly { question: string; answer: string }[];
  };
};

export type ArticleSummary = Pick<ArticleContent, "title" | "excerpt" | "coverAlt">;
