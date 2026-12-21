import Link from 'next/link';
import Clip from '@/components/Clip';
import EnquiryForm from '@/components/EnquiryForm';
import Feathers from '@/components/Feathers';
import Media from '@/components/Media';
import NotifyLink from '@/components/NotifyLink';
import Reel from '@/components/Reel';
import { categories, clips, culture, gifts, pillars, stories, storyMedia } from '@/content/home';

export default function Home() {
  const [lead, ...rest] = stories;
  return (
    <>
      {/* Hero. The film has its own captions in the middle of the frame, so our text stays low. */}
      <section className="hero">
        <Clip className="hero-clip" src="/media/brand-film.mp4" mobileSrc="/media/brand-film-mobile.mp4" poster="/media/hero-poster.jpg" label="Jungle Hut brand film: scenes of India, its tea gardens, spices, fox nuts and chai" eager sound />
        <div className="wrap hero-text">
          <h1>India&rsquo;s Heritage.<br />The World&rsquo;s Table.</h1>
          <div className="hero-side">
            <p>Something extraordinary is brewing. Discover authentic Indian flavours, timeless traditions and nature&rsquo;s treasures. Coming soon.</p>
            <div className="actions">
              <a className="button button-orange" href="#waitlist">Join the Waitlist</a>
              <a className="button button-ghost" href="#story">Discover Our World</a>
            </div>
          </div>
        </div>
        <Feathers />
      </section>

      {/* Story */}
      <section className="section" id="story">
        <div className="wrap story">
          <div>
            <h2>A Thousand Years of Tradition. A New Journey to the World.</h2>
            {/* Brief also says "and organic ingredients". Held back until organic claims are approved. */}
            <p className="lead">India is a land of diverse flavours, ancient traditions and extraordinary natural ingredients. Jungle Hut is beginning a new journey to bring Indian food heritage to the global table, with a focus on thoughtful sourcing.</p>
            <p>Rooted in India. Inspired by nature. Created for the world.</p>
            <Link className="button" href="/our-story">Discover Our Story</Link>
          </div>
          <div className="capsules">
            {storyMedia.map((m, i) => <Media key={i} {...m} />)}
          </div>
        </div>
        <dl className="wrap pillars">
          {pillars.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}
        </dl>
      </section>

      {/* Flavours */}
      <section className="section flavours" id="flavours">
        <div className="wrap head">
          <h2>From the Heart of India, to Your Everyday Life.</h2>
          <div>
            <p>Explore our upcoming collection of teas, chai masala, coffee, fox nuts, Indian spices and curated gift boxes. Each category celebrates a different part of India&rsquo;s culinary heritage.</p>
            <div className="actions">
              <Link className="button" href="/products">Explore Our Collection</Link>
              <a className="text-link" href="#waitlist">Join the Waitlist</a>
            </div>
          </div>
        </div>
        <ul className="wrap categories">
          {categories.map((c) => (
            <li key={c.title}>
              <Link href={c.href}>
                <Media {...c} />
                <h3>{c.title}</h3>
              </Link>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Teas */}
      <section className="flavour green" id="teas">
        <div className="wrap head">
          <h2>Every Cup Has a Story.</h2>
          <div>
            <p>Discover the character of Indian tea, from bold Assam brews to delicate Darjeeling leaves and comforting masala chai.</p>
            <p>&ldquo;Chai&rdquo; simply means tea, so masala chai is spiced tea: black tea simmered with milk, ginger and cardamom.</p>
            <div className="actions">
              <Link className="button button-cream" href="/products#tea">Explore Teas</Link>
              <Link className="button button-line" href="/products#tea-journey">Discover the Tea Journey</Link>
              <NotifyLink interest="tea" className="text-link" />
            </div>
          </div>
        </div>
        <Reel clips={clips.tea} />
      </section>

      {/* Coffee */}
      <section className="flavour cream" id="coffees">
        <div className="wrap head">
          <h2>Discover India, One Brew at a Time.</h2>
          <div>
            <p>From shaded estates to aromatic roasted beans, explore India&rsquo;s coffee traditions.</p>
            <div className="actions">
              <Link className="button" href="/products#coffee">Explore Coffee</Link>
              <Link className="button button-line" href="/products#coffee-journey">Discover the Coffee Journey</Link>
              <NotifyLink interest="coffee" className="text-link" />
            </div>
          </div>
        </div>
        <Reel clips={clips.coffee} flip />
      </section>

      {/* Fox nuts */}
      <section className="flavour sand" id="makhana">
        <div className="wrap head">
          <h2>An Indian Classic. A New Way to Snack.</h2>
          <div>
            <p>Discover makhana, a traditional Indian ingredient with a light, crunchy texture.</p>
            <p>Also called fox nuts, they are not nuts at all. They are the popped seeds of a water lily, and you eat them by the handful, like popcorn.</p>
            <div className="actions">
              <Link className="button" href="/products#fox-nuts">Explore Fox Nuts</Link>
              <Link className="button button-line" href="/products#fox-nuts-journey">Discover the Makhana Journey</Link>
              <NotifyLink interest="makhana" className="text-link" />
            </div>
          </div>
        </div>
        <Reel clips={clips.makhana} />
      </section>

      {/* Spices */}
      <section className="flavour burnt" id="spices">
        <div className="wrap head">
          <h2>The Flavours That Travelled the World.</h2>
          <div>
            <p>Explore India&rsquo;s aromatic spice traditions.</p>
            <p>From turmeric (haldi) and cumin (jeera) to the cardamom (elaichi) in every good chai: whole, ground and blended.</p>
            <div className="actions">
              <Link className="button button-cream" href="/products#spices">Explore Spices</Link>
              <Link className="button button-line" href="/products#spices-journey">Discover the Spice Journey</Link>
              <NotifyLink interest="spices" className="text-link" />
            </div>
          </div>
        </div>
        <Reel clips={clips.spices} flip />
      </section>

      {/* Gifting */}
      <section className="section" id="gifting">
        <div className="wrap head">
          <h2>Give a Taste of India.</h2>
          <div>
            <p>Thoughtfully curated gifts inspired by India&rsquo;s flavours and heritage. These are our proposed collections, with suggested contents.</p>
            <Link className="button" href="/gifting">Explore Gift Boxes</Link>
          </div>
        </div>
        <ul className="wrap gifts">
          {gifts.map((g) => (
            <li key={g.name}>
              <Media {...g} label={`${g.name} box, open`} />
              <h3>{g.name}</h3><p>{g.contents}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Custom gift box and business: the forms are on their own pages */}
      <section className="doors">
        <div className="sand" id="gift-box">
          <h2>Make It Personal. Make It Jungle Hut.</h2>
          <p>Create a bespoke gift with your choice of Indian teas, coffees, fox nuts and spices. Tell us the occasion, quantity and packaging preferences.</p>
          <Link className="button" href="/gifting#gift-box">Build Your Gift Box</Link>
        </div>
        <div className="green" id="business">
          <h2>Bring Jungle Hut to Your Business.</h2>
          <p>For retailers, distributors, hospitality businesses and corporate buyers: register interest in bulk quantities, customised assortments and international supply partnerships.</p>
          <Link className="button button-cream" href="/business">Submit a Business Enquiry</Link>
        </div>
      </section>

      {/* Waitlist */}
      <section className="section marigold waitlist" id="waitlist">
        <div className="wrap split">
          <div>
            <h2>Be Part of Our Beginning.</h2>
            <p className="lead">Be among the first to discover Jungle Hut. Register for launch updates, early access and exclusive launch offers.</p>
          </div>
          <EnquiryForm id="waitlist" />
        </div>
      </section>

      {/* Stories */}
      <section className="section" id="stories">
        <div className="wrap head">
          <h2>Every Region Has a Story.</h2>
          <div>
            <p>The places behind the flavours, and when to go and see them for yourself.</p>
            <Link className="button" href="/stories">Explore Stories From India</Link>
          </div>
        </div>
        <div className="wrap stories">
          {[lead, ...rest].map((s) => (
            <article key={s.slug}>
              <Media {...s} />
              <div>
                <h3><Link href={`/stories/${s.slug}`}>{s.title}</Link></h3>
                <p>{s.excerpt}</p>
                <p className="where"><b>{s.where}</b>{s.when}</p>
                <span className="text-link" aria-hidden="true">Read Story</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Culture */}
      <section className="section green" id="culture">
        <div className="wrap head">
          <h2>Beyond Flavours. Discover a Living Heritage.</h2>
          <div>
            <p>Explore India&rsquo;s classical dance forms, yoga traditions, traditional arts, craftsmanship, festivals and culinary customs. Celebrate the diversity behind the ingredients and stories we share.</p>
            <Link className="button button-cream" href="/culture">Discover Indian Culture</Link>
          </div>
        </div>
        <ul className="wrap trio">
          {culture.filter((c) => c.featured).map((c) => (
            <li key={c.title}>
              <Media {...c} />
              <h3>{c.title}</h3><p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing. The footer follows. */}
      <section className="section closing">
        <div className="wrap">
          <img src="/brand/logo-color.webp" alt="Jungle Hut" width="220" height="281" loading="lazy" />
          <div>
            <h2>India&rsquo;s Heritage. The World&rsquo;s Table.</h2>
            <p className="lead">Jungle Hut is coming soon. Stay connected as we prepare to bring India&rsquo;s flavours to the world.</p>
            <div className="actions">
              <a className="button" href="#waitlist">Join the Waitlist</a>
              <Link className="text-link" href="/contact">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
