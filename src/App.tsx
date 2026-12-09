/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cake, Gift, Music, Pause, Sparkles } from 'lucide-react';
import { CandleRitual } from './components/CandleRitual';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { WishesKeepsake } from './components/WishesKeepsake';
import { musicBox } from './utils/celebrationAudio';

const KEEPSAKE_IMAGE_SRC = '/src/assets/images/taiba_birthday_keepsake_1796815408820.jpg';

export default function App() {
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    musicBox.setListener((playing) => setIsPlayingMusic(playing));
    return () => {
      musicBox.stop();
    };
  }, []);

  const triggerBurst = () => {
    setBurstKey((prev) => prev + 1);
  };

  const handleOpenSurprise = () => {
    if (!surpriseOpen) {
      setSurpriseOpen(true);
    }
    triggerBurst();
  };

  const handleToggleMusic = () => {
    musicBox.toggle();
  };

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[radial-gradient(circle_at_50%_18%,#45226a_0%,#211038_42%,#10091f_100%)] text-[#faf5ff]"
    >
      {/* Twinkling starlight backdrop */}
      <div className="fixed inset-0 pointer-events-none starfield-layer z-0" aria-hidden="true" />
      <div
        className="fixed inset-0 pointer-events-none starfield-layer z-0 opacity-60 translate-x-16 translate-y-12"
        style={{ animationDelay: '-2.2s' }}
        aria-hidden="true"
      />

      {/* Confetti & ambient starlight particles */}
      <CelebrationCanvas burstKey={burstKey} />

      {/* Strict 3-Zone Top Bar */}
      <header className="relative z-20 border-b border-white/10 bg-[#10091f]/70 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded"
          >
            Taiba’s Day
          </a>

          <nav aria-label="Celebration sections" className="hidden md:flex items-center gap-7 text-sm text-[#e5d8f5]">
            <a
              href="#celebration"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded"
            >
              Celebration
            </a>
            <a
              href="#candles"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded"
            >
              Candles
            </a>
            <a
              href="#wishes"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded"
            >
              Wishes
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={triggerBurst}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#f4b8da] text-[#1d0b2b] hover:bg-[#fad0e7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send confetti</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Focal Hero Celebration */}
        <section
          id="celebration"
          aria-labelledby="hero-heading"
          className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Anchor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-3xl bg-[#190f30]/85 border border-white/12 p-8 sm:p-12 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <p className="text-xs tracking-[0.22em] uppercase text-[#e7c6dc] font-medium">
                  A little celebration just for you
                </p>

                <h1
                  id="hero-heading"
                  className="font-serif font-semibold tracking-tight text-white leading-[1.03] text-[clamp(2.75rem,5.4vw,4.5rem)]"
                >
                  Happy Birthday
                  <span className="block italic text-[#f4b8da] mt-1">Taiba!</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#e5d8f5] max-w-[54ch]">
                  May your special day sparkle with happiness, laughter, beautiful memories, and all the little things that make you smile.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenSurprise}
                    className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#f4b8da] to-[#d9b8ff] text-[#1d0b2b] shadow-[0_10px_30px_rgba(244,184,218,0.28)] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
                  >
                    <Gift className="w-4 h-4" aria-hidden="true" />
                    <span>{surpriseOpen ? 'Keep shining, Taiba!' : 'Open your birthday surprise'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMusic}
                    aria-pressed={isPlayingMusic}
                    className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-full text-sm font-medium border border-white/20 text-[#faf5ff] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
                  >
                    {isPlayingMusic ? (
                      <>
                        <Pause className="w-4 h-4 text-[#f7d694]" aria-hidden="true" />
                        <span>Pause birthday chime</span>
                      </>
                    ) : (
                      <>
                        <Music className="w-4 h-4 text-[#f4b8da]" aria-hidden="true" />
                        <span>Play birthday chime</span>
                      </>
                    )}
                  </button>
                </div>

                <AnimatePresence>
                  {surpriseOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="pt-6 mt-6 border-t border-white/12"
                    >
                      <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#fff0fa]">
                        Wishing you a year filled with dreams coming true, endless blessings, and countless reasons to smile. Keep shining, Taiba!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#c9b8df]">
                <span>Made with warm wishes</span>
                <a
                  href="#candles"
                  className="text-[#fde2f1] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Blow out the candles below
                </a>
              </div>
            </motion.div>

            {/* Right Column Keepsake Visual */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="relative flex-1 rounded-3xl overflow-hidden border border-white/12 bg-[#190f30] min-h-[320px]">
                {!imageFailed ? (
                  <img
                    src={KEEPSAKE_IMAGE_SRC}
                    alt="Artisanal birthday cake adorned with pale pink rose petals and edible gold leaf surrounded by glowing taper candles"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#2d164e] via-[#1b0e33] to-[#120822]">
                    <Cake className="w-14 h-14 text-[#f4b8da] mb-4" aria-hidden="true" />
                    <p className="font-serif italic text-2xl text-white">Happy Birthday, Taiba</p>
                    <p className="text-sm text-[#c9b8df] mt-2">Candlelight & warm celebration</p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10091f]/90 via-[#10091f]/45 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-xs text-[#e5d8f5]/90 font-serif italic">
                  Fig. 01 · Candlelight and rose petals, reserved for Taiba
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </section>

        {/* Interactive 5-Candle Ritual */}
        <CandleRitual onAllBlownOut={triggerBurst} />

        {/* Interactive Keepsake Wishes & Guestbook */}
        <WishesKeepsake />
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c9b8df]">
          <p className="tracking-[0.16em] uppercase">Made with warm wishes · Taiba’s Celebration</p>
          <a
            href="#top"
            className="text-[#e5d8f5] hover:text-white hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4b8da] rounded"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
