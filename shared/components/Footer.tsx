import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/public/vespertine-logo.png';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/50 py-12 px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src={Logo}
              alt="Vespertine"
              width={32}
              height={32}
              className="size-8 object-contain"
            />
            <span className="font-serif text-lg text-(--color-foreground)/80">
              Vespertine
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            A library for those who read at dusk.
          </p>
        </div>

        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-(--color-foreground) transition-colors">
            Home
          </Link>
          <Link
            href="/library"
            className="hover:text-(--color-foreground) transition-colors"
          >
            Library
          </Link>
        </nav>
      </div>
    </footer>
  );
}
