'use client';

import { useState } from 'react';
import { Heart, BookOpen, CheckCheck, Clock } from 'lucide-react';
import { createClient } from '@/shared/lib/supabase/client';
import { useAuthModal } from '@/features/auth';
import { cn } from '@/shared/lib/utils';

type ReadingStatus = 'want_to_read' | 'reading' | 'finished' | null;

type UserBookData = {
  isFavorited: boolean;
  status: ReadingStatus;
  rating: number | null;
  currentPage: number | null;
};

const STATUS_LABELS: Record<
  NonNullable<ReadingStatus>,
  { label: string; Icon: React.FC<{ size?: number }> }
> = {
  want_to_read: { label: 'Want to read', Icon: Clock },
  reading: { label: 'Reading', Icon: BookOpen },
  finished: { label: 'Finished', Icon: CheckCheck },
};

export function BookActions({
  bookId,
  userId,
  initial,
  fgColor,
  pageCount = 0,
}: {
  bookId: string;
  userId: string | null;
  initial: UserBookData | null;
  fgColor: string;
  pageCount?: number;
}) {
  const { open: openAuth } = useAuthModal();
  const supabase = createClient();

  const [isFavorited, setIsFavorited] = useState(initial?.isFavorited ?? false);
  const [status, setStatus] = useState<ReadingStatus>(initial?.status ?? null);
  const [rating, setRating] = useState<number | null>(initial?.rating ?? null);
  const [currentPage, setCurrentPage] = useState<number | null>(initial?.currentPage ?? null);

  function guard<T>(action: (v: T) => void) {
    return (v: T) => {
      if (!userId) {
        openAuth();
        return;
      }
      action(v);
    };
  }

  async function upsert(
    patch: Partial<{
      is_favorited: boolean;
      status: ReadingStatus;
      rating: number | null;
      current_page: number | null;
    }>,
  ) {
    await supabase
      .from('user_books')
      .upsert(
        { user_id: userId!, book_id: bookId, ...patch },
        { onConflict: 'user_id,book_id' },
      );
  }

  const toggleFavorite = guard<void>(async () => {
    const next = !isFavorited;
    setIsFavorited(next);
    await upsert({ is_favorited: next });
  });

  const changeStatus = guard<ReadingStatus>(async next => {
    setStatus(next);
    await upsert({ status: next });
  });

  const changeRating = guard<number>(async next => {
    setRating(next);
    await upsert({ rating: next });
  });

  const saveProgress = guard<number | null>(async next => {
    setCurrentPage(next);
    if (next != null && pageCount > 0 && next >= pageCount) {
      setStatus('finished');
      await upsert({ current_page: next, status: 'finished' });
    } else {
      await upsert({ current_page: next });
    }
  });

  function parsePage(raw: string): number | null {
    const n = Number(raw);
    if (raw === '' || Number.isNaN(n)) return null;
    return Math.max(1, Math.min(n, pageCount));
  }

  const progressPct = currentPage
    ? Math.min(Math.round((currentPage / pageCount) * 100), 100)
    : 0;

  return (
    <div className="flex flex-col gap-0 pt-1">
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={() => toggleFavorite(undefined)}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors hover:bg-white/10"
          style={{ borderColor: `${fgColor}40`, color: fgColor }}
        >
          <Heart size={15} className={isFavorited ? 'fill-current' : ''} />
          {isFavorited ? 'Favorited' : 'Favorite'}
        </button>

        <select
          value={status ?? ''}
          onChange={e => changeStatus((e.target.value as ReadingStatus) || null)}
          className="px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors bg-transparent cursor-pointer"
          style={{ borderColor: `${fgColor}40`, color: fgColor }}
          aria-label="Reading status"
        >
          <option
            value=""
            style={{
              background: 'var(--color-card)',
              color: 'var(--color-foreground)',
            }}
          >
            Add to list…
          </option>
          {Object.entries(STATUS_LABELS).map(([value, { label }]) => (
            <option
              key={value}
              value={value}
              style={{
                background: 'var(--color-card)',
                color: 'var(--color-foreground)',
              }}
            >
              {label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-0.5" aria-label="Your rating">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => changeRating(star)}
              aria-label={`Rate ${star} stars`}
              className="transition-opacity hover:opacity-80"
              style={{ color: fgColor }}
            >
              <span
                className={cn(
                  'text-lg',
                  (rating ?? 0) >= star ? 'opacity-100' : 'opacity-25',
                )}
              >
                ★
              </span>
            </button>
          ))}
        </div>
      </div>

      {status === 'reading' && pageCount > 0 && (
        <div className="w-full mt-3 space-y-2">
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={pageCount}
              value={currentPage ?? ''}
              placeholder="Current page"
              onChange={e => setCurrentPage(parsePage(e.target.value))}
              onBlur={e => saveProgress(parsePage(e.target.value))}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  saveProgress(parsePage((e.target as HTMLInputElement).value));
                  (e.target as HTMLInputElement).blur();
                }
              }}
              className="w-32 px-3 py-1.5 rounded-lg text-sm outline-none bg-white/10 border border-white/20 placeholder:text-white/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              style={{ color: fgColor }}
              aria-label="Current page"
            />
            {currentPage != null && currentPage > 0 && (
              <span className="text-sm opacity-60" style={{ color: fgColor }}>
                {progressPct}% · {currentPage} of {pageCount} pages
              </span>
            )}
          </div>
          <div className="w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                background: fgColor,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
