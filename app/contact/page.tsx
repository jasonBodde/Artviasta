"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CONTACT_SECTIONS, SOCIALS, INITIAL_FORM_STATE } from "./data";

const inp =
  "w-full px-4 py-3 border-2 border-primary-200 text-black rounded-xl focus:outline-none focus:border-accent-600 transition-colors bg-white";

export default function Contact() {
  const [formData, setFormData] = useState({ ...INITIAL_FORM_STATE, phone: "" });
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "Er ging iets mis.");
      return;
    }
    setMessage("Bedankt! Je bericht is ontvangen.");
    setFormData({ ...INITIAL_FORM_STATE, phone: "" });
  };

  return (
    <main>
      <section className="bg-neutral-cream py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-bold text-primary-900 font-serif">Contact</h1>
          <p className="mt-4 text-lg text-primary-600">
            Vragen over kunstwerken, workshops of opdrachten? Neem contact op.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {CONTACT_SECTIONS.map((section) => (
              <div key={section.title} className="flex gap-4">
                <span className="text-2xl">{section.icon}</span>
                <div>
                  <h3 className="font-bold text-primary-900">{section.title}</h3>
                  {section.content?.map((line) => (
                    <p key={line.value} className={line.bold ? "font-semibold" : "text-primary-600"}>
                      {line.value}
                    </p>
                  ))}
                  {section.link && (
                    <a href={section.link.href} className="text-accent-600 hover:underline">
                      {section.link.text}
                    </a>
                  )}
                </div>
              </div>
            ))}

            <div>
              <h3 className="font-bold text-primary-900 mb-3">Social media</h3>
              <div className="flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm hover:bg-primary-200"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-64 bg-primary-100">
              <iframe
                title="Google Maps Maassluis"
                src="https://maps.google.com/maps?q=Maassluis,Nederland&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-primary-100 space-y-5"
          >
            <h2 className="text-2xl font-bold font-serif text-primary-900 text-black">Stuur een bericht</h2>

            {message && (
              <p className="p-3 rounded-lg bg-green-50 text-green-800 border border-green-200 text-sm text-black">
                {message}
              </p>
            )}

            <input name="name" type="text" placeholder="Naam" required value={formData.name} onChange={handleChange} className={inp} />
            <input name="email" type="email" placeholder="Email" required value={formData.email} onChange={handleChange} className={inp} />
            <input name="phone" type="tel" placeholder="Telefoon (optioneel)" value={formData.phone} onChange={handleChange} className={inp} />
            <input name="subject" type="text" placeholder="Onderwerp" required value={formData.subject} onChange={handleChange} className={inp} />
            <textarea name="message" placeholder="Bericht" required rows={5} value={formData.message} onChange={handleChange} className={inp} />

            <button
              type="submit"
              className="text-black w-full rounded-full bg-accent-600 py-3 font-semibold hover:bg-accent-700 transition-colors"
            >
              Verstuur bericht
            </button>
          </motion.form>
        </div>
      </section>

      <section className="py-12 px-4 bg-primary-900 text-center">
        <p className="text-lg mb-6">Liever direct aan de slag?</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/workshops" className="rounded-full bg-white text-black text-primary-900 px-8 py-3 font-semibold">
            Bekijk workshops
          </Link>
          <Link href="/galerie" className="rounded-full border-2 border-white px-8 py-3 font-semibold hover:bg-white/10">
            Bekijk portfolio
          </Link>
        </div>
      </section>
    </main>
  );
}
