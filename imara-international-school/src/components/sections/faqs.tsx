import { Plus } from "lucide-react";
import { faqs } from "@/content/admissions";

export function Faqs({ count = faqs.length }: { count?: number }) {
  return (
    <div className="border-b border-earth/50">
      {faqs.slice(0, count).map((faq) => (
        <details
          key={faq.question}
          name="faq"
          className="faq group border-t border-earth/50"
        >
          <summary className="type-sm flex min-h-16 list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-6 shrink-0 transition-transform duration-500 ease-settle group-open:rotate-45"
            />
          </summary>
          <p className="max-w-[58ch] pb-7">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
