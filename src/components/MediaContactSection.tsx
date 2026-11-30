import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  MEDIA_FEATURES,
  SPEAKING_TOPICS,
} from '../data/portfolioData';

export type InquiryIntent = 'partnership' | 'advisory' | 'media' | 'general';

interface MediaContactSectionProps {
  externalIntent?: InquiryIntent;
  externalSubject?: string;
}

const INTENT_OPTIONS: {
  id: InquiryIntent;
  label: string;
  contextLabel: string;
  contextPlaceholder: string;
  guidance: string;
}[] = [
  {
    id: 'partnership',
    label: 'Venture Partnership',
    contextLabel: 'Organization or Venture Name',
    contextPlaceholder: 'e.g., Fund, Operating Partner, or Enterprise Group',
    guidance:
      'Routed for strategic co-investments, Orakzai Group vertical collaborations, OKBOND RWA partnerships, or Shamim Forever distribution.',
  },
  {
    id: 'advisory',
    label: 'Technical & Advisory',
    contextLabel: 'Architecture or Product Scope',
    contextPlaceholder: 'e.g., Smart-Contract Review, Next.js/TS Platform, AI Workflow',
    guidance:
      'Routed for OkzByte Technology engagements, Web3/DeFi protocol architecture reviews, and enterprise workflow automation.',
  },
  {
    id: 'media',
    label: 'Media & Speaking',
    contextLabel: 'Publication, Summit, or Podcast',
    contextPlaceholder: 'e.g., Conference Name, Journal, or Interview Series',
    guidance:
      'Routed for keynote invitations, founder interviews, academic commentary, and technical panel discussions.',
  },
  {
    id: 'general',
    label: 'General Inquiry',
    contextLabel: 'Topic or Affiliation',
    contextPlaceholder: 'e.g., Alumni, Community Initiative, or General Correspondence',
    guidance:
      'Routed for Orakzai.org community inquiries, academic correspondence, or direct introductions.',
  },
];

