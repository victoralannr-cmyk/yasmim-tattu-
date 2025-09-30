'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-14 items-center justify-center">
        <div className="flex justify-center">
          <Link href="/" aria-label="Página Inicial">
            <div className="loader" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
