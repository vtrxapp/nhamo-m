import { Reveal } from "@/components/ui/motion";
import { steps } from "@/content/admissions";

export function Steps({ className = "" }: { className?: string }) {
  return (
    <ol className={className}>
      {steps.map((step, i) => (
        <li key={step.title} className="border-t border-earth/50">
          <Reveal className="grid grid-cols-[3.25rem_1fr] py-6 sm:grid-cols-[6rem_1fr] lg:py-8">
            <span
              aria-hidden="true"
              className="font-display text-[3rem] leading-[0.8] font-medium text-earth sm:text-[4.25rem]"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="type-md">{step.title}</h3>
              <p className="mt-1.5 max-w-[44ch]">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
