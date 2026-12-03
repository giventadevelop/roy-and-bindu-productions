'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useTenantSettings } from '@/components/TenantSettingsProvider';
import { filmTw } from './filmDesignTokens';
import { filmPlayfair } from './filmFonts';

/** Inbox that receives every public contact submission. */
const CONTACT_INBOX = process.env.NEXT_PUBLIC_CONTACT_TO_EMAIL || 'sales@giventa.com';

const ORGANIZATION = 'R&B Productions';
const ADDRESS = 'Brisbane, Queensland, Australia';

const FRIENDLY_SEND_FAILED =
  "We couldn't deliver your message just now. Please try again in a few minutes, or email us using the address on this page.";

/** Backend may return HTTP 200 with `{ success: false, error: "..." }`. */
function parseContactApiFailure(data: unknown): { failed: boolean; technicalDetail: string } {
  if (!data || typeof data !== 'object') return { failed: false, technicalDetail: '' };
  const d = data as { success?: boolean; error?: string; message?: string };
  if (d.success === false) {
    const raw =
      typeof d.error === 'string' && d.error.trim()
        ? d.error.trim()
        : typeof d.message === 'string' && d.message.trim()
          ? d.message.trim()
          : '';
    return { failed: true, technicalDetail: raw || '(success=false, no error string)' };
  }
  if (d.success !== true && typeof d.error === 'string' && d.error.trim()) {
    return { failed: true, technicalDetail: d.error.trim() };
  }
  return { failed: false, technicalDetail: '' };
}

const inputClass =
  'w-full rounded-lg border border-[#333333] bg-[#0f0f0f] px-4 py-3 text-base text-white placeholder:text-white/40 transition focus:border-[#E11D48] focus:outline-none focus:ring-2 focus:ring-[#E11D48]/40';

const labelClass = 'flex flex-col gap-2 text-sm font-semibold text-white/90';

/**
 * R&B Productions contact details plus a message form (POST /api/proxy/contact-form-email).
 * The submission goes to CONTACT_INBOX and a confirmation goes to the sender (CONTACT email type).
 */
