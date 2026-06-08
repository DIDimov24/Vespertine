import { fetchBooks } from '@/features/books/lib/books-db';
import { HomeSections } from '@/features/home';

export default async function Home() {
  const books = await fetchBooks({ limit: 40 });
  const featured = books[0] ?? null;

  if (!featured) {
    return (
      <div className="flex min-h-screen items-center justify-center px-8 text-center">
        <p className="font-serif text-2xl text-(--color-foreground)">
          The shelves are momentarily empty. Please try again shortly.
        </p>
      </div>
    );
  }

  return <HomeSections featured={featured} books={books} />;
}
