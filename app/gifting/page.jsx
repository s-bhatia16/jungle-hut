import GiftBuilder from '@/components/GiftBuilder';
import { giftImage, gifts } from '@/content/home';

export const metadata = {
  title: 'Gifting',
  description: "Gift boxes inspired by India's flavours and heritage. Choose a collection or build your own.",
};

export default function Gifting() {
  return (
    <>
      <section className="gift-feature gift-page">
        <div className="gift-photo"><img src={giftImage.src} alt={giftImage.alt} /></div>
        <div className="gift-text">
          <h1>Give a Taste of India.</h1>
          <p>Curated gifts inspired by India&rsquo;s flavours and heritage. Our proposed collections:</p>
          <dl className="gift-list">
            {gifts.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>{g.contents}</dd></div>)}
          </dl>
          <a className="button" href="#gift-box">Build Your Gift Box</a>
        </div>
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
