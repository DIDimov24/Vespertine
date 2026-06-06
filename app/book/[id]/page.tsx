import { notFound } from 'next/navigation';
import { fetchBook } from '@/features/books/lib/books-db';
import { createServerClient } from '@/shared/lib/supabase/server';
import { BookDetail } from '@/features/books';

type Comment = {
  id: string;
  body: string;
  created_at: string;
  profiles: { username: string } | null;
};

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [book, userBookResult, commentsResult, communityRatingsResult] =
    await Promise.all([
      fetchBook(id),
      user
        ? supabase
            .from('user_books')
            .select('is_favorited, status, rating, current_page')
            .eq('user_id', user.id)
            .eq('book_id', id)
            .single()
        : Promise.resolve(null),
      supabase
        .from('comments')
        .select('id, body, created_at, profiles(username)')
        .eq('book_id', id)
        .order('created_at', { ascending: false })
        .limit(50),
      supabase
        .from('user_books')
        .select('rating')
        .eq('book_id', id)
        .not('rating', 'is', null),
    ]);

  const communityRatings = communityRatingsResult.data ?? [];
  const communityRating =
    communityRatings.length > 0
      ? communityRatings.reduce((sum, r) => sum + (r.rating ?? 0), 0) /
        communityRatings.length
      : null;

  if (!book) notFound();

  const userBookData = userBookResult?.data
    ? {
        isFavorited: userBookResult.data.is_favorited,
        status: userBookResult.data.status,
        rating: userBookResult.data.rating,
        currentPage: userBookResult.data.current_page ?? null,
      }
    : null;

  return (
    <BookDetail
      book={book}
      userId={user?.id ?? null}
      userBookData={userBookData}
      initialComments={(commentsResult.data ?? []) as unknown as Comment[]}
      communityRating={communityRating}
    />
  );
}
