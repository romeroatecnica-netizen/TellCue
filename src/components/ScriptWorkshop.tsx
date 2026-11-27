import {useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  FilePlus2,
  Flag,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type {StoryScript, UiLocaleBundle} from '../types/story';

interface ScriptWorkshopProps {
  bundle: UiLocaleBundle;
  scripts: StoryScript[];
  activeScript: StoryScript;
  shareUrl: string;
  onSelectScript: (id: string) => void;
  onUpdateScript: (patch: Partial<StoryScript>) => void;
  onCreateScript: () => void;
  onLoadSample: () => void;
  onDeleteScript: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
}

function countWords(text: string): number {
  const cleaned = text
    .replace(/\[(PAUSE|PAUSA)[^\]]*\]/gi, ' ')
    .trim();
  if (!cleaned) return 0;
  // Support both whitespace-delimited languages and CJK characters cleanly
  const spaceTokens = cleaned.split(/\s+/).filter(Boolean);
  let total = 0;
  for (const token of spaceTokens) {
    const cjkMatches = token.match(/[\u4E00-\u9FFF\u3040-\u30FF\u3400-\u4DBF]/g);
    if (cjkMatches && cjkMatches.length > 0) {
      total += cjkMatches.length;
    } else {
      total += 1;
    }
  }
  return total;
}

