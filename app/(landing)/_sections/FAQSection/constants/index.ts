const FAQ_INDEXES = [0, 1, 2, 3, 4, 5, 6, 7] as const;

export const FAQ_ITEMS = FAQ_INDEXES.map(
  (index) =>
    ({
      question: `page.home.section.faq.${index}.question`,
      answer: `page.home.section.faq.${index}.answer`
    }) as const
);
