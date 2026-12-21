import EnquiryForm from '@/components/EnquiryForm';
import Media from '@/components/Media';

export const metadata = {
  title: 'Business Enquiries',
  description: 'Bulk quantities, customised assortments and international supply partnerships with Jungle Hut.',
};

export default function Business() {
  return (
    <section className="section green page-top">
      <div className="wrap split">
        <div>
          <h1>Bring Jungle Hut to Your Business.</h1>
          <p className="lead">For retailers, distributors, hospitality businesses and corporate buyers.</p>
          <p>Register your interest in bulk quantities, customised assortments and international supply partnerships.</p>
          <Media label="Bulk packaging, cartons and a retail display" />
        </div>
        <EnquiryForm id="business" />
      </div>
    </section>
  );
}
