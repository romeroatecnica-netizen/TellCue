import type {UiLocaleBundle} from '../types/story';

interface AdSlotProps {
  slotId: 'mid' | 'footer';
  bundle: UiLocaleBundle;
}

export function AdSlot({slotId, bundle}: AdSlotProps) {
  const label =
    slotId === 'mid' ? bundle.ads.midSlotLabel : bundle.ads.footerSlotLabel;

  return (
    <div className="no-print my-8">
      {/* Media.net Ad Slot: {slotId === 'mid' ? 'Mid-Page Leaderboard' : 'Pre-Footer Banner'} — Replace inner block with your Media.net mtag / script tag */}
      <aside
        aria-label={bundle.ads.sponsorNotice}
        className="mx-auto flex min-h-[104px] w-full max-w-[960px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#FFFFFF] px-4 py-4 text-center"
        data-ad-provider="media.net"
        data-ad-slot={slotId === 'mid' ? 'tellcue-mid-728x90' : 'tellcue-footer-728x90'}
      >
        <span className="text-xs font-medium text-slate-500">
          {bundle.ads.sponsorNotice}
        </span>
        <span className="mt-1 text-xs text-slate-400">{label}</span>
      </aside>
    </div>
  );
}
