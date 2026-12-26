'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Reel from './Reel';

export default function Journey({ id, journey, theme, clips }) {
  const list = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    const read = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    read();
    el.addEventListener('scroll', read, { passive: true });
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', read); ro.disconnect(); };
  }, []);

  const move = (dir) => list.current.scrollBy({ left: dir * list.current.clientWidth * 0.7, behavior: 'smooth' });

  return (
    <section className={`journey ${theme}`} id={id}>
      <div className="wrap journey-head">
        <h2>{journey.title}</h2>
        <p>{journey.note}</p>
      </div>
      {clips && <div className="wrap journey-reel"><Reel clips={clips} /></div>}
      <ol className="steps" ref={list} tabIndex={0} aria-label="Steps, in order">
        {journey.steps.map((s) => (
          <li key={s.name}>
            <span className="step-icon"><Icon name={s.icon} /></span>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div className={`wrap journey-buttons ${edge.start && edge.end ? 'is-hidden' : ''}`}>
        <button onClick={() => move(-1)} disabled={edge.start}>Earlier Steps</button>
        <button onClick={() => move(1)} disabled={edge.end}>Later Steps</button>
      </div>
    </section>
  );
}
