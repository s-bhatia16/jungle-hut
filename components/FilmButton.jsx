'use client';
import { useRef } from 'react';

export default function FilmButton() {
  const dialog = useRef(null);
  const video = useRef(null);
  const open = () => {
    dialog.current.showModal();
    video.current.currentTime = 0;
    video.current.play().catch(() => {});
  };
  return (
    <>
      <button className="film-button" onClick={open}>Watch the Film with Sound</button>
      <dialog ref={dialog} className="film" aria-label="Jungle Hut brand film" onClose={() => video.current.pause()}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <video ref={video} src="/media/brand-film.mp4" controls playsInline preload="none" />
        <button className="film-close" onClick={() => dialog.current.close()}>Close Film</button>
      </dialog>
    </>
  );
}
