export { TASKS } from '@/constants/tasks';

export const FAQ_ITEMS = Array.from({ length: 6 }, (_, index) => ({
  question: `page.tasks.section.faq.${index}.question` as MessagePath,
  answer: `page.tasks.section.faq.${index}.answer` as MessagePath
}));
