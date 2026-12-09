import { useState } from 'react';
import { Flame, RotateCcw, Wind } from 'lucide-react';

interface CandleRitualProps {
  onAllBlownOut: () => void;
}

const CANDLE_COLORS = [
  { body: '#f8d7e8', stripe: '#e59bc1', label: 'Joy' },
  { body: '#fce6b4', stripe: '#e0b35e', label: 'Warmth' },
  { body: '#e9d5ff', stripe: '#b98ef2', label: 'Wonder' },
  { body: '#f8d7e8', stripe: '#e59bc1', label: 'Kindness' },
  { body: '#fce6b4', stripe: '#e0b35e', label: 'Light' },
];

export function CandleRitual({ onAllBlownOut }: CandleRitualProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [smokeKeys, setSmokeKeys] = useState<number[]>([0, 0, 0, 0, 0]);
  const [wishCompleted, setWishCompleted] = useState(false);

  const litCount = litCandles.filter(Boolean).length;

  const toggleCandle = (index: number) => {
    const next = [...litCandles];
    const wasLit = next[index];
    next[index] = !wasLit;
    setLitCandles(next);

    if (wasLit) {
      const nextSmoke = [...smokeKeys];
      nextSmoke[index] += 1;
      setSmokeKeys(nextSmoke);
    }

    const remainingLit = next.filter(Boolean).length;
    if (remainingLit === 0) {
      setWishCompleted(true);
      onAllBlownOut();
    } else if (wishCompleted && remainingLit > 0) {
      setWishCompleted(false);
    }
  };

  const blowOutAll = () => {
    if (litCount === 0) return;
    setSmokeKeys((prev) => prev.map((k, idx) => (litCandles[idx] ? k + 1 : k)));
    setLitCandles([false, false, false, false, false]);
    setWishCompleted(true);
    onAllBlownOut();
  };

  const relightAll = () => {
    setLitCandles([true, true, true, true, true]);
    setWishCompleted(false);
  };

  return (
    <section
      id="candles"
      aria-labelledby="candles-heading"
      className="mx-auto max-w-[1200px] px-6 py-20 border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#e7c6dc] font-medium">
            01. Make a Birthday Wish
          </p>
          <h2 id="candles-heading" className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Five candles for the year ahead
          </h2>
          <p className="text-base leading-relaxed text-[#e5d8f5] max-w-prose">
            Tap any candle flame to blow it out, or extinguish them all together once you have made your birthday wish.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={blowOutAll}
              disabled={litCount === 0}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-semibold bg-[#f4b8da] text-[#1d0b2b] hover:bg-[#fad0e7] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
            >
              <Wind className="w-4 h-4" aria-hidden="true" />
              <span>Blow out all candles</span>
            </button>

            <button
              type="button"
              onClick={relightAll}
              disabled={litCount === 5}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-medium border border-white/20 text-[#faf5ff] hover:bg-white/10 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Relight candles</span>
            </button>
          </div>

          <p className="text-xs text-[#c9b8df] tabular-nums">
            {litCount === 0
              ? '0 of 5 candles lit · Wish sealed for Taiba'
              : `${litCount} of 5 candles lit · Tap a flame to make a wish`}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-2xl bg-[#190f30]/90 border border-white/12 px-6 pt-12 pb-8 sm:px-10">
            <div
              className="grid grid-cols-5 gap-3 sm:gap-6 items-end justify-items-center pt-6"
              role="group"
              aria-label="Interactive birthday candles"
            >
              {CANDLE_COLORS.map((candle, idx) => {
                const isLit = litCandles[idx];
                return (
                  <button
                    key={candle.label}
                    type="button"
                    onClick={() => toggleCandle(idx)}
                    aria-pressed={isLit}
                    aria-label={`${candle.label} candle, currently ${isLit ? 'lit' : 'blown out'}. Click to ${isLit ? 'blow out' : 'relight'}.`}
                    className="group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded-xl p-2 transition-transform hover:-translate-y-1"
                  >
                    <div className="relative h-14 w-10 flex items-end justify-center">
                      {isLit ? (
                        <div className="relative flex flex-col items-center">
                          <div
                            className="absolute -top-3 w-9 h-9 rounded-full bg-[#f7d694]/25 blur-md pointer-events-none"
                            aria-hidden="true"
                          />
                          <svg
                            viewBox="0 0 24 36"
                            className="w-6 h-9 candle-flame drop-shadow-[0_0_8px_rgba(255,204,112,0.75)]"
                            aria-hidden="true"
                          >
                            <path
                              d="M12 2 C12 2 20 13 20 22 C20 28 16.5 33 12 33 C7.5 33 4 28 4 22 C4 13 12 2 12 2 Z"
                              fill="#ffb84d"
                            />
                            <path
                              d="M12 11 C12 11 16.5 18 16.5 23.5 C16.5 27.5 14.5 30.5 12 30.5 C9.5 30.5 7.5 27.5 7.5 23.5 C7.5 18 12 11 12 11 Z"
                              fill="#fff3c4"
                            />
                          </svg>
                        </div>
                      ) : (
                        <div className="relative flex flex-col items-center justify-end h-full">
                          {smokeKeys[idx] > 0 && (
                            <span
                              key={smokeKeys[idx]}
                              className="candle-smoke text-xs text-white/50 select-none"
                              aria-hidden="true"
                            >
                              ~
                            </span>
                          )}
                          <span className="w-[2px] h-3 bg-stone-400 rounded-full" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    {/* Candle Body */}
                    <div
                      className="w-7 sm:w-8 h-24 sm:h-28 rounded-t-md rounded-b-sm relative overflow-hidden border border-white/20 shadow-inner"
                      style={{ backgroundColor: candle.body }}
                    >
                      <div
                        className="absolute inset-x-0 top-5 h-2.5 opacity-60 -skew-y-12"
                        style={{ backgroundColor: candle.stripe }}
                      />
                      <div
                        className="absolute inset-x-0 top-14 h-2.5 opacity-60 -skew-y-12"
                        style={{ backgroundColor: candle.stripe }}
                      />
                    </div>

                    <span className="mt-3 text-xs font-medium text-[#e5d8f5] tracking-wide whitespace-nowrap">
                      {candle.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tray base */}
            <div className="mt-2 h-3 rounded-full bg-gradient-to-r from-[#2c194a] via-[#4a2b78] to-[#2c194a] border border-white/15" />

            {wishCompleted && (
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[#fde2f1]">
                  <Flame className="w-4 h-4 shrink-0 text-[#f7d694]" aria-hidden="true" />
                  <p className="text-sm font-serif italic">
                    Every wish spoken tonight belongs to you, Taiba. May this new chapter shine brightly.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
