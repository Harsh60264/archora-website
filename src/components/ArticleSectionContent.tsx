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
    ? 'text-[14.5px] leading-[1.7] text-[#334155]'
    : 'text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#334155] max-w-[68ch]';

  return (
    <div className={compact ? 'mt-3 space-y-3.5' : 'mt-4 space-y-4 sm:space-y-5'}>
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
                compact ? 'text-[14px] leading-[1.6]' : 'text-[15px] sm:text-[15.5px] leading-[1.68]'
              } text-[#1E293B]`}
            >
              <Check className="w-4 h-4 text-[#0F4C9C] mt-1 shrink-0" strokeWidth={2.5} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {hasTable && table && (
        <figure className="pt-1">
          {table.caption?.trim() && (
            <figcaption className="mb-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0F4C9C]">
              {table.caption.trim()}
            </figcaption>
          )}
          <div className="overflow-x-auto rounded border border-[#DCE4EF] bg-white">
            <table className="w-full text-left border-collapse min-w-[440px]">
              {table.headers.some((h) => h.trim()) && (
                <thead>
                  <tr className="bg-[#0B2545] text-white border-b border-[#0B2545]">
                    {table.headers.map((header, cIdx) => (
                      <th
                        key={cIdx}
                        className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.07em] border-r border-white/12 last:border-r-0"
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
                    className={`border-b border-[#E6EDF5] last:border-b-0 ${
                      rIdx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                    }`}
                  >
                    {table.headers.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 text-[13.5px] leading-[1.55] border-r border-[#E6EDF5] last:border-r-0 ${
                          cIdx === 0 ? 'font-semibold text-[#0B2545]' : 'text-[#334155]'
                        }`}
                      >
                        {row[cIdx] || ', '}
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
        <aside className="rounded border border-[#C6D8EC] bg-[#EDF3FA] px-5 py-4 max-w-[68ch]">
          <p
            className={`${
              compact ? 'text-[13.5px]' : 'text-[14.5px] sm:text-[15px]'
            } leading-[1.68] text-[#0B2545] font-medium`}
          >
            {callout}
          </p>
        </aside>
      )}
    </div>
  );
}
