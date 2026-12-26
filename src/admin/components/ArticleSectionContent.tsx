import { Check } from 'lucide-react';
import type { JournalArticleSection } from '../data/archoraData';

interface ArticleSectionContentProps {
  section: JournalArticleSection;
  compact?: boolean;
}

export function ArticleSectionContent({ section, compact = false }: ArticleSectionContentProps) {
  const splitBodyParagraphs = section.body
    ? section.body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const allParagraphs = [
    ...splitBodyParagraphs,
    ...(section.paragraphs || []).map((p) => p.trim()).filter(Boolean),
  ];

  const bullets = (section.bullets || []).map((b) => b.trim()).filter(Boolean);
  const callout = section.callout?.trim();
  const table = section.table;
  const hasTable =
    Boolean(table) &&
    ((table?.headers?.some((h) => h.trim()) ?? false) ||
      (table?.rows?.some((r) => r.some((c) => c.trim())) ?? false));

  const bodyTextClass = compact
    ? 'text-[14.5px] leading-[1.7] text-slate-300'
    : 'text-[15px] sm:text-[17px] leading-[1.74] sm:leading-[1.85] text-slate-300 max-w-[68ch]';

  return (
    <div className={compact ? 'mt-2.5 space-y-3.5' : 'mt-3.5 sm:mt-4 space-y-4 sm:space-y-5'}>
      {allParagraphs.map((paragraph, idx) => (
        <p key={idx} className={`${bodyTextClass} whitespace-pre-line`}>
          {paragraph}
        </p>
      ))}

      {bullets.length > 0 && (
        <ul className={compact ? 'space-y-2' : 'space-y-2.5 max-w-[68ch]'}>
          {bullets.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2.5 ${
                compact ? 'text-[14px] leading-[1.6]' : 'text-[15px] sm:text-[16px] leading-[1.68]'
              } text-slate-200`}
            >
              <span className="mt-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#2DD4BF]/20 border border-[#5EEAD4]/55 text-[#5EEAD4] shrink-0">
                <Check className="w-2.5 h-2.5" strokeWidth={2.8} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {hasTable && table && (
        <figure className="pt-1">
          {table.caption?.trim() && (
            <figcaption className="mb-2.5 text-[12px] font-mono font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
              {table.caption.trim()}
            </figcaption>
          )}
          <div className="overflow-x-auto rounded-2xl border border-sky-200/18 bg-[#091930]/85 shadow-[0_14px_34px_-18px_rgba(2,8,22,0.85)]">
            <table className="w-full text-left border-collapse min-w-[440px]">
              {table.headers.some((h) => h.trim()) && (
                <thead>
                  <tr className="bg-gradient-to-r from-[#0e3b68] via-[#0b4f82] to-[#0e3b68] border-b border-sky-200/20">
                    {table.headers.map((header, cIdx) => (
                      <th
                        key={cIdx}
                        className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.09em] text-[#FAF0D4] border-r border-sky-200/12 last:border-r-0"
                      >
                        {header || `Column ${cIdx + 1}`}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`border-b border-sky-200/10 last:border-b-0 ${
                      rIdx % 2 === 1 ? 'bg-sky-200/[0.03]' : ''
                    }`}
                  >
                    {table.headers.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 text-[13.5px] leading-[1.55] border-r border-sky-200/10 last:border-r-0 ${
                          cIdx === 0 ? 'font-medium text-white' : 'text-slate-200/90'
                        }`}
                      >
                        {row[cIdx] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )}

      {callout && (
        <aside className="rounded-2xl border-l-[3px] border-l-[#ECC878] border border-[#ECC878]/25 bg-gradient-to-r from-[#ECC878]/[0.1] via-[#102648]/60 to-transparent px-4 sm:px-5 py-3.5 sm:py-4 max-w-[68ch]">
          <p
            className={`${
              compact ? 'text-[13.5px]' : 'text-[14.5px] sm:text-[15.5px]'
            } italic leading-[1.68] text-[#FAF0D4]`}
          >
            {callout}
          </p>
        </aside>
      )}
    </div>
  );
}
