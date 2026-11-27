import {useState} from 'react';
import {CheckCircle2, CircleDashed} from 'lucide-react';
import type {StoryScript, StoryStage, UiLocaleBundle} from '../types/story';

interface StoryArcSvgProps {
  bundle: UiLocaleBundle;
  activeScript: StoryScript;
  onSelectStage?: (stage: StoryStage) => void;
}

interface ArcNode {
  stage: StoryStage;
  x: number;
  y: number;
  color: string;
}

const ARC_NODES: ArcNode[] = [
  {stage: 'hook', x: 110, y: 120, color: '#1E40AF'},
  {stage: 'tension', x: 320, y: 150, color: '#1E293B'},
  {stage: 'callback', x: 545, y: 74, color: '#D97706'},
  {stage: 'pause', x: 645, y: 112, color: '#D97706'},
  {stage: 'ending', x: 775, y: 92, color: '#059669'},
];

export function StoryArcSvg({bundle, activeScript, onSelectStage}: StoryArcSvgProps) {
  const [selectedStage, setSelectedStage] = useState<StoryStage>('hook');

  const isStageDrafted = (stage: StoryStage): boolean => {
    if (stage === 'hook') return activeScript.hook.trim().length > 10;
    if (stage === 'tension') {
      return (
        activeScript.developmentAndCallback.trim().length > 15 ||
        activeScript.plantedCue.trim().length > 3
      );
    }
    if (stage === 'callback' || stage === 'ending') {
      return activeScript.twistAndEnding.trim().length > 15;
    }
    if (stage === 'pause') {
      return /\[(PAUSE|PAUSA)\b/i.test(activeScript.twistAndEnding) || activeScript.notes.trim().length > 5;
    }
    return false;
  };

  const activeInfo = bundle.arc.stages[selectedStage];

  return (
    <section id="story-arc" className="scroll-mt-20 py-10">
      <div className="mb-6 max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
          {bundle.arc.sectionTitle}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-slate-600">
          {bundle.arc.sectionSubtitle}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span>{bundle.arc.yAxisLabel}</span>
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-[#1E40AF]">
                <span className="h-2 w-2 rounded-full bg-[#1E40AF]" aria-hidden="true" />
                {bundle.categories.hooks}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#D97706]">
                <span className="h-2 w-2 rounded-full bg-[#D97706]" aria-hidden="true" />
                {bundle.categories.callbacks} · {bundle.categories.twists}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#059669]">
                <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
                {bundle.categories.endings}
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 860 290"
              role="img"
              aria-label={bundle.arc.sectionTitle}
              className="h-auto w-full min-w-[540px]"
            >
              <defs>
                <linearGradient id="tellcueArcFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[60, 120, 180, 235].map((yPos) => (
                <line
                  key={yPos}
                  x1="48"
                  y1={yPos}
                  x2="825"
                  y2={yPos}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray={yPos === 235 ? undefined : '4 4'}
                />
              ))}

              <line x1="48" y1="40" x2="48" y2="235" stroke="#CBD5E1" strokeWidth="1.5" />

              <path
                d="M 48 228 C 72 195, 86 125, 110 120 C 165 110, 225 182, 320 150 C 425 114, 485 82, 545 74 C 585 69, 610 116, 645 112 C 685 107, 725 56, 775 92 L 820 110 L 820 235 L 48 235 Z"
                fill="url(#tellcueArcFill)"
              />

              <path
                d="M 48 228 C 72 195, 86 125, 110 120 C 165 110, 225 182, 320 150 C 425 114, 485 82, 545 74 C 585 69, 610 116, 645 112 C 685 107, 725 56, 775 92 L 820 110"
                fill="none"
                stroke="#1E293B"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Callback bridge dashed arc connecting planted seed (tension) to callback/twist */}
              <path
                d="M 320 150 Q 432 212 545 74"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.75"
                strokeDasharray="5 4"
              />

              {/* Pre-reveal silence zone marker */}
              <rect
                x="622"
                y="46"
                width="46"
                height="189"
                rx="6"
                fill="#D97706"
                fillOpacity="0.07"
              />

              {ARC_NODES.map((node) => {
                const isSelected = selectedStage === node.stage;
                const drafted = isStageDrafted(node.stage);
                const stageMeta = bundle.arc.stages[node.stage];

                return (
                  <g
                    key={node.stage}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedStage(node.stage);
                      onSelectStage?.(node.stage);
                    }}
                  >
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={node.x}
                      y2={235}
                      stroke={isSelected ? node.color : '#CBD5E1'}
                      strokeWidth={isSelected ? '1.5' : '1'}
                      strokeDasharray="3 3"
                    />
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="14"
                        fill={node.color}
                        fillOpacity="0.16"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? '8' : '6.5'}
                      fill={drafted ? node.color : '#FFFFFF'}
                      stroke={node.color}
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.x}
                      y={node.y - 18}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight={isSelected ? '700' : '600'}
                      fill="#1E293B"
                    >
                      {stageMeta.shortTime}
                    </text>
                  </g>
                );
              })}

              <text x="54" y="262" textAnchor="start" fontSize="11.5" fill="#64748B">
                {bundle.arc.xAxisStart}
              </text>
              <text x="435" y="262" textAnchor="middle" fontSize="11.5" fill="#64748B">
                {bundle.arc.xAxisMid}
              </text>
              <text x="820" y="262" textAnchor="end" fontSize="11.5" fill="#64748B">
                {bundle.arc.xAxisEnd}
              </text>
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {ARC_NODES.map((node) => {
              const isSelected = selectedStage === node.stage;
              const stageMeta = bundle.arc.stages[node.stage];
              return (
                <button
                  key={node.stage}
                  type="button"
                  onClick={() => setSelectedStage(node.stage)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {stageMeta.label}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-[#1E40AF]">{activeInfo.shortTime}</span>
              <span aria-hidden="true">·</span>
              {isStageDrafted(selectedStage) ? (
                <span className="inline-flex items-center gap-1 font-medium text-[#059669]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {bundle.arc.readyLabel}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />
                  {bundle.arc.draftNeededLabel}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-bold text-[#1E293B]">{activeInfo.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {activeInfo.description}
            </p>
          </div>

          <div className="mt-6 rounded-lg border border-amber-200/80 bg-amber-50/60 p-4">
            <p className="text-xs font-semibold text-[#D97706]">{bundle.library.howToLabel}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">{activeInfo.tip}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
