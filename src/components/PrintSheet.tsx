import type {
  LangCode,
  StoryScript,
  TechniqueDefinition,
  UiLocaleBundle,
} from '../types/story';

interface PrintSheetProps {
  lang: LangCode;
  bundle: UiLocaleBundle;
  activeScript: StoryScript;
  techniques: TechniqueDefinition[];
  bookmarkedIds: string[];
  masteredIds: string[];
}

export function PrintSheet({
  lang,
  bundle,
  activeScript,
  techniques,
  bookmarkedIds,
  masteredIds,
}: PrintSheetProps) {
  const savedSet = new Set([...bookmarkedIds, ...masteredIds]);
  const selectedTechniques = techniques.filter((t) => savedSet.has(t.id));

  return (
    <div className="print-only p-4 text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <p className="text-xs font-semibold text-slate-500">{bundle.print.sheetTitle}</p>
        <h1 className="mt-1 text-2xl font-bold">
          {activeScript.title || bundle.workshop.titlePlaceholder}
        </h1>
      </div>

      <div className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
            {bundle.workshop.hookLabel}
          </h2>
          <p className="mt-1 whitespace-pre-line">{activeScript.hook || '—'}</p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
            {bundle.workshop.devLabel}
          </h2>
          <p className="mt-1 whitespace-pre-line">
            {activeScript.developmentAndCallback || '—'}
          </p>
        </div>

        {activeScript.plantedCue.trim() && (
          <div className="rounded border border-slate-300 p-3">
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700">
              {bundle.print.plantedCueLabel}
            </h2>
            <p className="mt-1 font-medium">{activeScript.plantedCue}</p>
          </div>
        )}

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
            {bundle.workshop.twistLabel}
          </h2>
          <p className="mt-1 whitespace-pre-line">
            {activeScript.twistAndEnding || '—'}
          </p>
        </div>

        {activeScript.notes.trim() && (
          <div className="border-t border-slate-200 pt-3">
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
              {bundle.print.notesLabel}
            </h2>
            <p className="mt-1 whitespace-pre-line">{activeScript.notes}</p>
          </div>
        )}
      </div>

      <div className="mt-8 border-t border-slate-300 pt-4">
        <h2 className="text-base font-bold">{bundle.print.savedTechniquesTitle}</h2>
        {selectedTechniques.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">{bundle.print.noSavedTechniques}</p>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {selectedTechniques.map((tech) => {
              const loc = tech.locales[lang] ?? tech.locales.en;
              return (
                <div key={tech.id} className="rounded border border-slate-300 p-2.5">
                  <p className="text-xs font-bold">
                    {bundle.categories[tech.category]} · {loc.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-700">{loc.howToApply}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
