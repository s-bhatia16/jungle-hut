import Clip from './Clip';
import Media from './Media';

// Three short looping clips: one large, two small. All 16:9.
export default function Reel({ clips, flip }) {
  return (
    <div className={`reel ${flip ? 'reel-flip' : ''}`}>
      {clips.map((c) => (c.src
        ? <Clip key={c.label} src={c.src} poster={c.poster} label={c.label} />
        : <Media key={c.label} kind="Video" label={c.label} />
      ))}
    </div>
  );
}
