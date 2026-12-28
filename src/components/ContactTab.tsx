import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { RiverWaveRibbon, SunburstMandala } from './AlponaOrnaments';

interface ContactTabProps {
  focusFormNonce: number;
}

type RevealField = 'phone' | 'email';

interface InquiryFormState {
  name: string;
  organization: string;
  message: string;
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  organization: '',
  message: '',
};

function buildWhatsAppMessage(data: InquiryFormState): string {
  return [
    `Hello ${PROFILE.signatureName},`,
    '',
    'I am reaching out to you after viewing your portfolio website.',
    '',
    `Name: ${data.name}`,
    `Organization / Channel: ${data.organization}`,
    '',
    'Message:',
    data.message,
    '',
    '— Sent via Purbasha Basu Portfolio',
  ].join('\n');
}

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for restricted iframe clipboard contexts
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactTab({ focusFormNonce }: ContactTabProps) {
  const [revealed, setRevealed] = useState<Record<RevealField, boolean>>({
    phone: false,
    email: false,
  });
  const [copiedField, setCopiedField] = useState<RevealField | null>(null);
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<InquiryFormState | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const autoWhatsAppLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (focusFormNonce > 0) {
      const id = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [focusFormNonce]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const toggleReveal = (field: RevealField) => {
    setRevealed((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleCopy = async (field: RevealField, value: string) => {
    const success = await copyToClipboard(value);
    if (!success) return;

    setCopiedField(field);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedOrg = form.organization.trim();
    const trimmedMsg = form.message.trim();

    if (!trimmedName || !trimmedOrg || !trimmedMsg) {
      setError('Please complete your name, organization or channel, and message.');
      return;
    }

    const payload: InquiryFormState = {
      name: trimmedName,
      organization: trimmedOrg,
      message: trimmedMsg,
    };

    setError(null);
    setSubmittedData(payload);

    const url = buildWhatsAppUrl(buildWhatsAppMessage(payload));
    if (autoWhatsAppLinkRef.current) {
      autoWhatsAppLinkRef.current.href = url;
      autoWhatsAppLinkRef.current.click();
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setError(null);
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

  const previewMessage = submittedData ? buildWhatsAppMessage(submittedData) : '';
  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${PROFILE.signatureName}, I am reaching out after viewing your portfolio website.`
  );
  const whatsappHref = submittedData
    ? buildWhatsAppUrl(previewMessage)
    : quickWhatsAppHref;

  const mailtoDraftHref = submittedData
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry — ${submittedData.organization}`
      )}&body=${encodeURIComponent(previewMessage)}`
    : `mailto:${PROFILE.email}`;

  return (
    <div className="tab-panel-enter space-y-10">
      <a
        ref={autoWhatsAppLinkRef}
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        Open WhatsApp
      </a>

      {/* Editorial Hero Banner with Spinning Sunburst Wheel & Flowing River Wave Border */}
      <div className="broadcast-hero-bg relative overflow-hidden rounded-2xl border border-[#E8BC4A]/30 text-white shadow-[0_18px_42px_-22px_rgba(11,30,61,0.55)]">
        <div
          aria-hidden="true"
          className="banner-soft-sheen pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.24)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.22)_0%,transparent_70%)]"
        />

        {/* 3. Right-center floating Surya Sunburst mandala — slow 360° spin + halo glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 sm:-right-20 sm:h-80 sm:w-80"
        >
          <div className="alpona-sun-halo h-full w-full">
            <SunburstMandala tone="gold" className="alpona-sun-spin h-full w-full" />
          </div>
        </div>

        {/* 4. Bottom-edge full-width flowing Dhau (River Wave) ribbon — serene horizontal tide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 overflow-hidden sm:h-10"
        >
          <div className="alpona-wave-drift h-full w-[125%]">
            <RiverWaveRibbon tone="gold" className="h-full w-full" />
          </div>
        </div>

        <div className="accent-bar-tri relative z-10 h-[3px] w-full" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 pb-10 sm:p-8 sm:pb-12 lg:flex-row lg:items-end lg:p-10 lg:pb-12">
          <div className="max-w-2xl">
            <div
              style={{ ['--delay' as string]: '60ms' }}
              className="hero-enter inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#F4D98A]"
            >
              <Sparkles className="float-gentle h-3.5 w-3.5" aria-hidden="true" />
              <span>Direct Correspondence</span>
            </div>
            <h2
              style={{ ['--delay' as string]: '150ms' }}
              className="hero-enter font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              Contact &amp; Bookings
            </h2>
            <p
              style={{ ['--delay' as string]: '250ms' }}
              className="hero-enter mt-2.5 text-sm leading-[1.75] text-[#DCE4F0] sm:text-[15px]"
            >
              Available for anchoring, event hosting, field reporting, and
              voice-over assignments. Inquiries open directly in WhatsApp with
              your message ready to send.
            </p>
          </div>

          <a
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ ['--delay' as string]: '340ms' }}
            className="hero-enter btn-sheen inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_26px_-8px_rgba(22,163,74,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#86EFAC] lg:self-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Quick WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Hidden-by-Default Direct Contact Cards (Locations Removed) */}
        <div className="space-y-4 lg:col-span-5">
          {/* WhatsApp or Call Card (Same Number — Both Logos) */}
          <div
            style={{ ['--delay' as string]: '60ms' }}
            className="stagger-card card-lift group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_32px_-18px_rgba(11,30,61,0.18)]"
          >
            <div className="h-[3px] w-full bg-gradient-to-r from-[#0B1E3D] to-[#16A34A]" aria-hidden="true" />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Dual Call + WhatsApp Icon Badge */}
                  <div className="flex items-center -space-x-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E3D] text-[#F1D37E] shadow-xs ring-2 ring-white transition-transform duration-300 group-hover:-rotate-6">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A] text-white shadow-xs ring-2 ring-white transition-transform duration-300 group-hover:rotate-6">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0B1E3D]">
                      WhatsApp or Call
                    </p>
                    <p className="text-[11px] font-medium text-[#475569]">
                      Click to reveal number
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReveal('phone')}
                  aria-expanded={revealed.phone}
                  aria-label={revealed.phone ? 'Hide phone number' : 'Reveal phone number'}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F6FB] px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] transition-all duration-200 hover:border-[#0B1E3D]/35 hover:bg-white"
                >
                  {revealed.phone ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                      <span>Show</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4">
                {revealed.phone ? (
                  <div className="tab-panel-enter space-y-3 rounded-xl border border-[#16A34A]/20 bg-[#F0FDF4]/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={`tel:${PROFILE.phone}`}
                        className="text-lg font-bold tabular-nums tracking-wide text-[#0B1E3D] transition-colors hover:text-[#16A34A]"
                      >
                        +91 {PROFILE.phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', PROFILE.phone)}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          copiedField === 'phone'
                            ? 'border-[#0F6B75] bg-[#0F6B75] text-white'
                            : 'border-slate-200 bg-white text-[#0B1E3D] hover:border-[#0B1E3D]/35'
                        }`}
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="check-pop h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`tel:${PROFILE.phone}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1E3D] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163668]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#F4D98A]" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={quickWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#16A34A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleReveal('phone')}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-3 text-left transition-all duration-200 hover:border-[#16A34A]/60 hover:bg-[#F0FDF4]/60"
                  >
                    <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#64748B]">
                      +91 ••••• •••••
                    </span>
                    <span className="text-xs font-semibold text-[#16A34A]">
                      Tap to view
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Email Card (Hidden by Default) */}
          <div
            style={{ ['--delay' as string]: '140ms' }}
            className="stagger-card card-lift group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_32px_-18px_rgba(11,30,61,0.18)]"
          >
            <div className="h-[3px] w-full bg-gradient-to-r from-[#0F6B75] to-[#38BDF8]" aria-hidden="true" />
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F6B75] text-white shadow-xs transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0B1E3D]">Email</p>
                    <p className="text-[11px] font-medium text-[#475569]">
                      Click to reveal address
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReveal('email')}
                  aria-expanded={revealed.email}
                  aria-label={revealed.email ? 'Hide email address' : 'Reveal email address'}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F6FB] px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] transition-all duration-200 hover:border-[#0B1E3D]/35 hover:bg-white"
                >
                  {revealed.email ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#0F6B75]" aria-hidden="true" />
                      <span>Show</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4">
                {revealed.email ? (
                  <div className="tab-panel-enter space-y-3 rounded-xl border border-[#0F6B75]/20 bg-[#ECF6F7]/70 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="min-w-0 break-all text-sm font-bold text-[#0B1E3D] transition-colors hover:text-[#0F6B75] sm:text-[15px]"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', PROFILE.email)}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          copiedField === 'email'
                            ? 'border-[#0F6B75] bg-[#0F6B75] text-white'
                            : 'border-slate-200 bg-white text-[#0B1E3D] hover:border-[#0B1E3D]/35'
                        }`}
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="check-pop h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F6B75] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B5057]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleReveal('email')}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-3 text-left transition-all duration-200 hover:border-[#0F6B75]/60 hover:bg-[#ECF6F7]/60"
                  >
                    <span className="truncate font-mono text-sm font-semibold tracking-[0.08em] text-[#64748B]">
                      ••••••••••@gmail.com
                    </span>
                    <span className="shrink-0 pl-2 text-xs font-semibold text-[#0F6B75]">
                      Tap to view
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Animated Send an Inquiry Card -> WhatsApp */}
        <div className="stagger-card [animation-delay:180ms] lg:col-span-7">
          <div className="inquiry-animated-frame isolate">
            <div className="overflow-hidden rounded-[16px] bg-white">
              <div className="broadcast-hero-bg relative overflow-hidden px-6 py-6 text-white sm:px-8">
                <div
                  aria-hidden="true"
                  className="google-sweep-sheen pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="ambient-glow pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.25)_0%,transparent_70%)]"
                />
                <div className="relative z-10">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Send an Inquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#DCE4F0]">
                    Write your message below — it opens directly in WhatsApp
                    with a ready-to-send portfolio note.
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {submittedData ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="tab-panel-enter rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] p-6"
                  >
                    <div className="flex items-center gap-2.5 text-[#0B1E3D]">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#15803D] text-white shadow-[0_6px_14px_-4px_rgba(21,128,61,0.5)]">
                        <Check className="check-pop h-4 w-4" aria-hidden="true" />
                      </span>
                      <h4 className="font-display text-lg font-bold">
                        Ready to Send on WhatsApp
                      </h4>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      Your inquiry is prepared for{' '}
                      <span className="font-bold text-[#0B1E3D]">
                        {PROFILE.signatureName} (+91 {PROFILE.phone})
                      </span>
                      . If WhatsApp did not open automatically, click the button
                      below to send it right away.
                    </p>

                    <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 font-sans text-xs leading-relaxed text-[#334155]">
                      {previewMessage}
                    </pre>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(21,128,61,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open WhatsApp &amp; Send</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      </a>
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1E3D] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email Instead</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-[#475569] transition-colors hover:text-[#0B1E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D]"
                      >
                        Edit Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1E3D]"
                        >
                          Name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="inquiry-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-slate-200 bg-[#F4F6FB] px-4 py-3 text-sm text-[#0B1E3D] placeholder:text-slate-400 transition-all duration-250 focus:border-[#0F6B75] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6B75]/18"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-org"
                          className="mb-1.5 block text-xs font-semibold text-[#0B1E3D]"
                        >
                          Organization / Channel
                        </label>
                        <input
                          id="inquiry-org"
                          name="organization"
                          type="text"
                          required
                          value={form.organization}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              organization: e.target.value,
                            }))
                          }
                          placeholder="Newsroom, agency, or event"
                          className="w-full rounded-xl border border-slate-200 bg-[#F4F6FB] px-4 py-3 text-sm text-[#0B1E3D] placeholder:text-slate-400 transition-all duration-250 focus:border-[#0F6B75] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6B75]/18"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="mb-1.5 block text-xs font-semibold text-[#0B1E3D]"
                      >
                        Message
                      </label>
                      <textarea
                        id="inquiry-message"
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Briefly describe the anchoring, field reporting, or voice-over assignment..."
                        className="w-full resize-y rounded-xl border border-slate-200 bg-[#F4F6FB] px-4 py-3 text-sm leading-relaxed text-[#0B1E3D] placeholder:text-slate-400 transition-all duration-250 focus:border-[#0F6B75] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6B75]/18"
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-[#475569]">
                      Your message will automatically include:{' '}
                      <span className="italic text-[#0B1E3D]">
                        &ldquo;I am reaching out to you after viewing your portfolio
                        website.&rdquo;
                      </span>
                    </p>

                    {error && (
                      <p
                        role="alert"
                        className="text-sm font-semibold text-[#9B1C31]"
                      >
                        {error}
                      </p>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="btn-sheen inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(21,128,61,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-[0_14px_30px_-8px_rgba(21,128,61,0.65)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
