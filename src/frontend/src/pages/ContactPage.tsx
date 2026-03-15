import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
    }, 900);
  }

  return (
    <div className="pt-20">
      <section className="py-16 px-6 text-center bg-secondary">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Get In Touch
        </p>
        <h1 className="font-display text-5xl font-medium">Contact Us</h1>
      </section>

      <section className="py-24 px-6 max-w-2xl mx-auto">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
            data-ocid="contact.success_state"
          >
            <div className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center mx-auto mb-8">
              <svg
                aria-hidden="true"
                className="w-7 h-7 text-background"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="font-display text-3xl font-medium mb-4">
              Message Sent
            </h2>
            <p className="font-body text-sm text-muted-foreground">
              Thank you for reaching out. We&apos;ll get back to you within 24
              hours.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-body text-xs tracking-widest uppercase block mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  required
                  data-ocid="contact.name_input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-body text-xs tracking-widest uppercase block mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  required
                  type="email"
                  data-ocid="contact.email_input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="contact-subject"
                className="font-body text-xs tracking-widest uppercase block mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                data-ocid="contact.subject_input"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors"
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="font-body text-xs tracking-widest uppercase block mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                data-ocid="contact.textarea"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={6}
                className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors resize-none"
                placeholder="Tell us more…"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              data-ocid="contact.submit_button"
              className="w-full rounded-none py-6 font-body text-xs tracking-[0.2em] uppercase bg-foreground text-background hover:bg-foreground/90"
            >
              {submitting ? "Sending…" : "Send Message"}
            </Button>
          </motion.form>
        )}
      </section>
    </div>
  );
}