export function MediaContactSection({
  externalIntent,
  externalSubject,
}: MediaContactSectionProps) {
  const [intent, setIntent] = useState<InquiryIntent>('partnership');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contextField, setContextField] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    intentLabel: string;
    name: string;
    email: string;
    contextField: string;
    message: string;
    referenceId: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (externalIntent) {
      setIntent(externalIntent);
    }
  }, [externalIntent]);

  useEffect(() => {
    if (externalSubject) {
      setContextField(externalSubject);
      setSubmittedRecord(null);
    }
  }, [externalSubject]);

  const activeIntentConfig =
    INTENT_OPTIONS.find((opt) => opt.id === intent) ?? INTENT_OPTIONS[0];

  const handleSelectSpeakingTopic = (topicTitle: string) => {
    setIntent('media');
    setContextField(`Speaking Topic: ${topicTitle}`);
    setSubmittedRecord(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and inquiry details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const refCode = `FO-${intent.slice(0, 3).toUpperCase()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    setSubmittedRecord({
      intentLabel: activeIntentConfig.label,
      name: trimmedName,
      email: trimmedEmail,
      contextField: contextField.trim() || 'Not specified',
      message: trimmedMessage,
      referenceId: refCode,
    });
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    const summaryText = [
      `Reference: ${submittedRecord.referenceId}`,
      `Route: ${submittedRecord.intentLabel}`,
      `From: ${submittedRecord.name} (${submittedRecord.email})`,
      `Scope/Affiliation: ${submittedRecord.contextField}`,
      `Details: ${submittedRecord.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setContextField('');
    setMessage('');
    setErrorMsg('');
  };

  return (
    <section id="media" className="border-b border-blue-100 bg-[#f6f9ff]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Part A: Featured Interviews & Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
            06. Press, Media & Speaking
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
            Featured Profiles, Interviews & Advisory Topics
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MEDIA_FEATURES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-lg border border-blue-100 bg-white p-6 shadow-xs transition-colors hover:border-blue-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-blue-800">{item.source}</span>
                  <span className="font-mono tabular-nums">{item.year}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{item.type}</p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-[#0b1528]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.excerpt}
                </p>
              </div>
              <div className="mt-5 border-t border-blue-50 pt-4">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline hover:underline-offset-4"
                >
                  View Reference
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part B: Speaking & Advisory Topics */}
        <div className="mt-14 border-t border-blue-100 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0b1528]">
                Speaking & Technical Advisory Topics
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Select any topic below to pre-route a speaking or advisory inquiry.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 border-t border-l border-blue-100 bg-white md:grid-cols-2">
            {SPEAKING_TOPICS.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col justify-between border-r border-b border-blue-100 p-6 transition-colors hover:bg-blue-50/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-blue-600">
                      {topic.index}
                    </span>
                    <span>{topic.audience}</span>
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-semibold text-[#0b1528]">
                    {topic.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {topic.summary}
                  </p>
                </div>
                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectSpeakingTopic(topic.title)}
                    className="text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900 hover:underline hover:underline-offset-4 cursor-pointer"
                  >
                    Invite on This Topic
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part C: Routed Inquiry Form */}
        <div
          id="contact"
          className="mt-16 rounded-lg border border-blue-200 bg-white p-6 shadow-xs sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                07. Direct Routing
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0b1528] sm:text-3xl [text-wrap:balance]">
                Initiate a Routed Inquiry
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Select the intent that best reflects your correspondence so technical specifications,
                venture proposals, or speaking invitations reach the appropriate desk directly.
              </p>

              <div className="mt-6 border-t border-blue-100 pt-5 text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-[#0b1528]">Active Route Context</p>
                <p className="mt-1.5">{activeIntentConfig.guidance}</p>
              </div>

              <div className="mt-6 border-t border-blue-100 pt-5 text-xs text-slate-500 space-y-1.5">
                <p>
                  <span className="font-semibold text-[#0b1528]">Base:</span> Karachi, Sindh ·
                  Origin: Orakzai, Khyber Pakhtunkhwa
                </p>
                <p>
                  <span className="font-semibold text-[#0b1528]">Entities:</span> Orakzai Group ·
                  OKBOND · OkzByte · Shamim Forever · Orakzai.org
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRecord ? (
                <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 border-b border-blue-100 pb-4">
                    <div>
                      <p className="font-mono text-xs text-blue-700 tabular-nums">
                        Reference {submittedRecord.referenceId}
                      </p>
                      <h4 className="mt-1 font-display text-xl font-semibold text-[#0b1528]">
                        Inquiry Summary Prepared
                      </h4>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-700 text-white">
                      <Check className="h-4 w-4" />
                    </span>
                  </div>

                  <dl className="mt-5 space-y-3 text-xs">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                      <dt className="w-32 shrink-0 font-semibold text-slate-700">Intent Route</dt>
                      <dd className="text-[#0b1528]">{submittedRecord.intentLabel}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                      <dt className="w-32 shrink-0 font-semibold text-slate-700">Sender</dt>
                      <dd className="text-[#0b1528]">
                        {submittedRecord.name} ({submittedRecord.email})
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                      <dt className="w-32 shrink-0 font-semibold text-slate-700">Scope / Org</dt>
                      <dd className="text-[#0b1528]">{submittedRecord.contextField}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                      <dt className="w-32 shrink-0 font-semibold text-slate-700">Message</dt>
                      <dd className="text-slate-700 leading-relaxed">{submittedRecord.message}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-blue-100 pt-5">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied Summary
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Summary to Clipboard
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-md border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-[#0b1528] hover:border-blue-700 cursor-pointer"
                    >
                      Draft Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Intent Segmented Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-[#0b1528]">
                      Inquiry Intent
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Select inquiry intent"
                      className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {INTENT_OPTIONS.map((option) => {
                        const isSelected = intent === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setIntent(option.id)}
                            className={`rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-blue-700 bg-blue-700 text-white'
                                : 'border-blue-100 bg-blue-50/35 text-slate-700 hover:border-blue-400 hover:bg-white'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0b1528]"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0b1528]"
                      >
                        Email Address <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-context"
                      className="block text-xs font-semibold text-[#0b1528]"
                    >
                      {activeIntentConfig.contextLabel}
                    </label>
                    <input
                      id="contact-context"
                      type="text"
                      value={contextField}
                      onChange={(e) => setContextField(e.target.value)}
                      placeholder={activeIntentConfig.contextPlaceholder}
                      className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0b1528]"
                    >
                      Inquiry Details <span className="text-red-700">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Provide concise context, timeline, or reference links..."
                      className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Single-source-of-truth routing · Direct correspondence review
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-md bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Submit Routed Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
