'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/portfolio', label: 'Portfólio' },
  { href: '/contato', label: 'Contato' },
  { href: '/agendamento', label: 'Agendamento' },
];

export default function Header() {
  const pathname = usePathname();

  // Divide os itens do menu para colocar o logo no meio
  const middleIndex = Math.ceil(navItems.length / 2);
  const leftNavItems = navItems.slice(0, middleIndex);
  const rightNavItems = navItems.slice(middleIndex);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <li key={href}>
      <Link
        href={href}
        className={cn(
          'relative text-sm font-medium text-muted-foreground transition-colors hover:text-primary',
          pathname === href && 'text-primary'
        )}
      >
        {label}
        {pathname === href && (
          <motion.div
            className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-primary"
            layoutId="underline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-14 items-center justify-between">
        <ul className="flex items-center justify-start space-x-6 w-1/3">
          {leftNavItems.map(NavLink)}
        </ul>

        <div className="flex justify-center w-1/3">
          <div className="loader" />
        </div>

        <ul className="flex items-center justify-end space-x-6 w-1/3">
          {rightNavItems.map(NavLink)}
        </ul>
      </nav>
    </header>
  );
}
