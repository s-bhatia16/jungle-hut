'use client';
import { useEffect, useRef, useState } from 'react';

// Silent looping video with a pause control. Stays still if the visitor
// has asked for reduced motion, and only plays while on screen.
export default function Clip({ src, mobileSrc, poster, label, className = '', eager, sound }) {
  const ref = useRef(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    wanted.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    v.src = mobileSrc && window.matchMedia('(max-width: 760px)').matches ? mobileSrc : src;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, [src, mobileSrc]);

  const toggle = () => {
    const v = ref.current;
    wanted.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) toggle();
  };

  return (
    <div className={`clip ${className}`}>
      <video ref={ref} poster={poster} muted loop playsInline preload={eager ? 'auto' : 'none'} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="clip-toggle" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
        </svg>
      </button>
      {sound && (
        <button className="clip-toggle clip-sound" onClick={toggleSound}>{muted ? 'Play Sound' : 'Mute'}</button>
      )}
    </div>
  );
}
