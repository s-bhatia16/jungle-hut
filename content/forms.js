import { interests } from './site';

const products = { name: 'interests', label: 'Product interests', type: 'chips', options: interests };

// Shared by the form component and the API route, so both check the same fields.
export const forms = {
  waitlist: {
    submit: 'Join the Exclusive Waitlist',
    done: { title: "You're on the List.", text: "We'll be in touch when Jungle Hut launches." },
    fields: [
      { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
      { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', wide: true },
      { ...products, wide: true },
      { name: 'consent', type: 'consent', required: true, wide: true, label: 'I agree to be contacted by Jungle Hut about its launch and offers.' },
    ],
  },
  business: {
    submit: 'Submit a Business Enquiry',
    done: { title: 'Enquiry Sent.', text: 'We will reply to the email address you gave.' },
    fields: [
      { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
      { name: 'company', label: 'Company', required: true, autoComplete: 'organization' },
      { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
      { name: 'country', label: 'Country', required: true, autoComplete: 'country-name' },
      { name: 'quantity', label: 'Estimated quantity', hint: 'For example, 200 kg a month' },
      { ...products, wide: true },
      { name: 'requirements', label: 'Requirements', type: 'textarea', wide: true },
    ],
  },
  gift: {
    submit: 'Send My Gift Box Enquiry',
    done: { title: 'Enquiry Sent.', text: 'We will come back to you with options for your box.' },
    fields: [
      { name: 'products', label: 'What goes in the box?', type: 'chips', required: true, wide: true, options: interests.filter((i) => i.id !== 'gifts') },
      { name: 'occasion', label: 'Occasion', type: 'select', required: true, options: ['Festival', 'Wedding', 'Birthday', 'Corporate gift', 'Thank you', 'Something else'] },
      { name: 'quantity', label: 'Number of boxes', type: 'number', required: true },
      { name: 'packaging', label: 'Packaging', type: 'select', options: ['Not sure yet', 'Classic box', 'Box with custom sleeve', 'Hamper'] },
      { name: 'branding', label: 'Branding', type: 'select', options: ['None', 'Message card', 'Your logo on the sleeve', 'Logo and message card'] },
      { name: 'destination', label: 'Delivery destination', required: true, hint: 'City and country', wide: true },
      { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
      { name: 'contact', label: 'Email or phone', required: true },
    ],
  },
  contact: {
    submit: 'Send Message',
    done: { title: 'Message Sent.', text: 'We will reply to the email address you gave.' },
    fields: [
      { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
      { name: 'message', label: 'Message', type: 'textarea', required: true, wide: true },
    ],
  },
};

export function validate(formId, data) {
  const errors = {};
  for (const f of forms[formId].fields) {
    const v = data[f.name];
    const empty = v == null || v === false || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length);
    if (empty) {
      if (f.required) errors[f.name] = f.type === 'consent' ? 'Tick the box so we can contact you.' : f.type === 'chips' ? 'Choose at least one.' : f.type === 'select' ? 'Choose an option.' : 'Fill in this field.';
      continue;
    }
    if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) errors[f.name] = 'Enter an email address like name@example.com.';
    if (f.type === 'tel' && (String(v).match(/\d/g) || []).length < 7) errors[f.name] = 'Enter a full phone number, with country code.';
    if (f.type === 'number' && !(Number(v) >= 1)) errors[f.name] = 'Enter 1 or more.';
  }
  return errors;
}
