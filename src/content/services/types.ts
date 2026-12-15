type ServiceSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  ordered?: boolean;
};

export type ServiceContent = {
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  sections: readonly ServiceSection[];
  faq: {
    title: string;
    items: readonly { question: string; answer: string }[];
  };
  cta: {
    title: string;
    body: string;
    label: string;
  };
};
