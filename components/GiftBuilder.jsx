'use client';
import { useState } from 'react';
import EnquiryForm from './EnquiryForm';

const fills = [
  { id: 'tea', label: 'Tea and Chai', tone: '#064e40', dark: true },
  { id: 'coffee', label: 'Coffee', tone: '#54301f', dark: true },
  { id: 'makhana', label: 'Fox Nuts', tone: '#f3e3c0' },
  { id: 'spices', label: 'Spices', tone: '#d8481a', dark: true },
];

export default function GiftBuilder() {
  const [data, setData] = useState({ products: [] });
  const chosen = fills.filter((f) => data.products.includes(f.id));
  const facts = [
    data.occasion,
    Number(data.quantity) > 0 && `${data.quantity} ${Number(data.quantity) === 1 ? 'box' : 'boxes'}`,
    data.packaging && data.packaging !== 'Not sure yet' && data.packaging,
    data.destination && `delivered to ${data.destination}`,
  ].filter(Boolean);

  return (
    <div className="builder">
      <div className="box-preview" aria-hidden="true">
        <div className={`box n${chosen.length}`}>
          {chosen.length ? chosen.map((c) => (
            <span key={c.id} style={{ background: c.tone, color: c.dark ? '#fff8ec' : '#06362d' }}>{c.label}</span>
          )) : <em>Choose what goes in and it appears here.</em>}
        </div>
        <p>{facts.length ? facts.join(', ') : 'Your box'}</p>
      </div>
      <EnquiryForm id="gift" onChange={setData} />
    </div>
  );
}
