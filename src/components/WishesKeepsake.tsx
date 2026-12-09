import { FormEvent, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Send, Trash2 } from 'lucide-react';

export interface BirthdayWish {
  id: string;
  author: string;
  relation: string;
  message: string;
  isCustom?: boolean;
}

const DEFAULT_WISHES: BirthdayWish[] = [
  {
    id: 'wish-1',
    author: 'With Warm Wishes',
    relation: 'Signature Blessing',
    message:
      'Wishing you a year filled with dreams coming true, endless blessings, and countless reasons to smile. Keep shining, Taiba!',
  },
  {
    id: 'wish-2',
    author: 'Golden Year Ahead',
    relation: 'Celebration Note',
    message:
      'May every morning bring gentle peace, every effort bring quiet pride, and every evening end with laughter shared with those who adore you.',
  },
  {
    id: 'wish-3',
    author: 'Brightest Memories',
    relation: 'Keepsake Verse',
    message:
      'Here is to new adventures that surprise you, old friendships that ground you, and small everyday joys that make this your favorite year yet.',
  },
  {
    id: 'wish-4',
    author: 'Always Shining',
    relation: 'Toast for Taiba',
    message:
      'Thank you for bringing warmth and light wherever you go. Today we celebrate the wonderful person you are and everything waiting ahead.',
  },
];

const STORAGE_KEY = 'taiba_birthday_custom_wishes_v1';

export function WishesKeepsake() {
  const [customWishes, setCustomWishes] = useState<BirthdayWish[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage parsing issues
    }
    return [];
  });

  const allWishes = [...customWishes, ...DEFAULT_WISHES];
  const [activeIndex, setActiveIndex] = useState(0);
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customWishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [customWishes]);

  const safeIndex = Math.min(activeIndex, Math.max(0, allWishes.length - 1));
  const currentWish = allWishes[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? allWishes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allWishes.length);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedMessage = message.trim();

    if (!trimmedAuthor || !trimmedMessage) {
      setFormError('Please enter both your name and a birthday note.');
      return;
    }

    const newWish: BirthdayWish = {
      id: `custom-${Date.now()}`,
      author: trimmedAuthor,
      relation: 'Personal Birthday Note',
      message: trimmedMessage,
      isCustom: true,
    };

    setCustomWishes((prev) => [newWish, ...prev]);
    setActiveIndex(0);
    setAuthor('');
    setMessage('');
    setFormError('');
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 3000);
  };

  const removeCustomWish = (id: string) => {
    setCustomWishes((prev) => prev.filter((item) => item.id !== id));
    setActiveIndex(0);
  };

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="mx-auto max-w-[1200px] px-6 py-20 border-t border-white/10"
    >
      <div className="mb-12 max-w-2xl space-y-3">
        <p className="text-xs tracking-[0.2em] uppercase text-[#e7c6dc] font-medium">
          02. Keepsake Notes
        </p>
        <h2 id="wishes-heading" className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Wishes gathered for Taiba
        </h2>
        <p className="text-base text-[#e5d8f5] leading-relaxed">
          Browse through birthday blessings or leave a personal note to keep on this page.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Featured Reading Deck */}
        <div className="lg:col-span-7 rounded-2xl bg-[#190f30]/90 border border-white/12 p-7 sm:p-10 flex flex-col justify-between min-h-[310px]">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="text-xs text-[#c9b8df] flex items-center gap-2">
                <span className="font-medium text-[#fde2f1]">{currentWish.author}</span>
                <span aria-hidden="true">·</span>
                <span>{currentWish.relation}</span>
              </div>

              <span className="text-xs text-[#c9b8df] tabular-nums whitespace-nowrap">
                {String(safeIndex + 1).padStart(2, '0')} / {String(allWishes.length).padStart(2, '0')}
              </span>
            </div>

            <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#faf5ff]">
              “{currentWish.message}”
            </blockquote>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous wish"
                className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-full border border-white/20 text-[#faf5ff] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next wish"
                className="inline-flex items-center justify-center min-w-[42px] min-h-[42px] rounded-full border border-white/20 text-[#faf5ff] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {currentWish.isCustom && (
              <button
                type="button"
                onClick={() => removeCustomWish(currentWish.id)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs text-[#e7c6dc] hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Remove note</span>
              </button>
            )}
          </div>
        </div>

        {/* Add a Note Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl bg-[#160d29]/90 border border-white/12 p-7 sm:p-8 space-y-5"
          noValidate
        >
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-white">Add your birthday note</h3>
            <p className="text-sm text-[#c9b8df]">
              Saved locally in this keepsake book so Taiba can revisit it anytime.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="wish-author" className="block text-xs font-medium text-[#e5d8f5]">
              Your name
            </label>
            <input
              id="wish-author"
              type="text"
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (formError) setFormError('');
              }}
              maxLength={60}
              placeholder="e.g., Amina"
              className="w-full min-h-[44px] rounded-lg bg-[#10091f] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9c8ab5] focus:outline-none focus:border-[#f4b8da]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="wish-message" className="block text-xs font-medium text-[#e5d8f5]">
              Birthday message for Taiba
            </label>
            <textarea
              id="wish-message"
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (formError) setFormError('');
              }}
              maxLength={280}
              placeholder="Write something warm for her special day..."
              className="w-full rounded-lg bg-[#10091f] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9c8ab5] focus:outline-none focus:border-[#f4b8da] resize-none"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs text-[#fda4af]">
              {formError}
            </p>
          )}

          {justAdded && !formError && (
            <p role="status" className="text-xs text-[#f7d694]">
              Your birthday note has been added to Taiba’s keepsake deck.
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-semibold bg-[#f4b8da] text-[#1d0b2b] hover:bg-[#fad0e7] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b8da]"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Save birthday note</span>
          </button>
        </form>
      </div>
    </section>
  );
}