export default function RbContactSection() {
  const { settings } = useTenantSettings();
  const phone = settings?.phoneNumber?.trim() || '';
  const publicEmail = settings?.email?.trim() || '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = fullName.trim();
    const senderEmail = email.trim();
    const note = message.trim();

    if (!name || name.length < 2) {
      setSubmitStatus('error');
      setSubmitMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (!senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      setSubmitStatus('error');
      setSubmitMessage('Please enter a valid email address.');
      return;
    }
    if (!note || note.length < 10) {
      setSubmitStatus('error');
      setSubmitMessage('Please enter a message (at least 10 characters).');
      return;
    }
    if (!consent) {
      setSubmitStatus('error');
      setSubmitMessage('Please agree to data collection to submit.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    const [firstName, ...restNameParts] = name.split(/\s+/);
    const lastName = restNameParts.join(' ').trim() || 'N/A';
    const messageBody = phoneNumber.trim() ? `${note}\n\nPhone: ${phoneNumber.trim()}` : note;

    try {
      const response = await fetch('/api/proxy/contact-form-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          messageBody,
          senderEmail,
          toEmail: CONTACT_INBOX,
          emailType: 'CONTACT',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const { failed: bodyFailed, technicalDetail } = parseContactApiFailure(data);

      if (response.ok && !bodyFailed) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you. Your message was sent, and a copy is on its way to the email you entered.');
        setFullName('');
        setEmail('');
        setPhoneNumber('');
        setMessage('');
        setConsent(false);
      } else {
        console.error('[RbContactSection] Contact send failed', {
          technicalDetail,
          httpStatus: response.status,
          responseBody: data,
        });
        setSubmitStatus('error');
        setSubmitMessage(FRIENDLY_SEND_FAILED);
      }
    } catch (err) {
      console.error('[RbContactSection] Contact send exception', err);
      setSubmitStatus('error');
      setSubmitMessage(FRIENDLY_SEND_FAILED);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSuccess = submitStatus === 'success';

  return (
    <section className={`bg-[#161616] py-14 md:py-20`} aria-label="Contact form">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:px-8">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.35em] ${filmTw.accent}`}>Contact</p>
          <h2 className={`${filmPlayfair.className} mt-2 text-3xl font-bold text-white md:text-4xl`}>Get in touch</h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            Questions about our films, productions or partnerships — send a note and we will reply to the email you
            give us.
          </p>
          <ul className={`mt-8 divide-y divide-[#333333] border-y ${filmTw.borderSubtle}`}>
            <li className="flex flex-col gap-1 py-4">
              <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${filmTw.muted}`}>
                <Building2 className={`h-5 w-5 shrink-0 ${filmTw.accent}`} aria-hidden="true" />
                Organization
              </span>
              <strong className="text-base text-white">{ORGANIZATION}</strong>
            </li>
            <li className="flex flex-col gap-1 py-4">
              <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${filmTw.muted}`}>
                <MapPin className={`h-5 w-5 shrink-0 ${filmTw.accent}`} aria-hidden="true" />
                Address
              </span>
              <strong className="text-base text-white">{ADDRESS}</strong>
            </li>
            {phone ? (
              <li className="flex flex-col gap-1 py-4">
                <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${filmTw.muted}`}>
                  <Phone className={`h-5 w-5 shrink-0 ${filmTw.accent}`} aria-hidden="true" />
                  Phone
                </span>
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={`text-base font-semibold text-white ${filmTw.accentHover}`}>
                  {phone}
                </a>
              </li>
            ) : null}
            {publicEmail ? (
              <li className="flex flex-col gap-1 py-4">
                <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${filmTw.muted}`}>
                  <Mail className={`h-5 w-5 shrink-0 ${filmTw.accent}`} aria-hidden="true" />
                  Email
                </span>
                <a href={`mailto:${publicEmail}`} className={`break-all text-base font-semibold text-white ${filmTw.accentHover}`}>
                  {publicEmail}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          autoComplete="off"
          className={`space-y-5 rounded-xl border ${filmTw.borderSubtle} ${filmTw.surfaceDefault} p-5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:p-8`}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className={labelClass}>
              Name *
              <input
                type="text"
                name="full_name"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClass}
                required
              />
            </label>
            <label className={labelClass}>
              Email *
              <span className="group relative block">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition group-focus-within:text-[#E11D48]"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  name="email_address"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${inputClass} pl-11`}
                  required
                />
              </span>
            </label>
          </div>
          <label className={labelClass}>
            Phone
            <span className="group relative block">
              <Phone
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition group-focus-within:text-[#E11D48]"
                aria-hidden="true"
              />
              <input
                type="tel"
                name="phone_number"
                autoComplete="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className={`${inputClass} pl-11`}
              />
            </span>
          </label>
          <label className={labelClass}>
            Message *
            <textarea
              name="message"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass} resize-y`}
              required
            />
          </label>

          <label className="flex cursor-pointer select-none items-center gap-3.5 text-[15px] text-white/85">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="h-7 w-7 min-w-[28px] shrink-0 cursor-pointer rounded border-[#555] bg-[#0f0f0f] text-[#E11D48] accent-[#E11D48] focus:ring-2 focus:ring-[#E11D48]/50 focus:ring-offset-0"
            />
            <span>I agree that my submitted data is being collected and stored.</span>
          </label>

          {submitMessage ? (
            <div
              className={`flex items-start gap-3 rounded-lg border-2 border-l-[6px] px-4 py-3.5 ${
                isSuccess ? 'border-[#22c55e] bg-[#22c55e]/[0.12]' : 'border-[#E11D48] bg-[#E11D48]/[0.14]'
              }`}
              role={isSuccess ? 'status' : 'alert'}
            >
              {isSuccess ? (
                <CheckCircle2 className="mt-0.5 h-[26px] w-[26px] shrink-0 text-[#4ade80]" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-[26px] w-[26px] shrink-0 text-[#fb7185]" aria-hidden="true" />
              )}
              <div>
                <strong
                  className={`block text-[13px] font-extrabold uppercase tracking-[0.06em] ${
                    isSuccess ? 'text-[#4ade80]' : 'text-[#fb7185]'
                  }`}
                >
                  {isSuccess ? 'Message sent' : 'Please check the form'}
                </strong>
                <p className="mt-0.5 text-[15px] font-semibold leading-snug text-white">{submitMessage}</p>
              </div>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-lg ${filmTw.accentBg} px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e1e] disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {isSubmitting ? (
              <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
            {isSubmitting ? 'Sending…' : 'Send your message'}
          </button>
        </form>
      </div>
    </section>
  );
}
