import Media from '@/components/Media';
import { culture } from '@/content/home';

export const metadata = {
  title: 'Cultures of India',
  description: "India's classical dance, yoga, craft, festivals and food customs.",
};

export default function Culture() {
  return (
    <section className="section green page-top">
      <div className="wrap">
        <h1>Cultures of India</h1>
        <p className="lead">Explore India&rsquo;s classical dance forms, yoga traditions, traditional arts, craftsmanship, festivals and culinary customs. Longer pieces on each are in progress.</p>
      </div>
      <ul className="wrap mosaic">
        {culture.map((c) => (
          <li key={c.title} style={{ gridArea: c.area }}>
            <Media {...c} />
            <h2>{c.title}</h2><p>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
