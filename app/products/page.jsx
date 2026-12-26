import EnquiryForm from '@/components/EnquiryForm';
import Journey from '@/components/Journey';
import Media from '@/components/Media';
import NotifyLink from '@/components/NotifyLink';
import { ranges } from '@/components/Ranges';
import Link from 'next/link';
import { Fragment } from 'react';
import { journeyClips, journeys, products } from '@/content/home';

export const metadata = {
  title: 'Our Products',
  description: 'The proposed Jungle Hut range of Indian teas, coffees, fox nuts and spices, and how each one is made.',
};

export default function Products() {
  return (
    <>
      <section className="section page-top products-top">
        <div className="wrap">
          <h1>Our Products</h1>
          <p className="lead">Our proposed range of Indian teas, coffees, fox nuts and spices, and the journey each one takes to reach you.</p>
          <nav className="jump" aria-label="Products on this page">
            {products.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title}</a>)}
            <Link href="/gifting">Gift Boxes</Link>
          </nav>
        </div>
      </section>

      {products.map((p) => {
        const Range = ranges[p.id];
        return (
        <Fragment key={p.id}>
          <section className="section" id={p.id}>
            <div className="wrap range">
              <Media src={p.media.src} alt={p.media.alt} position={p.media.position} />
              <div>
                <h2>{p.title}</h2>
                <p className="lead">{p.intro}</p>
                <Range />
                <NotifyLink interest={p.interest} />
              </div>
            </div>
          </section>
          <Journey id={`${p.id}-journey`} journey={journeys[p.journey]} theme={p.theme} clips={journeyClips[p.id]} />
        </Fragment>
        );
      })}

      <section className="section sand waitlist" id="waitlist">
        <div className="wrap split">
          <div>
            <h2>Be Part of Our Beginning.</h2>
            <p className="lead">Register for launch updates, early access and exclusive launch offers.</p>
          </div>
          <EnquiryForm id="waitlist" />
        </div>
      </section>
    </>
  );
}
