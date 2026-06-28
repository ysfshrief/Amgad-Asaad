'use client';

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'submitting' | 'success';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    // Demo only — no backend. Replace with a real handler
    // (e.g. /api/contact, Formspree, Resend, etc.).
    setTimeout(() => setStatus('success'), 900);
  }

  if (status === 'success') {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-gold/30 bg-ink-800 p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-2xl text-white">Message sent</h3>
        <p className="mt-3 max-w-xs text-sm text-mist">
          Thank you for reaching out. This is a demo form — connect it to your
          preferred email service to receive real enquiries.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 text-xs uppercase tracking-wide2 text-gold link-underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" type="text" required />
        <Field id="email" label="Email address" type="email" required />
      </div>
      <Field id="subject" label="Subject" type="text" />

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs uppercase tracking-wide2 text-mist"
        >
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none border border-white/15 bg-ink-800 px-4 py-3 text-sm text-white placeholder-mist-dark transition-colors focus:border-gold focus:outline-none"
          placeholder="Tell me about your project, date, and location…"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 bg-gold px-9 py-3.5 text-[12px] font-medium uppercase tracking-wide2 text-ink transition-all duration-300 hover:bg-gold-light disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  required,
}: {
  id: string;
  label: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs uppercase tracking-wide2 text-mist"
      >
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="w-full border border-white/15 bg-ink-800 px-4 py-3 text-sm text-white placeholder-mist-dark transition-colors focus:border-gold focus:outline-none"
      />
    </div>
  );
}
