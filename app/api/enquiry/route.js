import { forms, validate } from '@/content/forms';

// Sends each submission as JSON to FORM_WEBHOOK_URL (Zapier, Make, a Google Sheet
// script, a CRM...). With no URL set, nothing is stored and the page says so.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 });
  }
  const { form, data, website } = body || {};
  if (!Object.hasOwn(forms, form) || !data || typeof data !== 'object') return Response.json({ error: 'Unknown form' }, { status: 400 });
  if (website) return Response.json({ ok: true }); // hidden field, only bots fill it in

  const errors = validate(form, data);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return Response.json({ ok: true, preview: true });

  const clean = {};
  for (const f of forms[form].fields) {
    const v = data[f.name];
    clean[f.name] = Array.isArray(v) ? v.slice(0, 10).map((x) => String(x).slice(0, 60)).join(', ') : String(v ?? '').slice(0, 2000);
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ form, ...clean, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch (e) {
    console.error('Enquiry not delivered:', e.message);
    return Response.json({ error: 'Not delivered' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
