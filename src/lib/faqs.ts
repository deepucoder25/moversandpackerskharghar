// Turns the sections of the FAQs page into groups of questions, for the page and for search engines.
import type { PageContent } from './api';

type Faq = PageContent['faqs'][number];
const text = (html: string) => html.replace(/<[^>]+>/g, '').trim();

export function faqGroups(page: PageContent): { title: string; items: Faq[] }[] {
  const groups = page.sections.map((s) => ({
    title: s.heading,
    items: s.html.split(/<h3[^>]*>/).slice(1).map((part) => {
      const [question, html = ''] = part.split('</h3>');
      return { question, html, answerText: text(html) };
    }),
  }));
  // Questions added under "Common questions" in the admin panel.
  if (page.faqs.length) groups.push({ title: 'More questions', items: page.faqs });
  return groups.filter((g) => g.items.length);
}
