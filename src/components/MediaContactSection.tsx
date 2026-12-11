import { ArrowUpRight, Check, Copy, Mail, MapPin, Mic2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  MEDIA_FEATURES,
  SOCIAL_LINKS,
  SPEAKING_TOPICS,
} from '../data/portfolioData';
import {
  GitHubIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
} from './SocialIcons';

export type InquiryIntent = 'partnership' | 'advisory' | 'media' | 'general';

interface MediaContactSectionProps {
  externalIntent?: InquiryIntent;
  externalSubject?: string;
}

const PROFILE_ICON_MAP: Record<string, typeof LinkedInIcon> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  ResearchGate: ResearchGateIcon,
  ORCID: OrcidIcon,
};

const PROFILE_BRAND_CLASSES: Record<string, string> = {
  LinkedIn:
    'border-[#0A66C2]/30 bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
  GitHub:
    'border-[#181717]/25 bg-[#181717]/8 text-[#181717] hover:bg-[#181717] hover:text-white hover:border-[#181717]',
  ResearchGate:
    'border-[#00CCBB]/40 bg-[#00CCBB]/12 text-[#008F83] hover:bg-[#00CCBB] hover:text-white hover:border-[#00CCBB]',
  ORCID:
    'border-[#A6CE39]/45 bg-[#A6CE39]/15 text-[#5D7E0A] hover:bg-[#A6CE39] hover:text-white hover:border-[#A6CE39]',
};

