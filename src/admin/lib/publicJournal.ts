import { BUILT_IN_COVERS } from '../components/MediaCrops';
import type { JournalArticle } from '../data/archoraData';
import { getSupabaseClient } from './supabase';

export interface PublicJournalArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  image: string;
  content: Array<
    | { type: 'paragraph' | 'heading2' | 'heading3' | 'callout'; text: string }
    | { type: 'bullets'; items: string[] }
    | { type: 'table'; headers: string[]; rows: string[][] }
  >;
}

export function toPublicJournalArticle(article: JournalArticle): PublicJournalArticle {
  const content: PublicJournalArticle['content'] = [];
  for (const section of article.sections ?? []) {
    if (section.heading.trim()) content.push({ type: 'heading2', text: section.heading });
    const paragraphs = section.paragraphs?.length
      ? section.paragraphs
      : section.body.trim()
        ? [section.body]
        : [];
    paragraphs.forEach((text) => content.push({ type: 'paragraph', text }));
    if (section.bullets?.length) content.push({ type: 'bullets', items: section.bullets });
    if (section.table?.headers.length) {
      content.push({ type: 'table', headers: section.table.headers, rows: section.table.rows });
    }
    if (section.callout) content.push({ type: 'callout', text: section.callout });
  }
  if (article.keyTakeaways?.length) {
    content.push({ type: 'heading2', text: 'Key Takeaways' });
    content.push({ type: 'bullets', items: article.keyTakeaways });
  }

  return {
    id: article.id,
    slug: article.slug || article.id,
    category: article.category,
    title: article.title,
    metaTitle: article.metaTitle || article.title,
    metaDescription: article.metaDescription || article.excerpt,
    excerpt: article.excerpt,
    date: article.date,
    readTime: article.readTime,
    author: article.author || 'ARCHORA Editorial Desk',
    tags: article.tags,
    image:
      article.customImageUrl ||
      BUILT_IN_COVERS[article.coverId ?? 'blueprint']?.spec.src ||
      '/images/journal/hospital-planning-and-designing.jpg',
    content,
  };
}

export async function loadPublishedJournalArticles(): Promise<PublicJournalArticle[]> {
  const { data, error } = await getSupabaseClient()
    .from('journal_articles')
    .select('article_data')
    .eq('status', 'published')
    .order('updated_at', { ascending: false });
  if (error) throw new Error(`Could not load published journal articles: ${error.message}`);
  return (data ?? []).map((row) => toPublicJournalArticle(row.article_data as JournalArticle));
}

export async function loadPublishedJournalArticle(slug: string): Promise<PublicJournalArticle | null> {
  const { data, error } = await getSupabaseClient()
    .from('journal_articles')
    .select('article_data')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) throw new Error(`Could not load journal article: ${error.message}`);
  return data ? toPublicJournalArticle(data.article_data as JournalArticle) : null;
}
