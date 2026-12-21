import Link from 'next/link';
import { nav, site } from '@/content/site';
import Feathers from './Feathers';

export default function Footer() {
  const { email, phone, address } = site.contact;
  const socials = site.social.filter((s) => s.url);
  return (
    <footer className="footer">
      <Feathers to="var(--green)" />
      <div className="footer-body">
        <div className="wrap footer-grid">
          <img className="footer-logo" src="/brand/logo-white.webp" alt="Jungle Hut" width="136" height="173" loading="lazy" />
          <nav aria-label="Footer">
            {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
          <div>
            <h2>Contact</h2>
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
            {address && <p>{address}</p>}
            {!email && !phone && site.draft && <p>Contact details to be confirmed</p>}
            <Link href="/contact">Send Us a Message</Link>
          </div>
          <div>
            <h2>Follow</h2>
            {socials.map((s) => <a key={s.name} href={s.url}>{s.name}</a>)}
            {!socials.length && site.draft && <p>{site.social.map((s) => s.name).join(', ')}: links to be confirmed</p>}
          </div>
        </div>
        <div className="wrap footer-legal">
          <p>© {new Date().getFullYear()} Jungle Hut</p>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
