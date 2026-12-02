import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  Clock,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { FloatingPart } from './FloatingComponents';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'delivered' | 'fallback' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      window.location.href = field === 'email' ? `mailto:${value}` : `tel:${value}`;
    }
  };

  const formattedText = `Hi Mayur,\n\nName: ${name.trim()}\nEmail: ${email.trim()}${
    subject.trim() ? `\nSubject: ${subject.trim()}` : ''
  }\n\n${message.trim()}`;

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(formattedText)}`;

  const whatsappHref = `https://wa.me/${PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
    formattedText
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatus('sending');

    const accessKey = PROFILE.contact.web3formsAccessKey.trim();

    try {
      if (accessKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || `Portfolio Message from ${name.trim()}`,
            message: message.trim(),
            from_name: `${name.trim()} via Portfolio`,
          }),
        });

        const data = (await response.json()) as { success?: boolean; message?: string };
        if (response.ok && data.success) {
          setStatus('delivered');
        } else {
          setStatus('error');
          setErrorMsg(
            data.message || 'Could not deliver automatically. Please use Email App or WhatsApp DM.'
          );
        }
        return;
      }

      // Direct delivery to Mayur's Gmail via FormSubmit AJAX endpoint
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.contact.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            _subject: subject.trim() || `Portfolio Message from ${name.trim()}`,
            message: message.trim(),
          }),
        }
      );

      const data = (await response.json()) as { success?: boolean | string; message?: string };
      if (response.ok && (data.success === true || data.success === 'true')) {
        setStatus('delivered');
      } else {
        setStatus('error');
        setErrorMsg(
          data.message ||
            'Activation needed or delivery blocked. Use Email App or WhatsApp DM below.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error while sending. Please use Email App or WhatsApp DM below.');
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrorMsg('');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="relative z-[6] -mt-8 rounded-t-[2.5rem] border-t border-[#0E1A24]/10 bg-white pt-20 pb-20 shadow-[0_-18px_45px_rgba(14,26,36,0.08)] sm:-mt-12 sm:pt-24 sm:pb-24"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <FloatingPart
          kind="inductor"
          label="TX_COIL"
          color="#0E1A24"
          duration={6.1}
          className="absolute top-12 -left-24 hidden 2xl:block"
        />
        <FloatingPart
          kind="transistor"
          label="IO_GATE"
          color="#00B4F0"
          duration={6.6}
          delay={0.4}
          className="absolute -top-6 -right-24 hidden 2xl:block"
        />

        <div className="mb-10 flex items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-2"
          >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#00B4F0]">
              // CONTACT DETAILS &amp; DIRECT DM
            </span>
            <h2 className="font-display text-3xl font-bold text-[#05080B] sm:text-4xl">
              {PROFILE.contact.headline}
            </h2>
            <p className="text-sm text-[#0E1A24]/75">
              Send a message directly to my inbox, ping me on WhatsApp DM, or connect via LinkedIn &amp; GitHub.
            </p>
          </motion.div>

          <FloatingPart
            kind="capacitor"
            label="SYNC_LINK"
            color="#00B4F0"
            duration={6.0}
            className="hidden sm:block"
          />
        </div>

        <div className="pcb-card grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
          {/* Left: Complete Contact Details */}
          <div className="space-y-3.5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#00B4F0]" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold text-[#0E1A24]/60">EMAIL</p>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="block truncate font-mono text-xs font-semibold text-[#05080B] hover:text-[#00B4F0] sm:text-sm"
                  >
                    {PROFILE.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.contact.email)}
                aria-label="Copy email"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#0E1A24]/15 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0E1A24] hover:border-[#00B4F0] hover:text-[#00B4F0]"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#00B4F0]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#00B4F0]" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold text-[#0E1A24]/60">PHONE / WHATSAPP</p>
                  <a
                    href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`}
                    className="block truncate font-mono text-xs font-semibold text-[#05080B] hover:text-[#00B4F0] sm:text-sm"
                  >
                    {PROFILE.contact.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.contact.phone)}
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#0E1A24]/15 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#0E1A24] hover:border-[#00B4F0] hover:text-[#00B4F0]"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#00B4F0]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center gap-3 rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#00B4F0]" />
                <div>
                  <p className="font-mono text-[10px] font-semibold text-[#0E1A24]/60">LOCATION</p>
                  <p className="text-xs font-semibold text-[#05080B] sm:text-sm">
                    {PROFILE.contact.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-4">
                <Clock className="h-5 w-5 shrink-0 text-[#00B4F0]" />
                <div>
                  <p className="font-mono text-[10px] font-semibold text-[#0E1A24]/60">
                    AVAILABILITY
                  </p>
                  <p className="text-xs font-semibold text-[#05080B]">
                    {PROFILE.contact.availability}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-3.5 transition hover:border-[#00B4F0] hover:bg-white"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-[#00B4F0]" />
                  <span className="font-mono text-xs font-bold text-[#05080B]">LinkedIn</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#0E1A24]/50" />
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-3.5 transition hover:border-[#00B4F0] hover:bg-white"
              >
                <div className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#05080B]" />
                  <span className="font-mono text-xs font-bold text-[#05080B]">GitHub</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#0E1A24]/50" />
              </a>
            </div>
          </div>

          {/* Right: Direct Inbox & DM Form */}
          <div className="lg:col-span-7">
            {status === 'delivered' ? (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00B4F0]/50 bg-[#F4FAFF] p-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#00B4F0]/15 px-3 py-1 font-mono text-xs font-bold text-[#0E1A24]">
                    <Check className="h-4 w-4 text-[#00B4F0]" />
                    <span>DELIVERED TO INBOX</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#05080B]">
                    Message Sent Directly!
                  </h3>
                  <p className="text-sm text-[#0E1A24]/80">
                    Your message has been delivered directly to Mayur&apos;s inbox. You can also
                    ping directly on WhatsApp DM if urgent.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00B4F0] px-5 py-2.5 font-display text-xs font-bold text-[#05080B] hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Also Send via WhatsApp DM</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-[#0E1A24]/20 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#0E1A24] hover:border-[#00B4F0]"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : status === 'fallback' ? (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00B4F0]/45 bg-[#F4FAFF] p-6">
                <div className="space-y-3">
                  <p className="font-mono text-xs font-bold text-[#00B4F0]">DIRECT DM READY</p>
                  <h3 className="font-display text-xl font-bold text-[#05080B]">
                    Choose Direct Delivery Channel
                  </h3>
                  <p className="text-sm text-[#0E1A24]/80">
                    Send your prepared message straight to Mayur via <strong>WhatsApp DM</strong> or{' '}
                    <strong>Email</strong>. (To enable instant one-click inbox delivery with no
                    app popup, paste a free Web3Forms key into{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                      web3formsAccessKey
                    </code>{' '}
                    in <code className="rounded bg-white px-1.5 py-0.5 text-xs">portfolioData.ts</code>.)
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00B4F0] px-5 py-2.5 font-display text-xs font-bold text-[#05080B] hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send to WhatsApp DM</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#05080B] px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-[#0E1A24]"
                  >
                    <Mail className="h-4 w-4 text-[#00B4F0]" />
                    <span>Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-[#0E1A24]/20 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#0E1A24] hover:border-[#00B4F0]"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === 'error' && (
                  <div className="space-y-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                    <div>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-[#05080B] underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App instead</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-[#0E1A24]/15 bg-[#F4FAFF] px-4 py-3 text-sm text-[#05080B] placeholder-[#0E1A24]/45 focus:border-[#00B4F0] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    className="w-full rounded-xl border border-[#0E1A24]/15 bg-[#F4FAFF] px-4 py-3 text-sm text-[#05080B] placeholder-[#0E1A24]/45 focus:border-[#00B4F0] focus:bg-white focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject (e.g., Embedded Role / IoT Project / Collaboration)"
                  aria-label="Subject"
                  className="w-full rounded-xl border border-[#0E1A24]/15 bg-[#F4FAFF] px-4 py-3 text-sm text-[#05080B] placeholder-[#0E1A24]/45 focus:border-[#00B4F0] focus:bg-white focus:outline-none"
                />
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message..."
                  aria-label="Your message"
                  className="w-full resize-none rounded-xl border border-[#0E1A24]/15 bg-[#F4FAFF] px-4 py-3 text-sm text-[#05080B] placeholder-[#0E1A24]/45 focus:border-[#00B4F0] focus:bg-white focus:outline-none"
                />

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#05080B] px-6 py-3 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#00B4F0] hover:text-[#05080B] disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Delivering...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Directly</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0E1A24]/20 bg-[#F4FAFF] px-5 py-3 font-display text-sm font-bold text-[#05080B] transition hover:border-[#00B4F0] hover:bg-[#00B4F0]/15"
                  >
                    <MessageCircle className="h-4 w-4 text-[#00B4F0]" />
                    <span>WhatsApp DM</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