const INTENT_OPTIONS: {
  id: InquiryIntent;
  label: string;
  contextLabel: string;
  contextPlaceholder: string;
}[] = [
  {
    id: 'partnership',
    label: 'Partnerships',
    contextLabel: 'Organization or Company',
    contextPlaceholder: 'Your company or organization name',
  },
  {
    id: 'advisory',
    label: 'Technical Advisory',
    contextLabel: 'Project or Technical Topic',
    contextPlaceholder: 'e.g., Smart contracts, web platform, or automation',
  },
  {
    id: 'media',
    label: 'Speaking & Media',
    contextLabel: 'Event, Podcast, or Publication',
    contextPlaceholder: 'Conference, interview, or podcast name',
  },
  {
    id: 'general',
    label: 'General Message',
    contextLabel: 'Subject',
    contextPlaceholder: 'What would you like to discuss?',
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
  const [portraitError, setPortraitError] = useState(false);
  const [failedMediaImgs, setFailedMediaImgs] = useState<Record<string, boolean>>({});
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
    setContextField(`Speaking Request: ${topicTitle}`);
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
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const refCode = `MSG-${String(Math.floor(1000 + Math.random() * 9000))}`;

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
      `Topic: ${submittedRecord.intentLabel}`,
      `From: ${submittedRecord.name} (${submittedRecord.email})`,
      `Subject/Org: ${submittedRecord.contextField}`,
      `Message: ${submittedRecord.message}`,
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
        {/* Part A: Featured Profiles & Interviews with Visual Image Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 border-b border-blue-100 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
              05. Press, Media & Speaking
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              Featured Profiles, Interviews & Advisory Topics
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Published interviews, accelerator spotlights, and topics available for panels and technical advisories.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {MEDIA_FEATURES.map((item, idx) => {
            const imgFailed = failedMediaImgs[item.id];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-xl border border-blue-100 bg-white shadow-xs transition-all duration-200 hover:border-blue-400 hover:shadow-md hover:shadow-blue-950/5"
              >
                {/* 4:3 Editorial Image Frame */}
                <div
                  data-cursor="media"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#0b1528] to-blue-700"
                >
                  {!imgFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.source}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedMediaImgs((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                      <span className="font-mono text-xs text-blue-200">{item.year}</span>
                      <span className="mt-1 font-display text-lg font-bold">{item.source}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1528]/65 via-[#0b1528]/20 to-transparent"
                  />
                  <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-white/95">
                    <span className="font-medium">{item.source}</span>
                    <span className="font-mono tabular-nums">{item.year}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-blue-600">{item.type}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#0b1528] transition-colors group-hover:text-blue-700">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline hover:underline-offset-4"
                    >
                      View Feature
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Part B: Elevated Speaking & Technical Advisory Section */}
        <div className="mt-16 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-[#0b1528] via-[#10244a] to-[#173673] p-8 text-white shadow-sm sm:p-10">
          <div className="flex flex-col gap-4 border-b border-white/15 pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <Mic2 className="h-4 w-4" aria-hidden="true" />
                <span>Keynotes, Panels & Executive Advisory</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Speaking & Technical Advisory
              </h3>
            </div>
            <p className="max-w-md text-sm text-blue-100/85">
              Select any topic below to pre-fill the message form with your invitation or advisory inquiry.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SPEAKING_TOPICS.map((topic, idx) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 transition-colors duration-150 hover:border-blue-400/60 hover:bg-white/[0.10]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-semibold text-blue-300 tabular-nums">
                      Topic {topic.index}
                    </span>
                    <span className="text-blue-200/80">{topic.audience}</span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-white">
                    {topic.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90">
                    {topic.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleSelectSpeakingTopic(topic.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 transition-colors hover:text-white hover:underline hover:underline-offset-4 cursor-pointer"
                  >
                    Invite on This Topic
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part C: Split Contact Card (Portrait Left + Simple Message Form Right) */}
        <div
          id="contact"
          className="mt-16 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm shadow-blue-950/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Faisal's Portrait + Contact Info */}
            <div className="flex flex-col justify-between bg-[#f4f7ff] p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-blue-100">
              <div>
                <div className="overflow-hidden rounded-xl border border-blue-200 bg-[#0e93ab] shadow-sm">
                  {!portraitError ? (
                    <img
                      src="/assets/aistudio/image_6947f7b1.png"
                      alt="Faisal Orakzai"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="aspect-[4/3] w-full object-cover object-top"
                      style={{
                        filter: 'contrast(1.05) saturate(1.04)',
                      }}
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-blue-800 text-white">
                      <span className="font-display text-3xl font-bold">FO</span>
                    </div>
                  )}
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0b1528]">
                  Faisal Orakzai
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-700">
                  Entrepreneur, Systems Architect & Researcher
                </p>

                <div className="mt-5 space-y-3 border-t border-blue-200/70 pt-5 text-sm text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>Karachi, Pakistan (Originally from Orakzai, KP)</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>Message me directly using the form</span>
                  </div>
                </div>
              </div>

              {/* Verified Profile Icon Buttons */}
              <div className="mt-8 border-t border-blue-200/70 pt-5">
                <p className="text-xs font-medium text-slate-500">Connect Online</p>
                <div className="mt-3 flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((link) => {
                    const IconComponent = PROFILE_ICON_MAP[link.name];
                    const brandClass = PROFILE_BRAND_CLASSES[link.name] ?? '';
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        title={link.name}
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-all duration-150 hover:-translate-y-0.5 ${brandClass}`}
                      >
                        {IconComponent && <IconComponent className="h-4 w-4" />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side: Clear, Simple Message Form */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                06. Contact
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0b1528] sm:text-3xl">
                Get in Touch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Message me through this form for partnerships, technical consulting, speaking invitations, or general questions.
              </p>

              <div className="mt-7">
                {submittedRecord ? (
                  <div className="rounded-xl border border-blue-200 bg-[#f4f7ff] p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 border-b border-blue-200/70 pb-4">
                      <div>
                        <p className="font-mono text-xs text-blue-700 tabular-nums">
                          {submittedRecord.referenceId}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-bold text-[#0b1528]">
                          Message Ready to Send
                        </h4>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Check className="h-4 w-4" />
                      </span>
                    </div>

                    <dl className="mt-5 space-y-3 text-sm">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-slate-700">Topic</dt>
                        <dd className="text-[#0b1528]">{submittedRecord.intentLabel}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-slate-700">From</dt>
                        <dd className="text-[#0b1528]">
                          {submittedRecord.name} ({submittedRecord.email})
                        </dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-slate-700">Subject</dt>
                        <dd className="text-[#0b1528]">{submittedRecord.contextField}</dd>
                      </div>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
                        <dt className="w-28 shrink-0 font-semibold text-slate-700">Message</dt>
                        <dd className="text-slate-700 leading-relaxed">{submittedRecord.message}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-blue-200/70 pt-5">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied Message
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-md border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-[#0b1528] hover:border-blue-600 cursor-pointer"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <span className="block text-xs font-semibold text-[#0b1528]">
                        What is this about?
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Select message topic"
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
                              className={`rounded-md border px-3 py-2 text-center text-xs font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-blue-600 bg-blue-600 text-white'
                                  : 'border-blue-100 bg-blue-50/40 text-slate-700 hover:border-blue-400 hover:bg-white'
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
                          Your Name <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#0b1528]"
                        >
                          Your Email <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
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
                        className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#0b1528]"
                      >
                        Message <span className="text-red-700">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message here..."
                        className="mt-1.5 w-full rounded-md border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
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

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-150 hover:bg-blue-700 sm:w-auto cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
