'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-14 items-center justify-center">
        <Link href="/" aria-label="Página Inicial">
          <Image
            src="https://i.postimg.cc/MKh3z38N/a5dbab3b-66e3-46b3-adf1-503272e01ceb.png"
            alt="Yasmim Tattu Logo"
            width={160}
            height={40}
            priority
          />
        </Link>
      </nav>
    </header>
  );
}
