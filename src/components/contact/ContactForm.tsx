"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Failed to send");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError("Message bhejne mein problem hui, dobara try karo.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="card flex flex-col items-center justify-center gap-3 p-10 text-center">
        <CheckCircle2 size={36} className="text-accent-500 dark:text-accent-300" />
        <h3 className="font-display text-xl font-semibold text-primary-900 dark:text-secondary-100">
          Message sent
        </h3>
        <p className="text-sm text-primary-700/70 dark:text-secondary-300/60">
          Thanks for reaching out our team will call you back within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-7 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary-800 dark:text-secondary-200">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded-xl border border-primary-500/20 bg-secondary-50 px-4 py-3 text-sm text-primary-900 placeholder:text-primary-600/40 focus:border-primary-500 dark:border-secondary-300/15 dark:bg-primary-900 dark:text-secondary-100 dark:placeholder:text-secondary-400/40"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary-800 dark:text-secondary-200">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 00000 00000"
            className="w-full rounded-xl border border-primary-500/20 bg-secondary-50 px-4 py-3 text-sm text-primary-900 placeholder:text-primary-600/40 focus:border-primary-500 dark:border-secondary-300/15 dark:bg-primary-900 dark:text-secondary-100 dark:placeholder:text-secondary-400/40"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary-800 dark:text-secondary-200">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-xl border border-primary-500/20 bg-secondary-50 px-4 py-3 text-sm text-primary-900 placeholder:text-primary-600/40 focus:border-primary-500 dark:border-secondary-300/15 dark:bg-primary-900 dark:text-secondary-100 dark:placeholder:text-secondary-400/40"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary-800 dark:text-secondary-200">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Tell us what you're looking for..."
          className="w-full rounded-xl border border-primary-500/20 bg-secondary-50 px-4 py-3 text-sm text-primary-900 placeholder:text-primary-600/40 focus:border-primary-500 dark:border-secondary-300/15 dark:bg-primary-900 dark:text-secondary-100 dark:placeholder:text-secondary-400/40"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto disabled:opacity-60">
        {loading ? (
          <>
            Sending... <Loader2 size={16} className="animate-spin" />
          </>
        ) : (
          <>
            Send Message <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}