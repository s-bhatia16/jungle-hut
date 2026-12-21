'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { forms, validate } from '@/content/forms';

const blank = (form, preset) =>
  Object.fromEntries(form.fields.map((f) => [f.name, f.type === 'chips' ? preset || [] : f.type === 'consent' ? false : '']));

export default function EnquiryForm({ id, preset, onChange }) {
  const form = forms[id];
  const [data, setData] = useState(() => blank(form, preset));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | preview | failed
  const root = useRef(null);
  const doneRef = useRef(null);
  const trap = useRef(null);

  useEffect(() => { onChange?.(data); }, [data, onChange]);

  useEffect(() => {
    if (id !== 'waitlist') return;
    const add = (e) => {
      setStatus((s) => (s === 'done' || s === 'preview' ? 'idle' : s));
      setData((d) => (d.interests.includes(e.detail) ? d : { ...d, interests: [...d.interests, e.detail] }));
    };
    window.addEventListener('waitlist:interest', add);
    return () => window.removeEventListener('waitlist:interest', add);
  }, [id]);

  useEffect(() => { if (status === 'done' || status === 'preview') doneRef.current?.focus(); }, [status]);

  const set = (name, value) => {
    setData((d) => ({ ...d, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const showErrors = (errs) => {
    setErrors(errs);
    const first = form.fields.find((f) => errs[f.name]);
    if (first) root.current?.querySelector(`[name="${first.name}"]`)?.focus();
  };

  async function submit(e) {
    e.preventDefault();
    const errs = validate(id, data);
    if (Object.keys(errs).length) return showErrors(errs);
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ form: id, data, website: trap.current.value }),
      });
      const out = await res.json();
      if (res.status === 422) { setStatus('idle'); return showErrors(out.errors); }
      if (!res.ok) throw new Error();
      setData(blank(form, preset));
      setStatus(out.preview ? 'preview' : 'done');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'done' || status === 'preview') {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <h3>{form.done.title}</h3>
        <p>{form.done.text}</p>
        {status === 'preview' && <p className="form-preview">Preview only: this form is not connected yet, so nothing was saved or sent.</p>}
        <button className="text-link" onClick={() => setStatus('idle')}>Fill in the Form Again</button>
      </div>
    );
  }

  return (
    <form className="form" ref={root} onSubmit={submit} noValidate>
      {form.fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id: fid, name: f.name, 'aria-invalid': !!err, required: f.required,
          'aria-describedby': [err && `${fid}-e`, f.hint && `${fid}-h`].filter(Boolean).join(' ') || undefined,
        };
        const error = err && <p className="error" id={`${fid}-e`}>{err}</p>;
        const opt = !f.required && <span className="optional"> (optional)</span>;

        if (f.type === 'chips') {
          return (
            <fieldset key={f.name} className="wide">
              <legend>{f.label}{opt}</legend>
              <div className="chips">
                {f.options.map((o) => (
                  <label key={o.id} className="chip">
                    <input type="checkbox" name={f.name} value={o.id} checked={data[f.name].includes(o.id)}
                      onChange={(e) => set(f.name, e.target.checked ? [...data[f.name], o.id] : data[f.name].filter((x) => x !== o.id))} />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
              {error}
            </fieldset>
          );
        }
        if (f.type === 'consent') {
          return (
            <div key={f.name} className="wide">
              <label className="consent">
                <input type="checkbox" {...common} checked={data[f.name]} onChange={(e) => set(f.name, e.target.checked)} />
                <span>{f.label} <Link href="/privacy">Privacy Policy</Link></span>
              </label>
              {error}
            </div>
          );
        }
        const field = { ...common, value: data[f.name], onChange: (e) => set(f.name, e.target.value), autoComplete: f.autoComplete };
        return (
          <div key={f.name} className={f.wide ? 'wide' : ''}>
            <label htmlFor={fid}>{f.label}{opt}</label>
            {f.type === 'textarea' ? <textarea rows={4} {...field} />
              : f.type === 'select' ? (
                <select {...field}>
                  <option value="">Choose</option>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : <input type={f.type || 'text'} min={f.type === 'number' ? 1 : undefined} {...field} />}
            {f.hint && <p className="hint" id={`${fid}-h`}>{f.hint}</p>}
            {error}
          </div>
        );
      })}
      <div className="trap" aria-hidden="true"><label>Website<input ref={trap} tabIndex={-1} autoComplete="off" /></label></div>
      <div className="wide form-foot">
        <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : form.submit}</button>
        {status === 'failed' && <p className="error" role="alert">That did not send. Check your connection and try again.</p>}
      </div>
    </form>
  );
}
