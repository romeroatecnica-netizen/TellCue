import {Globe} from 'lucide-react';
import {SUPPORTED_LANGS} from '../config/seo';
import type {LangCode, UiLocaleBundle} from '../types/story';

interface HeaderProps {
  lang: LangCode;
  bundle: UiLocaleBundle;
  onChangeLang: (lang: LangCode) => void;
}

export function Header({lang, bundle, onChangeLang}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0"
        >
          TellCue
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#techniques"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {bundle.nav.techniques}
          </a>
          <a
            href="#story-arc"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {bundle.nav.arc}
          </a>
          <a
            href="#script-lab"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {bundle.nav.workshop}
          </a>
          <a
            href="#guide"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {bundle.nav.guide}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <label className="relative flex items-center">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              className="min-h-[40px] cursor-pointer appearance-none rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] ps-8 pe-7 py-1.5 text-sm font-medium text-[#1E293B] transition-colors hover:border-slate-300 focus:border-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]/30"
            >
              {SUPPORTED_LANGS.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName}
                </option>
              ))}
            </select>
            <span
              className="pointer-events-none absolute end-2.5 text-xs text-slate-500"
              aria-hidden="true"
            >
              ▾
            </span>
          </label>
        </div>
      </div>
    </header>
  );
}
