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
}: {
  bookId: string;
  userId: string | null;
  initial: UserBookData | null;
  fgColor: string;
}) {
  const { open: openAuth } = useAuthModal();
  const supabase = createClient();

  const [isFavorited, setIsFavorited] = useState(initial?.isFavorited ?? false);
  const [status, setStatus] = useState<ReadingStatus>(initial?.status ?? null);
  const [rating, setRating] = useState<number | null>(initial?.rating ?? null);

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

  return (
    <div className="flex items-center gap-3 flex-wrap pt-1">
      {/* Favorite */}
      <button
        onClick={() => toggleFavorite(undefined)}
        aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors hover:bg-white/10"
        style={{ borderColor: `${fgColor}40`, color: fgColor }}
      >
        <Heart size={15} className={isFavorited ? 'fill-current' : ''} />
        {isFavorited ? 'Favorited' : 'Favorite'}
      </button>

      {/* Reading status */}
      <select
        value={status ?? ''}
        onChange={e => changeStatus((e.target.value as ReadingStatus) || null)}
        className="px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors bg-transparent cursor-pointer"
        style={{ borderColor: `${fgColor}40`, color: fgColor }}
        aria-label="Reading status"
      >
        <option value="">Add to list…</option>
        {Object.entries(STATUS_LABELS).map(([value, { label }]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {/* Star rating */}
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
  );
}
