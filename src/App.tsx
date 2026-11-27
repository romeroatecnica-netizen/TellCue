import {useCallback, useEffect, useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {AdSlot} from './components/AdSlot';
import {EditorialGuide} from './components/EditorialGuide';
import {Header} from './components/Header';
import {PrintSheet} from './components/PrintSheet';
import {ScriptWorkshop} from './components/ScriptWorkshop';
import {StoryArcSvg} from './components/StoryArcSvg';
import {TechniqueLibrary} from './components/TechniqueLibrary';
import {
  SUPPORTED_LANGS,
  VALID_LANG_SET,
  applySeoHeadTags,
  detectInitialLang,
  getCanonicalUrl,
  syncBrowserUrlForLang,
} from './config/seo';
import {TECHNIQUES, getUiBundle} from './i18n';
import type {
  LangCode,
  StoryScript,
  TechniqueCategory,
  WorkspaceState,
} from './types/story';

const STORAGE_KEY = 'tellcue_workspace_v1';

function makeSampleScript(lang: LangCode): StoryScript {
  const bundle = getUiBundle(lang);
  return {
    id: `script-${Date.now()}`,
    title: bundle.workshop.sampleScript.title,
    hook: bundle.workshop.sampleScript.hook,
    developmentAndCallback: bundle.workshop.sampleScript.developmentAndCallback,
    plantedCue: bundle.workshop.sampleScript.plantedCue,
    twistAndEnding: bundle.workshop.sampleScript.twistAndEnding,
    notes: bundle.workshop.sampleScript.notes,
    wpm: 145,
    updatedAt: Date.now(),
  };
}

function loadInitialWorkspace(): WorkspaceState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
        const lang = detectInitialLang(parsed.lang);
        const scripts =
          Array.isArray(parsed.scripts) && parsed.scripts.length > 0
            ? parsed.scripts
            : [makeSampleScript(lang)];
        const activeScriptId = scripts.some((s) => s.id === parsed.activeScriptId)
          ? (parsed.activeScriptId as string)
          : scripts[0].id;
        return {
          version: 1,
          lang,
          scripts,
          activeScriptId,
          masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
          bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
          challengeAnswers:
            parsed.challengeAnswers && typeof parsed.challengeAnswers === 'object'
              ? parsed.challengeAnswers
              : {},
        };
      }
    } catch {
      // Fall back to fresh workspace below
    }
  }

  const initialLang = detectInitialLang(null);
  const sample = makeSampleScript(initialLang);
  return {
    version: 1,
    lang: initialLang,
    scripts: [sample],
    activeScriptId: sample.id,
    masteredIds: [],
    bookmarkedIds: [],
    challengeAnswers: {},
  };
}

