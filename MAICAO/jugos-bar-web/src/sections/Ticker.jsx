import { useStore } from '../hooks/useStore';
import { TICKER } from '../data/content';
import { useI18n } from '../i18n';

export default function Ticker() {
  const { config } = useStore();
  const { tr } = useI18n();
  const words = config.ticker && config.ticker.length ? config.ticker : TICKER;
  return (
    <div dir="ltr" className="overflow-hidden bg-brand py-4 text-ink lt:bg-ink lt:text-white" aria-hidden="true">
      <div className="animate-marquee flex w-max will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-7 pr-7">
            {words.map((w) => (
              <span key={w} className="flex items-center gap-7 font-display text-3xl font-extrabold uppercase tracking-[-.01em] sm:text-4xl">
                {tr(w)}
                <span className="h-3 w-3 rounded-full bg-ink lt:bg-brand" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
