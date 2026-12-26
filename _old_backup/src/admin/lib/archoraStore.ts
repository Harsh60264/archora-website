import { JOURNAL_ARTICLES, type JournalArticle } from '../data/archoraData';
import { getSupabaseClient } from './supabase';

export type InquiryStatus = 'New' | 'Reviewed' | 'Scheduled' | 'Archived';

export interface ConsultationInquiry {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  facilityType: string;
  bedScale: string;
  projectStage: string;
  brief: string;
  status: InquiryStatus;
}

type InquiryRow = {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  email: string;
  city: string;
  facility_type: string;
  bed_scale: string;
  project_stage: string;
  brief: string;
  status: InquiryStatus;
};

function inquiryFromRow(row: InquiryRow): ConsultationInquiry {
  return {
    id: row.id,
    createdAt: row.created_at,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    city: row.city,
    facilityType: row.facility_type,
    bedScale: row.bed_scale,
    projectStage: row.project_stage,
    brief: row.brief,
    status: row.status,
  };
}

export async function loadArticles(): Promise<JournalArticle[]> {
  const { data, error } = await getSupabaseClient()
    .from('journal_articles')
    .select('article_data')
    .order('updated_at', { ascending: false });
  if (error) throw new Error(`Could not load journal articles: ${error.message}`);

  const stored = (data ?? []).map((row) => row.article_data as JournalArticle);
  if (!stored.length) return JOURNAL_ARTICLES;

  const byId = new Map(JOURNAL_ARTICLES.map((article) => [article.id, article]));
  const storedIds = new Set(stored.map((article) => article.id));
  const merged = stored.map((article) => {
    const seed = byId.get(article.id);
    return seed
      ? {
          ...seed,
          ...article,
          slug: article.slug || seed.slug,
          metaTitle: article.metaTitle || seed.metaTitle,
          metaDescription: article.metaDescription || seed.metaDescription,
        }

        export async function loadPublishedArticles(): Promise<JournalArticle[]> {
          const { data, error } = await getSupabaseClient()
            .from('journal_articles')
            .select('article_data')
            .eq('status', 'published')
            .order('updated_at', { ascending: false });
          if (error) throw new Error(`Could not load published journal articles: ${error.message}`);
          return (data ?? []).map((row) => row.article_data as JournalArticle);
        }
      : article;
  });
  return [...merged, ...JOURNAL_ARTICLES.filter((article) => !storedIds.has(article.id))];
}

async function uploadDataUrlCover(article: JournalArticle): Promise<JournalArticle> {
  const value = article.customImageUrl;
  if (!value?.startsWith('data:')) return article;

  const response = await fetch(value);
  if (!response.ok) throw new Error(`Could not prepare cover image for "${article.title}".`);
  const blob = await response.blob();
  const extension = blob.type.split('/')[1]?.replace('jpeg', 'jpg') || 'png';
  const path = `${article.id}/${crypto.randomUUID()}.${extension}`;
  const { data, error } = await getSupabaseClient()
    .storage.from('journal-covers')
    .upload(path, blob, { contentType: blob.type || 'image/png', upsert: true });
  if (error) throw new Error(`Could not upload cover image: ${error.message}`);

  const { data: publicUrl } = getSupabaseClient()
    .storage.from('journal-covers')
    .getPublicUrl(data.path);
  return { ...article, customImageUrl: publicUrl.publicUrl };
}

export async function saveArticles(articles: JournalArticle[]): Promise<JournalArticle[]> {
  const client = getSupabaseClient();
  const normalized = await Promise.all(articles.map(uploadDataUrlCover));
  const rows = normalized.map((article) => ({
    id: article.id,
    slug: article.slug,
    status: article.status === 'draft' ? 'draft' : 'published',
    article_data: article,
    updated_at: new Date().toISOString(),
  }));

  if (rows.length) {
    const { error } = await client.from('journal_articles').upsert(rows, { onConflict: 'id' });
    if (error) throw new Error(`Could not save journal articles: ${error.message}`);
  }

  const { data: existing, error: readError } = await client
    .from('journal_articles')
    .select('id');
  if (readError) throw new Error(`Could not verify journal articles: ${readError.message}`);

  const ids = new Set(normalized.map((article) => article.id));
  const removed = (existing ?? []).map((row) => row.id).filter((id) => !ids.has(id));
  if (removed.length) {
    const { error } = await client.from('journal_articles').delete().in('id', removed);
    if (error) throw new Error(`Could not remove deleted articles: ${error.message}`);
  }
  return normalized;
}

export async function resetDefaultArticles(): Promise<JournalArticle[]> {
  return JOURNAL_ARTICLES;
}

export async function loadInquiries(): Promise<ConsultationInquiry[]> {
  const { data, error } = await getSupabaseClient()
    .from('consultation_inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Could not load inquiries: ${error.message}`);
  return ((data ?? []) as InquiryRow[]).map(inquiryFromRow);
}

export async function saveInquiries(inquiries: ConsultationInquiry[]): Promise<void> {
  const client = getSupabaseClient();
  const rows = inquiries.map((inquiry) => ({
    id: inquiry.id,
    created_at: inquiry.createdAt,
    full_name: inquiry.fullName,
    phone: inquiry.phone,
    email: inquiry.email,
    city: inquiry.city,
    facility_type: inquiry.facilityType,
    bed_scale: inquiry.bedScale,
    project_stage: inquiry.projectStage,
    brief: inquiry.brief,
    status: inquiry.status,
  }));

  if (rows.length) {
    const { error } = await client.from('consultation_inquiries').upsert(rows);
    if (error) throw new Error(`Could not update inquiries: ${error.message}`);
  }

  const { data: existing, error: readError } = await client
    .from('consultation_inquiries')
    .select('id');
  if (readError) throw new Error(`Could not verify inquiries: ${readError.message}`);
  const ids = new Set(inquiries.map((inquiry) => inquiry.id));
  const removed = (existing ?? []).map((row) => row.id).filter((id) => !ids.has(id));
  if (removed.length) {
    const { error } = await client.from('consultation_inquiries').delete().in('id', removed);
    if (error) throw new Error(`Could not delete inquiries: ${error.message}`);
  }
}

export async function submitInquiry(input: {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  brief: string;
  facilityType?: string;
  bedScale?: string;
  projectStage?: string;
}): Promise<void> {
  const { error } = await getSupabaseClient().from('consultation_inquiries').insert({
    full_name: input.fullName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    city: input.city.trim(),
    brief: input.brief.trim(),
    facility_type: input.facilityType ?? '',
    bed_scale: input.bedScale ?? '',
    project_stage: input.projectStage ?? '',
    status: 'New',
  });
  if (error) throw new Error(`Could not save inquiry: ${error.message}`);
}

export async function updateAdminPassword(password: string): Promise<void> {
  const { error } = await getSupabaseClient().auth.updateUser({ password });
  if (error) throw new Error(`Could not update password: ${error.message}`);
}
