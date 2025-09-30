'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-14 w-full items-center justify-center">
         <Link href="/" className="flex justify-center items-center">
          <div className="loader"></div>
        </Link>
      </nav>
    </header>
  );
}
