"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      organization: formData.get("organization"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.message || "Unable to send message right now.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2 group">
          <label className="text-xs uppercase tracking-[0.4em] text-gray-500">
            Full name *
          </label>
          <input
            name="fullName"
            required
            placeholder="Aida Balamaci"
            className="w-full bg-transparent border border-white/15 px-4 py-3 rounded-lg focus:border-opaline-green focus:ring-2 focus:ring-opaline-green/20 transition"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.4em] text-gray-500">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className="w-full bg-transparent border border-white/15 px-4 py-3 rounded-lg focus:border-opaline-green focus:ring-2 focus:ring-opaline-green/20 transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.4em] text-gray-500">
            Organization / Institution
          </label>
          <input
            name="organization"
            placeholder="Gallery, Cultural Institution, Embassy"
            className="w-full bg-transparent border border-white/15 px-4 py-3 rounded-lg focus:border-opaline-green focus:ring-2 focus:ring-opaline-green/20 transition"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-[0.4em] text-gray-500">
            Subject *
          </label>
          <input
            name="subject"
            required
            placeholder="Transatlantic exhibition inquiry"
            className="w-full bg-transparent border border-white/15 px-4 py-3 rounded-lg focus:border-opaline-green focus:ring-2 focus:ring-opaline-green/20 transition"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs uppercase tracking-[0.4em] text-gray-500">
          Message *
        </label>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project, timeline, or ambition…"
          className="w-full bg-transparent border border-white/15 px-4 py-3 rounded-lg focus:border-opaline-green focus:ring-2 focus:ring-opaline-green/20 transition resize-none"
        ></textarea>
      </div>

      {status === "success" && (
        <p className="text-opaline-green text-sm">
          Thank you. Your message has been sent.
        </p>
      )}

      {status === "error" && (
        <p className="text-rose-gold text-sm">{errorMessage}</p>
      )}

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex justify-center px-8 py-4 bg-rose-gold text-midnight font-semibold uppercase tracking-[0.3em] hover:bg-white transition-colors disabled:opacity-60 rounded-lg"
        >
          {status === "loading" ? "Sending…" : "Send Message"}
        </button>
        <p className="text-xs text-gray-500 uppercase tracking-[0.3em]">
          Response time • within two business days
        </p>
      </div>
    </form>
  );
}

