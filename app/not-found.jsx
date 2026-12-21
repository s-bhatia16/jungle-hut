import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section page-top">
      <div className="wrap">
        <h1>This Page Does Not Exist</h1>
        <p className="lead">The link may be old, or the address mistyped.</p>
        <Link className="button" href="/">Go to the Homepage</Link>
      </div>
    </section>
  );
}
