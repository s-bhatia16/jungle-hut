'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/content/site';

export default function Header() {
  const home = usePathname() === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const clear = home && !scrolled && !open;
  return (
    <header className={`header ${clear ? 'is-clear' : ''}`}>
      <div className="wrap header-row">
        <Link href="/" className="header-logo" aria-label="Jungle Hut, home" onClick={() => setOpen(false)}>
          <img src={clear ? '/brand/logo-white.webp' : '/brand/logo-color.webp'} alt="" width="55" height="70" />
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'is-open' : ''} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <Link className="button button-orange" href="/#waitlist" onClick={() => setOpen(false)}>Join the Waitlist</Link>
        </nav>
      </div>
    </header>
  );
}
