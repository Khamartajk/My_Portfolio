
"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Code2, Send } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/khamartajk",
    symbol: "GH",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/khmartaj-k-93a3ba23b",
    symbol: "in",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@TechwithQamartaj78/",
    symbol: "▶",
  },
];

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const currentYear = new Date().getFullYear();

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you! Your message has been submitted successfully.",
      });

      setFormData(initialFormData);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-border bg-surface-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-[#00C6A7] focus:ring-2 focus:ring-[#00C6A7]/20 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden bg-background px-4 py-20 text-foreground transition-colors duration-200 sm:px-6 sm:py-24 lg:px-8"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#00C6A7]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C6A7]">
              Get In Touch
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Have an Idea?
              <br />
              <span className="text-[#00C6A7]">
                Let's Connect.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Interested in software development, technology education,
              AI-powered applications, or collaboration? I'd be happy
              to connect and explore opportunities.
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: Contact Information */}
            <div className="flex flex-col justify-center lg:py-8">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Let's start a conversation.
              </h3>

              <p className="mt-4 max-w-lg leading-8 text-muted-foreground">
                Whether you're looking for a technology trainer,
                software development partner, AI solutions, or simply
                want to discuss an exciting idea, feel free to reach out.
              </p>

              {/* Email */}
              <div className="mt-8">
                <p className="mb-3 text-sm font-medium text-muted-foreground">
                  Email me directly
                </p>

                <a
                  href="mailto:khamartaj.kalegar@aiepoch.ai"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-[#00C6A7] transition hover:text-foreground sm:text-base"
                >
                  <Mail size={20} />
                  khamartaj.kalegar@aiepoch.ai
                  <ArrowUpRight size={16} />
                </a>
              </div>

              {/* Social Profiles */}
              <div className="mt-10">
                <p className="mb-4 text-sm font-medium text-muted-foreground">
                  Connect with me
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition hover:border-[#00C6A7]/50 hover:text-[#00C6A7]"
                    >
                      <span className="flex h-5 w-5 items-center justify-center text-xs font-bold">
                        {social.symbol}
                      </span>

                      {social.label}

                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8">
              <div className="mb-7">
                <h3 className="text-xl font-bold sm:text-2xl">
                  Send Me a Message
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Fill out the form below and I'll get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Full Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={120}
                    required
                    disabled={isSubmitting}
                    className={inputClasses}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    disabled={isSubmitting}
                    className={inputClasses}
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    maxLength={150}
                    disabled={isSubmitting}
                    className={inputClasses}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Your Message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, training requirement, or idea..."
                    rows={5}
                    maxLength={5000}
                    required
                    disabled={isSubmitting}
                    className={`${inputClasses} resize-y`}
                  />

                  <p className="mt-2 text-right text-xs text-muted-foreground">
                    {formData.message.length}/5000 characters
                  </p>
                </div>

                {/* Submission Feedback */}
                {status.message && (
                  <div
                    role={status.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                    className={`rounded-xl border p-4 text-sm ${
                      status.type === "success"
                        ? "border-green-500/20 bg-green-500/10 text-green-700 dark:text-green-400"
                        : "border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#00C6A7] px-6 py-3 font-semibold text-slate-950 transition hover:bg-[#00b99c] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface px-4 py-7 text-foreground transition-colors duration-200 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a
            href="#home"
            className="flex items-center gap-2 font-bold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00C6A7]/10 text-[#00C6A7]">
              <Code2 size={18} />
            </span>

            TechWith<span className="text-[#00C6A7]">Qamartaj</span>
          </a>

          <p className="text-center text-sm text-muted-foreground">
            Learn. Build. Innovate. © {currentYear} TechWithQamartaj.
          </p>

          <a
            href="#home"
            className="text-sm text-muted-foreground transition hover:text-[#00C6A7]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