export default function App() {
  const [workspace, setWorkspace] = useState<WorkspaceState>(loadInitialWorkspace);

  const bundle = useMemo(() => getUiBundle(workspace.lang), [workspace.lang]);

  const activeScript = useMemo(() => {
    return (
      workspace.scripts.find((s) => s.id === workspace.activeScriptId) ??
      workspace.scripts[0]
    );
  }, [workspace.scripts, workspace.activeScriptId]);

  useEffect(() => {
    applySeoHeadTags(workspace.lang, bundle);
  }, [workspace.lang, bundle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [workspace]);

  const handleChangeLang = useCallback((nextLang: LangCode) => {
    if (!VALID_LANG_SET.has(nextLang)) return;
    syncBrowserUrlForLang(nextLang);
    setWorkspace((prev) => ({
      ...prev,
      lang: nextLang,
    }));
  }, []);

  const handleToggleMastered = useCallback((id: string) => {
    setWorkspace((prev) => {
      const exists = prev.masteredIds.includes(id);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((x) => x !== id)
          : [...prev.masteredIds, id],
      };
    });
  }, []);

  const handleToggleBookmark = useCallback((id: string) => {
    setWorkspace((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((x) => x !== id)
          : [...prev.bookmarkedIds, id],
      };
    });
  }, []);

  const handleSelectChallengeOption = useCallback(
    (techniqueId: string, optionId: string) => {
      setWorkspace((prev) => ({
        ...prev,
        challengeAnswers: {
          ...prev.challengeAnswers,
          [techniqueId]: optionId,
        },
      }));
    },
    [],
  );

  const handleUpdateScript = useCallback((patch: Partial<StoryScript>) => {
    setWorkspace((prev) => ({
      ...prev,
      scripts: prev.scripts.map((s) =>
        s.id === prev.activeScriptId ? {...s, ...patch, updatedAt: Date.now()} : s,
      ),
    }));
  }, []);

  const handleInsertSnippet = useCallback(
    (category: TechniqueCategory, snippet: string) => {
      setWorkspace((prev) => ({
        ...prev,
        scripts: prev.scripts.map((s) => {
          if (s.id !== prev.activeScriptId) return s;
          if (category === 'hooks') {
            return {
              ...s,
              hook: s.hook.trim() ? `${s.hook.trimEnd()}\n${snippet}` : snippet,
              updatedAt: Date.now(),
            };
          }
          if (category === 'callbacks') {
            return {
              ...s,
              developmentAndCallback: s.developmentAndCallback.trim()
                ? `${s.developmentAndCallback.trimEnd()}\n${snippet}`
                : snippet,
              updatedAt: Date.now(),
            };
          }
          return {
            ...s,
            twistAndEnding: s.twistAndEnding.trim()
              ? `${s.twistAndEnding.trimEnd()}\n${snippet}`
              : snippet,
            updatedAt: Date.now(),
          };
        }),
      }));

      const workshopEl = document.getElementById('script-lab');
      workshopEl?.scrollIntoView({behavior: 'smooth'});
    },
    [],
  );

  const handleCreateScript = useCallback(() => {
    const newDoc: StoryScript = {
      id: `script-${Date.now()}`,
      title: '',
      hook: '',
      developmentAndCallback: '',
      plantedCue: '',
      twistAndEnding: '',
      notes: '',
      wpm: 145,
      updatedAt: Date.now(),
    };
    setWorkspace((prev) => ({
      ...prev,
      scripts: [...prev.scripts, newDoc],
      activeScriptId: newDoc.id,
    }));
  }, []);

  const handleLoadSample = useCallback(() => {
    const sample = makeSampleScript(workspace.lang);
    setWorkspace((prev) => ({
      ...prev,
      scripts: prev.scripts.map((s) =>
        s.id === prev.activeScriptId ? {...sample, id: s.id} : s,
      ),
    }));
  }, [workspace.lang]);

  const handleDeleteScript = useCallback((id: string) => {
    setWorkspace((prev) => {
      if (prev.scripts.length <= 1) return prev;
      const remaining = prev.scripts.filter((s) => s.id !== id);
      return {
        ...prev,
        scripts: remaining,
        activeScriptId:
          prev.activeScriptId === id ? remaining[0].id : prev.activeScriptId,
      };
    });
  }, []);

  const handleExportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tellcue-backup-${workspace.lang}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [workspace]);

  const handleImportJson = useCallback((raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
      if (!parsed || !Array.isArray(parsed.scripts) || parsed.scripts.length === 0) {
        return false;
      }
      const nextLang =
        parsed.lang && VALID_LANG_SET.has(parsed.lang) ? parsed.lang : workspace.lang;
      const validScripts: StoryScript[] = parsed.scripts
        .filter((s) => s && typeof s.id === 'string')
        .map((s) => ({
          id: String(s.id),
          title: typeof s.title === 'string' ? s.title : '',
          hook: typeof s.hook === 'string' ? s.hook : '',
          developmentAndCallback:
            typeof s.developmentAndCallback === 'string'
              ? s.developmentAndCallback
              : '',
          plantedCue: typeof s.plantedCue === 'string' ? s.plantedCue : '',
          twistAndEnding:
            typeof s.twistAndEnding === 'string' ? s.twistAndEnding : '',
          notes: typeof s.notes === 'string' ? s.notes : '',
          wpm: typeof s.wpm === 'number' ? s.wpm : 145,
          updatedAt: typeof s.updatedAt === 'number' ? s.updatedAt : Date.now(),
        }));
      if (validScripts.length === 0) return false;

      const nextActive = validScripts.some((s) => s.id === parsed.activeScriptId)
        ? (parsed.activeScriptId as string)
        : validScripts[0].id;

      setWorkspace({
        version: 1,
        lang: nextLang,
        scripts: validScripts,
        activeScriptId: nextActive,
        masteredIds: Array.isArray(parsed.masteredIds)
          ? parsed.masteredIds.filter((id): id is string => typeof id === 'string')
          : [],
        bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
          ? parsed.bookmarkedIds.filter((id): id is string => typeof id === 'string')
          : [],
        challengeAnswers:
          parsed.challengeAnswers && typeof parsed.challengeAnswers === 'object'
            ? parsed.challengeAnswers
            : {},
      });
      syncBrowserUrlForLang(nextLang);
      return true;
    } catch {
      return false;
    }
  }, [workspace.lang]);

  const solvedChallengesCount = useMemo(() => {
    return TECHNIQUES.filter((tech) => {
      const picked = workspace.challengeAnswers[tech.id];
      if (!picked) return false;
      const loc = tech.locales[workspace.lang] ?? tech.locales.en;
      return loc.options.some((o) => o.id === picked && o.isCorrect);
    }).length;
  }, [workspace.challengeAnswers, workspace.lang]);

  const canonicalUrl = getCanonicalUrl(workspace.lang);

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <Header
        lang={workspace.lang}
        bundle={bundle}
        onChangeLang={handleChangeLang}
      />

      <main className="no-print mx-auto max-w-[1200px] px-4 sm:px-6">
        <section className="border-b border-[#E2E8F0] py-10 sm:py-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E40AF]">
              {bundle.hero.kicker}
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-tight text-[#1E293B] sm:text-5xl">
              {bundle.hero.h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {bundle.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#script-lab"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                {bundle.hero.primaryCta}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>
              <a
                href="#techniques"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#1E293B] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {bundle.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                {bundle.hero.statMastered}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#059669] tabular-nums">
                {workspace.masteredIds.length} / {TECHNIQUES.length}
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                {bundle.hero.statChallenges}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#D97706] tabular-nums">
                {solvedChallengesCount} / {TECHNIQUES.length}
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4">
              <p className="text-xs font-medium text-slate-500">
                {bundle.hero.statScripts}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#1E293B] tabular-nums">
                {workspace.scripts.length}
              </p>
            </div>
          </div>
        </section>

        <StoryArcSvg bundle={bundle} activeScript={activeScript} />

        <TechniqueLibrary
          lang={workspace.lang}
          bundle={bundle}
          techniques={TECHNIQUES}
          masteredIds={workspace.masteredIds}
          bookmarkedIds={workspace.bookmarkedIds}
          challengeAnswers={workspace.challengeAnswers}
          onToggleMastered={handleToggleMastered}
          onToggleBookmark={handleToggleBookmark}
          onSelectChallengeOption={handleSelectChallengeOption}
          onInsertSnippet={handleInsertSnippet}
        />

        <ScriptWorkshop
          bundle={bundle}
          scripts={workspace.scripts}
          activeScript={activeScript}
          shareUrl={canonicalUrl}
          onSelectScript={(id) =>
            setWorkspace((prev) => ({...prev, activeScriptId: id}))
          }
          onUpdateScript={handleUpdateScript}
          onCreateScript={handleCreateScript}
          onLoadSample={handleLoadSample}
          onDeleteScript={handleDeleteScript}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
        />

        <AdSlot slotId="mid" bundle={bundle} />

        <EditorialGuide bundle={bundle} />

        <AdSlot slotId="footer" bundle={bundle} />
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-600">
            {bundle.footer.privacyNotice}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            {SUPPORTED_LANGS.map((item) => (
              <a
                key={item.code}
                href={getCanonicalUrl(item.code)}
                onClick={(e) => {
                  e.preventDefault();
                  handleChangeLang(item.code);
                }}
                className={`hover:text-[#1E40AF] hover:underline ${
                  workspace.lang === item.code ? 'font-semibold text-[#1E40AF]' : ''
                }`}
              >
                {item.nativeName}
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>{bundle.footer.copyright}</span>
            <span>
              {bundle.footer.canonicalLabel}:{' '}
              <a
                href={canonicalUrl}
                className="font-mono text-[#1E40AF] hover:underline"
              >
                {canonicalUrl}
              </a>
            </span>
          </div>
        </div>
      </footer>

      <PrintSheet
        lang={workspace.lang}
        bundle={bundle}
        activeScript={activeScript}
        techniques={TECHNIQUES}
        bookmarkedIds={workspace.bookmarkedIds}
        masteredIds={workspace.masteredIds}
      />
    </div>
  );
}
