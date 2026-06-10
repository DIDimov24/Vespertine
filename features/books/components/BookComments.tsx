'use client';

import { useState } from 'react';
import { createClient } from '@/shared/lib/supabase/client';
import { useAuthModal, UserAvatar } from '@/features/auth';
import { cn } from '@/shared/lib/utils';
import { adaptiveTextColor } from '@/shared/lib/adaptive-color';

type Comment = {
  id: string;
  body: string;
  created_at: string;
  profiles: { username: string } | null;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function BookComments({
  bookId,
  userId,
  initialComments,
  fgColor,
}: {
  bookId: string;
  userId: string | null;
  initialComments: Comment[];
  fgColor: string;
}) {
  const { open: openAuth } = useAuthModal();
  const supabase = createClient();
  const [comments, setComments] = useState(initialComments);
  const [draft, setDraft] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) {
      openAuth();
      return;
    }
    if (!draft.trim()) return;
    setSubmitting(true);
    const { data, error } = await supabase
      .from('comments')
      .insert({ user_id: userId, book_id: bookId, body: draft.trim() })
      .select('id, body, created_at, profiles(username)')
      .single();
    setSubmitting(false);
    if (!error && data) {
      setComments(prev => [data as unknown as Comment, ...prev]);
      setDraft('');
    }
  }

  return (
    <section style={{ color: fgColor }} className="max-w-2xl">
      <h2 className="font-serif text-2xl font-medium mb-6 opacity-90">Discussion</h2>

      <form onSubmit={handleSubmit} className="mb-8 space-y-2">
        <textarea
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder={userId ? 'Share your thoughts…' : 'Sign in to leave a comment'}
          onClick={() => {
            if (!userId) openAuth();
          }}
          readOnly={!userId}
          rows={3}
          className={cn(
            'w-full rounded-xl px-4 py-3 text-sm bg-white/10 border outline-none resize-none',
            'placeholder:opacity-50 transition-colors focus:bg-white/15',
          )}
          style={{ borderColor: `${fgColor}30`, color: fgColor }}
        />
        {userId && (
          <button
            type="submit"
            disabled={submitting || !draft.trim()}
            className="px-5 py-2 rounded-xl text-sm font-medium transition-opacity disabled:opacity-40"
            style={{ background: fgColor, color: adaptiveTextColor(fgColor) }}
          >
            {submitting ? '…' : 'Post'}
          </button>
        )}
      </form>

      {comments.length === 0 ? (
        <p className="opacity-40 text-sm font-serif italic">No comments yet. Be the first.</p>
      ) : (
        <ul className="space-y-5">
          {comments.map(c => (
            <li key={c.id} className="flex gap-3">
              {c.profiles?.username && <UserAvatar username={c.profiles.username} size={8} />}
              <div>
                <p className="text-xs opacity-50 mb-1">
                  {c.profiles?.username ?? 'Unknown'}
                  {' · '}
                  {formatDate(c.created_at)}
                </p>
                <p className="text-sm leading-relaxed opacity-80">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
