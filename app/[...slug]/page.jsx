import Link from 'next/link';
import { notFound } from 'next/navigation';
import EnquiryForm from '@/components/EnquiryForm';
import Media from '@/components/Media';
import { pages } from '@/content/pages';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((k) => ({ slug: k.split('/') }));

export async function generateMetadata({ params }) {
  const page = pages[(await params).slug.join('/')];
  return page ? { title: page.title.replace(/\.$/, ''), description: page.intro } : {};
}

export default async function HoldingPage({ params }) {
  const page = pages[(await params).slug.join('/')];
  if (!page) notFound();
  return (
    <>
      <section className="section page-top">
        <div className="wrap">
          <h1>{page.title}</h1>
          <p className="lead">{page.intro}</p>
          {page.facts && <p className="where"><b>{page.facts[0]}</b>{page.facts[1]}</p>}
          {page.story && <p>We are still writing this one. Join the waitlist and we will let you know when it is ready.</p>}
          {page.link && <Link className="button" href={page.link.href}>{page.link.label}</Link>}
          {page.src && <Media src={page.src} alt={page.alt} className="page-image" />}
          {page.items && (
            <ul className="page-list">
              {page.items.map((i) => (
                <li key={i.name}><h2>{i.href ? <Link href={i.href}>{i.name}</Link> : i.name}</h2><p>{i.text}</p></li>
              ))}
            </ul>
          )}
          {page.form && <EnquiryForm id={page.form} />}
        </div>
      </section>
      {!page.form && !page.plain && (
        <section className="section marigold waitlist" id="waitlist">
          <div className="wrap split">
            <div>
              <h2>Be Part of Our Beginning.</h2>
              <p className="lead">Register for launch updates, early access and exclusive launch offers.</p>
            </div>
            <EnquiryForm id="waitlist" preset={page.interest ? [page.interest] : undefined} />
          </div>
        </section>
      )}
    </>
  );
}
