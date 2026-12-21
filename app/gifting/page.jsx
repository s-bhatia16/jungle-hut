import GiftBuilder from '@/components/GiftBuilder';
import Media from '@/components/Media';
import { gifts } from '@/content/home';

export const metadata = {
  title: 'Gifting',
  description: "Gift boxes inspired by India's flavours and heritage. Choose a collection or build your own.",
};

export default function Gifting() {
  return (
    <>
      <section className="section page-top">
        <div className="wrap">
          <h1>Give a Taste of India.</h1>
          <p className="lead">Thoughtfully curated gifts inspired by India&rsquo;s flavours and heritage. These are our proposed collections, with suggested contents.</p>
          <a className="button" href="#gift-box">Build Your Gift Box</a>
        </div>
        <ul className="wrap gifts">
          {gifts.map((g) => (
            <li key={g.name}>
              <Media {...g} label={`${g.name} box, open`} />
              <h2>{g.name}</h2><p>{g.contents}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="section sand" id="gift-box">
        <div className="wrap">
          <div className="head">
            <h2>Make It Personal. Make It Jungle Hut.</h2>
            <p>Create a bespoke gift with your choice of Indian teas, coffees, fox nuts and spices. Tell us the occasion, quantity and packaging preferences.</p>
          </div>
          <GiftBuilder />
        </div>
      </section>
    </>
  );
}
