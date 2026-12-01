import Container from './Container';
import Eyebrow from './Eyebrow';
import GradientText from './GradientText';

export default function FAQSection({
  id = 'faq',
  eyebrow = 'FREQUENTLY ASKED QUESTIONS',
  title = 'Common questions, answered clearly.',
  items = [],
  groupName = 'faq',
}) {
  if (!items.length) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="mb-10 max-w-[680px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-heading`} className="text-[clamp(1.85rem,3vw,2.5rem)] text-slate-900">
            <GradientText>{title}</GradientText>
          </h2>
        </div>

        <div className="grid gap-4">
          {items.map((item, index) => (
            <details
              key={item.question}
              name={groupName}
              open={index === 0}
              className="glass-panel group rounded-2xl p-6 shadow-glass transition-shadow hover:shadow-glass-lg"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.05rem] font-semibold text-navy [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-navy/15 text-sm font-bold text-navy transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[78ch] text-[0.95rem] leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
