import {useMemo, useState} from 'react';
import {
  Bookmark,
  CheckCircle2,
  PlusCircle,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type {
  LangCode,
  TechniqueCategory,
  TechniqueDefinition,
  UiLocaleBundle,
} from '../types/story';

interface TechniqueLibraryProps {
  lang: LangCode;
  bundle: UiLocaleBundle;
  techniques: TechniqueDefinition[];
  masteredIds: string[];
  bookmarkedIds: string[];
  challengeAnswers: Record<string, string>;
  onToggleMastered: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSelectChallengeOption: (techniqueId: string, optionId: string) => void;
  onInsertSnippet: (category: TechniqueCategory, snippet: string) => void;
}

const CATEGORIES: Array<'all' | TechniqueCategory> = [
  'all',
  'hooks',
  'twists',
  'callbacks',
  'pacing',
  'endings',
];

export function TechniqueLibrary({
  lang,
  bundle,
  techniques,
  masteredIds,
  bookmarkedIds,
  challengeAnswers,
  onToggleMastered,
  onToggleBookmark,
  onSelectChallengeOption,
  onInsertSnippet,
}: TechniqueLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | TechniqueCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [onlyMastered, setOnlyMastered] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return techniques.filter((tech) => {
      if (selectedCategory !== 'all' && tech.category !== selectedCategory) {
        return false;
      }
      if (onlyBookmarked && !bookmarkedIds.includes(tech.id)) {
        return false;
      }
      if (onlyMastered && !masteredIds.includes(tech.id)) {
        return false;
      }
      if (!q) return true;
      const loc = tech.locales[lang] ?? tech.locales.en;
      const haystack = `${loc.title} ${loc.tagline} ${loc.howToApply} ${loc.afterAlive} ${bundle.categories[tech.category]}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [
    techniques,
    selectedCategory,
    onlyBookmarked,
    onlyMastered,
    searchQuery,
    bookmarkedIds,
    masteredIds,
    lang,
    bundle.categories,
  ]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setOnlyBookmarked(false);
    setOnlyMastered(false);
  };

  return (
    <section id="techniques" className="scroll-mt-20 py-10">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
            {bundle.library.sectionTitle}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            {bundle.library.sectionSubtitle}
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                {bundle.categories[cat]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={bundle.library.searchPlaceholder}
              aria-label={bundle.library.searchPlaceholder}
              className="min-h-[40px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] ps-9 pe-3 py-1.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`min-h-[38px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                onlyBookmarked
                  ? 'border-[#D97706] bg-amber-50 text-[#D97706]'
                  : 'border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {bundle.library.filterBookmarked}
            </button>
            <button
              type="button"
              onClick={() => setOnlyMastered((v) => !v)}
              className={`min-h-[38px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                onlyMastered
                  ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                  : 'border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {bundle.library.filterMastered}
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
          <p className="text-sm text-slate-600">{bundle.library.emptyState}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-[40px] cursor-pointer rounded-lg bg-[#1E293B] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {bundle.library.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((tech) => {
            const loc = tech.locales[lang] ?? tech.locales.en;
            const isMastered = masteredIds.includes(tech.id);
            const isBookmarked = bookmarkedIds.includes(tech.id);
            const chosenOptionId = challengeAnswers[tech.id];
            const chosenOption = loc.options.find((o) => o.id === chosenOptionId);

            return (
              <article
                key={tech.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1E40AF]">
                        {bundle.categories[tech.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{bundle.arc.stages[tech.stage].shortTime}</span>
                    </div>

                    {isMastered && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {bundle.library.masteredDone}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[#1E293B]">{loc.title}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">{loc.tagline}</p>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-slate-500">
                      {bundle.library.howToLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#1E293B]">
                      {loc.howToApply}
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-3.5">
                      <p className="text-xs font-semibold text-slate-500">
                        {bundle.library.beforeLabel}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                        {loc.beforeFlat}
                      </p>
                    </div>
                    <div className="rounded-lg bg-amber-50/55 p-3.5">
                      <p className="text-xs font-semibold text-[#D97706]">
                        {bundle.library.afterLabel}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B] whitespace-pre-line">
                        {loc.afterAlive}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-[#1E40AF]">
                      {bundle.library.challengeLabel} · {loc.challengePrompt}
                    </p>

                    <div className="mt-2.5 space-y-2">
                      {loc.options.map((opt) => {
                        const isPicked = chosenOptionId === opt.id;
                        let btnStyle =
                          'border-[#E2E8F0] bg-[#F8FAFC] text-[#1E293B] hover:border-slate-300';
                        if (isPicked && opt.isCorrect) {
                          btnStyle = 'border-[#059669] bg-emerald-50 text-emerald-950';
                        } else if (isPicked && !opt.isCorrect) {
                          btnStyle = 'border-[#D97706] bg-amber-50 text-amber-950';
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onSelectChallengeOption(tech.id, opt.id)}
                            className={`w-full min-h-[40px] cursor-pointer rounded-lg border px-3.5 py-2.5 text-start text-sm leading-snug transition-colors ${btnStyle}`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>

                    {chosenOption && (
                      <div
                        className={`mt-2.5 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed ${
                          chosenOption.isCorrect
                            ? 'bg-emerald-50 text-emerald-900'
                            : 'bg-amber-50 text-amber-900'
                        }`}
                      >
                        {chosenOption.isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                        )}
                        <div>
                          <span className="font-semibold">
                            {chosenOption.isCorrect
                              ? bundle.library.correctTag
                              : bundle.library.tryAgainTag}
                            :
                          </span>{' '}
                          {chosenOption.feedback}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleMastered(tech.id)}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isMastered
                          ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                          : 'border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {isMastered
                        ? bundle.library.masteredDone
                        : bundle.library.markMastered}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(tech.id)}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isBookmarked
                          ? 'border-[#D97706] bg-amber-50 text-[#D97706]'
                          : 'border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      {isBookmarked ? bundle.library.bookmarked : bundle.library.bookmark}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInsertSnippet(tech.category, loc.scriptSnippet)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E293B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                  >
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {bundle.library.useInWorkshop}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
