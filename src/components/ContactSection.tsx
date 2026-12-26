import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedValues({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setSubmittedValues(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setSocialNotice(`Copied ${PROFILE.email} to clipboard.`);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setSocialNotice(`Direct email: ${PROFILE.email}`);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[620px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 70% 60%, rgba(99, 102, 241, 0.35), rgba(37, 99, 235, 0.2) 50%, rgba(7, 7, 12, 0) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Recruiter note + social placeholder links */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8B92AB]">04. Contact</p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#F4F4F8] [text-wrap:balance]"
            >
              Let’s talk about AI Engineer internships.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#B0B5CA]">
              I’m looking to join a team where I can contribute to real AI-powered
              products, learn from experienced engineers, and keep growing.
            </p>

            {/* Social / Contact Icons */}
            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <p className="text-xs font-medium text-[#8B92AB]">Connect</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSocialNotice(
                      'LinkedIn placeholder — replace with your LinkedIn profile URL when ready.'
                    )
                  }
                  aria-label="LinkedIn profile placeholder"
                  className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/[0.1] bg-[#0F101A] px-4 text-sm font-medium text-[#D0D4E4] transition-colors hover:border-indigo-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Linkedin className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  LinkedIn
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSocialNotice(
                      'GitHub placeholder — replace with your GitHub profile URL when ready.'
                    )
                  }
                  aria-label="GitHub profile placeholder"
                  className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/[0.1] bg-[#0F101A] px-4 text-sm font-medium text-[#D0D4E4] transition-colors hover:border-indigo-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Github className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  GitHub
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/[0.1] bg-[#0F101A] px-4 text-sm font-medium text-[#D0D4E4] transition-colors hover:border-indigo-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {emailCopied ? (
                    <Check className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  )}
                  Email
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-[#A6ACC4]">
                <span className="truncate">{PROFILE.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy ${PROFILE.email}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#8B92AB] transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {emailCopied ? (
                    <Check className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {socialNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-lg border border-white/[0.08] bg-[#0F101A] px-3.5 py-2.5 text-xs leading-relaxed text-[#C4C9DB]"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right column: Simple validated contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0F101A] p-6 sm:p-8 md:p-10">
              {submittedValues ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-indigo-300"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F4F4F8]">
                        Message Ready
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#B0B5CA]">
                        Thank you, {submittedValues.name}. Your note has been captured
                        below—use your email client to send it directly to{' '}
                        {PROFILE.email}.
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3 border-y border-white/[0.08] py-5 text-sm">
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="w-20 shrink-0 text-[#8B92AB]">Name</dt>
                      <dd className="text-[#F4F4F8]">{submittedValues.name}</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="w-20 shrink-0 text-[#8B92AB]">Email</dt>
                      <dd className="text-[#F4F4F8]">{submittedValues.email}</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="w-20 shrink-0 text-[#8B92AB]">Message</dt>
                      <dd className="whitespace-pre-wrap text-[#D0D4E4]">
                        {submittedValues.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildMailtoUrl(PROFILE.email, submittedValues)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg gradient-surface gradient-surface-hover px-5 py-2.5 text-sm font-medium text-white transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#D0D4E4] transition-colors hover:bg-white/[0.05] hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#D0D4E4]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => handleChange('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={`mt-2 w-full rounded-lg border bg-[#07070C] px-4 py-3 text-sm text-[#F4F4F8] placeholder-[#6E758E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        errors.name
                          ? 'border-rose-400/70'
                          : 'border-white/[0.12] hover:border-white/[0.22]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#D0D4E4]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => handleChange('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={`mt-2 w-full rounded-lg border bg-[#07070C] px-4 py-3 text-sm text-[#F4F4F8] placeholder-[#6E758E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        errors.email
                          ? 'border-rose-400/70'
                          : 'border-white/[0.12] hover:border-white/[0.22]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#D0D4E4]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(event) => handleChange('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell me about the role, team, or project..."
                      className={`mt-2 w-full resize-y rounded-lg border bg-[#07070C] px-4 py-3 text-sm leading-relaxed text-[#F4F4F8] placeholder-[#6E758E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        errors.message
                          ? 'border-rose-400/70'
                          : 'border-white/[0.12] hover:border-white/[0.22]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg gradient-surface gradient-surface-hover px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F101A]"
                  >
                    Send Message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
