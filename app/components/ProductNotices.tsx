import Image from 'next/image';
import type { Notice } from '@/lib/product-notices';

export default function ProductNotices({ notices }: { notices: Notice[] }) {
  if (notices.length === 0) return null;

  return (
    <div className="mt-8 border border-[#333] divide-y divide-[#333]">
      {notices.map((notice, i) => (
        <details key={i} className="group">
          <summary className="flex items-center justify-between gap-4 px-4 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-3">
              {/* The title beside it says the same thing, so screen readers skip it. */}
              {notice.symbol && (
                <Image src={notice.symbol} alt="" width={24} height={24} className="w-6 h-6 flex-none object-contain" />
              )}
              <span>
                <span className="block text-xs font-bold uppercase tracking-widest">{notice.title}</span>
                {notice.summary && (
                  <span className="block mt-1 text-xs text-[#aaaaaa]">{notice.summary}</span>
                )}
              </span>
            </span>
            <span aria-hidden="true" className="text-lg leading-none text-[#888888] transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div
            className="px-4 pb-4 text-xs text-[#aaaaaa] leading-relaxed [&_em]:not-italic [&_i]:not-italic [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4 [&_a]:text-link [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: notice.html }}
          />
        </details>
      ))}
    </div>
  );
}