function countPauseCues(text: string): number {
  const matches = text.match(/\[(PAUSE|PAUSA)[^\]]*\]/gi);
  return matches ? matches.length : 0;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ScriptWorkshop({
  bundle,
  scripts,
  activeScript,
  shareUrl,
  onSelectScript,
  onUpdateScript,
  onCreateScript,
  onLoadSample,
  onDeleteScript,
  onExportJson,
  onImportJson,
}: ScriptWorkshopProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      lastTickRef.current = null;
      return;
    }
    lastTickRef.current = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (lastTickRef.current !== null) {
        setElapsedMs((prev) => prev + (now - lastTickRef.current!));
      }
      lastTickRef.current = now;
    }, 100);

    return () => window.clearInterval(timer);
  }, [running]);

  const metrics = useMemo(() => {
    const combined = `${activeScript.hook}\n${activeScript.developmentAndCallback}\n${activeScript.twistAndEnding}`;
    const hookWords = countWords(activeScript.hook);
    const devWords = countWords(activeScript.developmentAndCallback);
    const twistWords = countWords(activeScript.twistAndEnding);
    const totalWords = hookWords + devWords + twistWords;
    const pauseCount = countPauseCues(combined);
    const wpm = activeScript.wpm || 145;
    const speakingSeconds = (totalWords / wpm) * 60 + pauseCount * 1.5;

    return {
      hookWords,
      devWords,
      twistWords,
      totalWords,
      pauseCount,
      speakingSeconds,
    };
  }, [activeScript]);

  const elapsedSeconds = elapsedMs / 1000;

  const handleInsertPause = () => {
    const marker = bundle.workshop.insertPause.includes('PAUSA')
      ? '[PAUSA 1,5s]'
      : '[PAUSE 1.5s]';
    const current = activeScript.twistAndEnding;
    const next = current.trim().length > 0 ? `${current.trimEnd()} ${marker} ` : `${marker} `;
    onUpdateScript({twistAndEnding: next});
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const ok = onImportJson(raw);
      setImportFeedback({
        type: ok ? 'success' : 'error',
        message: ok ? bundle.workshop.importSuccess : bundle.workshop.importError,
      });
    } catch {
      setImportFeedback({
        type: 'error',
        message: bundle.workshop.importError,
      });
    } finally {
      e.target.value = '';
      window.setTimeout(() => setImportFeedback(null), 4000);
    }
  };

  return (
    <section id="script-lab" className="scroll-mt-20 py-10">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
            {bundle.workshop.sectionTitle}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            {bundle.workshop.sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
            {bundle.workshop.loadSample}
          </button>
          <button
            type="button"
            onClick={onCreateScript}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
            {bundle.workshop.newScript}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {scripts.map((sc, idx) => {
                const active = sc.id === activeScript.id;
                const label = sc.title.trim() || `#${idx + 1}`;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onSelectScript(sc.id)}
                    className={`max-w-[200px] truncate min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1E293B] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {scripts.length > 1 && (
              <button
                type="button"
                onClick={() => onDeleteScript(activeScript.id)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {bundle.workshop.deleteScript}
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="script-title"
                className="block text-xs font-semibold text-slate-700"
              >
                {bundle.workshop.titleLabel}
              </label>
              <input
                id="script-title"
                type="text"
                value={activeScript.title}
                onChange={(e) => onUpdateScript({title: e.target.value})}
                placeholder={bundle.workshop.titlePlaceholder}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="script-wpm"
                className="block text-xs font-semibold text-slate-700"
              >
                {bundle.workshop.paceLabel}
              </label>
              <select
                id="script-wpm"
                value={activeScript.wpm}
                onChange={(e) => onUpdateScript({wpm: Number(e.target.value)})}
                className="mt-1.5 min-h-[42px] w-full cursor-pointer rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              >
                <option value={120}>{bundle.workshop.paceSlow}</option>
                <option value={145}>{bundle.workshop.paceNatural}</option>
                <option value={165}>{bundle.workshop.paceFast}</option>
              </select>
            </div>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="script-hook"
                  className="text-xs font-semibold text-[#1E40AF]"
                >
                  {bundle.workshop.hookLabel}
                </label>
                <span className="text-xs text-slate-500 tabular-nums">
                  {metrics.hookWords} {bundle.workshop.wordsUnit}
                </span>
              </div>
              <textarea
                id="script-hook"
                rows={3}
                value={activeScript.hook}
                onChange={(e) => onUpdateScript({hook: e.target.value})}
                placeholder={bundle.workshop.hookPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="script-dev"
                  className="text-xs font-semibold text-[#1E293B]"
                >
                  {bundle.workshop.devLabel}
                </label>
                <span className="text-xs text-slate-500 tabular-nums">
                  {metrics.devWords} {bundle.workshop.wordsUnit}
                </span>
              </div>
              <textarea
                id="script-dev"
                rows={4}
                value={activeScript.developmentAndCallback}
                onChange={(e) =>
                  onUpdateScript({developmentAndCallback: e.target.value})
                }
                placeholder={bundle.workshop.devPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="rounded-lg border border-amber-200/80 bg-amber-50/40 p-3.5">
              <label
                htmlFor="script-cue"
                className="block text-xs font-semibold text-[#D97706]"
              >
                {bundle.workshop.cueLabel}
              </label>
              <input
                id="script-cue"
                type="text"
                value={activeScript.plantedCue}
                onChange={(e) => onUpdateScript({plantedCue: e.target.value})}
                placeholder={bundle.workshop.cuePlaceholder}
                className="mt-1.5 min-h-[40px] w-full rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-sm text-[#1E293B] focus:border-[#D97706] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="script-twist"
                  className="text-xs font-semibold text-[#059669]"
                >
                  {bundle.workshop.twistLabel}
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleInsertPause}
                    className="cursor-pointer rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-[#D97706] hover:bg-amber-100 whitespace-nowrap shrink-0"
                  >
                    + {bundle.workshop.insertPause}
                  </button>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {metrics.twistWords} {bundle.workshop.wordsUnit}
                  </span>
                </div>
              </div>
              <textarea
                id="script-twist"
                rows={4}
                value={activeScript.twistAndEnding}
                onChange={(e) => onUpdateScript({twistAndEnding: e.target.value})}
                placeholder={bundle.workshop.twistPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="script-notes"
                className="block text-xs font-semibold text-slate-700"
              >
                {bundle.workshop.notesLabel}
              </label>
              <textarea
                id="script-notes"
                rows={2}
                value={activeScript.notes}
                onChange={(e) => onUpdateScript({notes: e.target.value})}
                placeholder={bundle.workshop.notesPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B] focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
            <div className="grid grid-cols-3 gap-3 border-b border-slate-100 pb-4 text-center">
              <div>
                <p className="text-xs text-slate-500">{bundle.workshop.wordsUnit}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#1E293B] tabular-nums">
                  {metrics.totalWords}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{bundle.workshop.estTimeLabel}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#1E40AF] tabular-nums">
                  {formatClock(metrics.speakingSeconds)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{bundle.workshop.pausesUnit}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#D97706] tabular-nums">
                  {metrics.pauseCount}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                  {bundle.workshop.timerTitle}
                </span>
                <span className="tabular-nums text-slate-500">
                  {bundle.workshop.timerTarget}: {formatClock(metrics.speakingSeconds)}
                </span>
              </div>

              <div className="mt-3 rounded-lg bg-[#F8FAFC] py-4 text-center border border-[#E2E8F0]">
                <span className="font-mono text-4xl font-bold tracking-tight text-[#1E293B] tabular-nums">
                  {formatClock(elapsedSeconds)}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors ${
                    running
                      ? 'bg-[#D97706] hover:bg-amber-700'
                      : 'bg-[#059669] hover:bg-emerald-700'
                  }`}
                >
                  {running ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      {bundle.workshop.timerPause}
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      {bundle.workshop.timerStart}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setElapsedMs(0);
                    setLaps([]);
                  }}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  {bundle.workshop.timerReset}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLaps((prev) => [...prev, elapsedSeconds])}
                disabled={elapsedMs === 0}
                className="mt-2 inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Flag className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                {bundle.workshop.timerLap}
              </button>

              {laps.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3 text-xs font-mono text-slate-600 tabular-nums">
                  {laps.map((lapSec, i) => (
                    <span key={`${lapSec}-${i}`}>
                      #{i + 1} {formatClock(lapSec)}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 space-y-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1E293B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              {bundle.workshop.printSheet}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {bundle.workshop.exportJson}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {bundle.workshop.importJson}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  {bundle.workshop.linkCopied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {bundle.workshop.copyLink}
                </>
              )}
            </button>

            {importFeedback && (
              <p
                className={`rounded-lg p-2.5 text-xs font-medium ${
                  importFeedback.type === 'success'
                    ? 'bg-emerald-50 text-[#059669]'
                    : 'bg-amber-50 text-[#D97706]'
                }`}
              >
                {importFeedback.message}
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
