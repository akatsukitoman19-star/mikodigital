import { useState, useEffect } from 'react';
import { Phone, MessageCircle, Mail, Send, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

const PROJECT_TYPE_OPTIONS = [
  'Business Websites',
  'E-commerce Websites',
  'Landing Pages',
  'UI/UX Design',
  'Portfolio Websites',
  'Website Redesign',
  'Beauty & Salon Website',
  'Interior Design Website',
  'Fitness & Gym Website',
  'Bridal Makeup Website',
];

interface ContactProps {
  preselectedProjectType?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export default function Contact({ preselectedProjectType }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Business Websites');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedProjectType) return;
    const matchedOption = PROJECT_TYPE_OPTIONS.find((option) =>
      option.toLowerCase().includes(preselectedProjectType.toLowerCase())
    );
    if (matchedOption) {
      setProjectType(matchedOption);
    }
  }, [preselectedProjectType]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please add a short message about your project.';
    } else if (trimmedMessage.length < 5) {
      nextErrors.message = 'Please include a few more details in your message.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedWhatsappUrl(null);
      return;
    }

    const formattedText = [
      `Hello ${AGENCY_INFO.name}, I would like to discuss a project.`,
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    const whatsappUrl = `${AGENCY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(formattedText)}`;
    setSubmittedWhatsappUrl(whatsappUrl);

    // Trigger external WhatsApp link cleanly without using window.open or window.alert
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section id="contact" className="border-t border-[#EAE1D9] bg-[#FFFEFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Details & Quick Action Buttons */}
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-medium text-[#B5735F]">Contact</p>
            <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
              Have a Project in Mind?
            </h2>
            <p className="mt-3 text-base text-[#6E6661]">
              Let&apos;s build something great together.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#EAE1D9] bg-[#F4EEE8]/60 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
                  Phone / WhatsApp
                </p>
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="mt-1 inline-block text-lg font-semibold text-[#35312F] transition-colors hover:text-[#B5735F] tabular-nums"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </div>

              <div className="h-px bg-[#EAE1D9]" aria-hidden="true" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
                  Email
                </p>
                <a
                  href={AGENCY_INFO.emailHref}
                  className="mt-1 inline-block break-all text-base font-semibold text-[#35312F] transition-colors hover:text-[#B5735F]"
                >
                  {AGENCY_INFO.email}
                </a>
              </div>
            </div>

            {/* Direct Contact Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={AGENCY_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#35312F]/20 bg-[#FFFEFC] px-4 py-2.5 text-sm font-semibold text-[#35312F] transition-colors hover:border-[#C98773] hover:bg-[#F6DDD3]/55 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-[#B5735F]" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={AGENCY_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C98773] px-4 py-2.5 text-sm font-semibold text-[#231F1D] transition-colors hover:bg-[#B5735F] hover:text-[#FFFEFC] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={AGENCY_INFO.emailHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#35312F]/20 bg-[#FFFEFC] px-4 py-2.5 text-sm font-semibold text-[#35312F] transition-colors hover:border-[#C98773] hover:bg-[#F6DDD3]/55 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#B5735F]" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Minimal Enquiry Form */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#EAE1D9] bg-[#FFFEFC] p-6 shadow-[0_14px_34px_-24px_rgba(53,49,47,0.2)] sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-[#35312F]">
                Send a Quick Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#6E6661]">
                Fill in your project details below to open a pre-filled WhatsApp message directly with our team.
              </p>

              {hasErrors && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C98773] bg-[#F6DDD3]/55 px-4 py-3 text-sm text-[#35312F]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9B4D3A]" aria-hidden="true" />
                  <span>Please complete all required fields before sending via WhatsApp.</span>
                </div>
              )}

              {submittedWhatsappUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#EBC1B2] bg-[#F6DDD3]/45 p-4 text-sm text-[#35312F]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35312F]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-semibold">
                        Your WhatsApp enquiry is ready.
                      </p>
                      <p className="mt-1 text-xs text-[#6E6661]">
                        If WhatsApp did not open automatically, use the button below to continue.
                      </p>
                      <a
                        href={submittedWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#35312F] px-3.5 py-1.5 text-xs font-semibold text-[#FFFEFC] transition-colors hover:bg-[#4A4441]"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#35312F]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-[#35312F] placeholder:text-[#89817C] transition-colors ${
                      errors.name
                        ? 'border-[#B55440]'
                        : 'border-[#EAE1D9] focus:border-[#C98773]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#9B4D3A]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#35312F]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-[#35312F] placeholder:text-[#89817C] transition-colors ${
                      errors.email
                        ? 'border-[#B55440]'
                        : 'border-[#EAE1D9] focus:border-[#C98773]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#9B4D3A]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-project-type" className="block text-sm font-medium text-[#35312F]">
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(event) => {
                    setProjectType(event.target.value);
                    if (errors.projectType) setErrors((prev) => ({ ...prev, projectType: undefined }));
                  }}
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={errors.projectType ? 'contact-type-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#EAE1D9] bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-[#35312F] transition-colors focus:border-[#C98773]"
                >
                  {PROJECT_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p id="contact-type-error" className="mt-1.5 text-xs font-medium text-[#9B4D3A]">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#35312F]">
                  Short Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell us briefly about your business and what kind of website you need."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-[#FFFEFC] px-3.5 py-2.5 text-sm text-[#35312F] placeholder:text-[#89817C] transition-colors ${
                    errors.message
                      ? 'border-[#B55440]'
                      : 'border-[#EAE1D9] focus:border-[#C98773]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#9B4D3A]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#6E6661]">
                  Opens directly in WhatsApp with your message pre-filled.
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C98773] px-6 py-2.5 text-sm font-semibold text-[#231F1D] transition-colors duration-200 hover:bg-[#B5735F] hover:text-[#FFFEFC] whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
