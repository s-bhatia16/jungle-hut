'use client';

// Goes to the waitlist and ticks the matching product there.
export default function NotifyLink({ interest, children = 'Notify Me at Launch', className = 'button' }) {
  return (
    <a className={className} href="#waitlist"
      onClick={() => window.dispatchEvent(new CustomEvent('waitlist:interest', { detail: interest }))}>
      {children}
    </a>
  );
}
