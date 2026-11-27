import {useState} from 'react';
import {BookOpen, ChevronDown, ExternalLink} from 'lucide-react';
import type {UiLocaleBundle} from '../types/story';

interface EditorialGuideProps {
  bundle: UiLocaleBundle;
}

export function EditorialGuide({bundle}: EditorialGuideProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="guide" className="scroll-mt-20 border-t border-[#E2E8F0] py-12">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
          {bundle.guide.sectionTitle}
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-slate-600">
          {bundle.guide.sectionSubtitle}
        </p>

        <nav
          aria-label="Guide chapters"
          className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#1E40AF]"
        >
          {bundle.guide.sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.anchor}`}
              className="hover:underline underline-offset-4"
            >
              {sec.title}
            </a>
          ))}
          <a href="#faq" className="hover:underline underline-offset-4">
            {bundle.guide.faqTitle}
          </a>
        </nav>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {bundle.guide.sections.map((sec) => (
          <article
            key={sec.id}
            id={sec.anchor}
            className="scroll-mt-20 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6"
          >
            <h3 className="text-lg font-bold text-[#1E293B]">{sec.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{sec.lead}</p>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#1E293B]">
              {sec.bullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E40AF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3.5">
                <p className="text-xs font-semibold text-slate-500">
                  {bundle.guide.flatLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {sec.contrastBad}
                </p>
              </div>
              <div className="rounded-lg bg-amber-50/55 p-3.5">
                <p className="text-xs font-semibold text-[#D97706]">
                  {bundle.guide.aliveLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E293B]">
                  {sec.contrastGood}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="no-print mt-12 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="inline-flex items-center gap-2 text-lg font-bold text-[#1E293B]">
              <BookOpen className="h-5 w-5 text-[#1E40AF]" aria-hidden="true" />
              {bundle.guide.affiliateTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {bundle.guide.affiliateSubtitle}
            </p>
          </div>
          <span className="text-xs text-slate-400">
            {bundle.guide.affiliateDisclosure}
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bundle.guide.affiliates.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div>
                <p className="text-xs font-semibold text-[#D97706]">{item.category}</p>
                <h4 className="mt-1.5 text-sm font-bold text-[#1E293B]">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
              >
                {item.ctaLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div id="faq" className="scroll-mt-20 mt-12 max-w-3xl">
        <h3 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
          {bundle.guide.faqTitle}
        </h3>
        <div className="mt-5 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          {bundle.guide.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="p-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-start text-sm font-bold text-[#1E293B] sm:text-base"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
