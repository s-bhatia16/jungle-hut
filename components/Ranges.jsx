import Media from './Media';
import { coffee, makhana, spices, teas } from '@/content/home';

// The product cards for each range, shown on the Our Products page.
function Teas() {
  return (
    <ul className="teas">
      {teas.map((t) => (
        <li key={t.name}>
          <Media {...t} kind="Photo" label={t.kind ? 'Spices, ground' : 'Cup, from above'} />
          <h3>{t.name}</h3><p>{t.note}</p>{t.kind && <p className="kind">{t.kind}</p>}
        </li>
      ))}
    </ul>
  );
}

function Coffee() {
  return (
    <div className="coffee-groups">
      {coffee.map((g) => (
        <div className="coffee-group" key={g.group}>
          <h3>{g.group}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i.name}>
                {i.tone && <span className="bean" style={{ background: i.tone }} />}
                <h4>{i.name}</h4><p>{i.note}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Makhana() {
  return (
    <ul className="bowls">
      {makhana.map((m) => (
        <li key={m.name}>
          <Media {...m} label={`${m.name} bowl`} />
          <h3>{m.name}</h3><p>{m.note}</p>
        </li>
      ))}
    </ul>
  );
}

function Spices() {
  return (
    <div className="spices">
      {spices.map((g) => (
        <div className={`spice-group g${g.items.length}`} key={g.group}>
          <h3>{g.group}</h3>
          <ul>
            {g.items.map((s) => (
              <li key={s.name} style={{ background: s.tone }} className={s.light ? 'on-light' : ''}>
                <p className="hindi" lang="hi">{s.hindi}</p>
                <p className="say">{s.say}</p>
                <div><h4>{s.name}</h4><p>{s.note}</p></div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export const ranges = { tea: Teas, coffee: Coffee, 'fox-nuts': Makhana, spices: Spices };
