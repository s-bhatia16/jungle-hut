import { site } from '@/content/site';

const icons = {
  Photo: 'M4 6h24v20H4zM4 21l7-7 6 6 4-4 7 7M21 12.500a1.500 1.500 0 1 0 .01 0',
  Video: 'M4 6h24v20H4zM13 11.500v9l7.500-4.500z',
};

// A photo when `src` is set, otherwise a pale, dashed placeholder saying what belongs there.
export default function Media({ src, alt = '', label, kind = 'Photo', position, className = '' }) {
  if (src) {
    return (
      <div className={`media ${className}`}>
        <img src={src} alt={alt} loading="lazy" style={position ? { objectPosition: position } : undefined} />
      </div>
    );
  }
  return (
    <div className={`media slot ${className}`}>
      {site.draft && label && (
        <div>
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d={icons[kind]} /></svg>
          <p><b>{kind} to Come</b>{label}</p>
        </div>
      )}
    </div>
  );
}
