"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface WorkshopCardProps {
  id: number;
  title: string;
  date: string;
  time?: string | null;
  location?: string | null;
  description: string;
  price: string;
  maxParticipants?: number | null;
  registrationCount?: number;
  index?: number;
}

export default function WorkshopCard({
  id,
  title,
  date,
  time,
  location,
  description,
  price,
  maxParticipants,
  registrationCount = 0,
  index = 0,
}: WorkshopCardProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const spotsLeft = maxParticipants ? maxParticipants - registrationCount : null;
  const isFull = spotsLeft !== null && spotsLeft <= 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const res = await fetch("/api/workshop-registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workshopId: id, ...form }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setMessage(data.error || "Inschrijving mislukt.");
      return;
    }

    setMessage("Inschrijving gelukt! Je ontvangt een bevestiging per email.");
    setForm({ name: "", email: "", phone: "" });
    setShowForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="h-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-primary-100"
    >
      <h3 className="text-xl font-bold text-primary-900 font-serif">{title}</h3>
      <p className="text-sm text-primary-600 mt-3">{description}</p>

      <div className="mt-4 space-y-1 text-sm text-primary-600">
        <p>📅 {date}{time ? ` · ${time}` : ""}</p>
        {location && <p>📍 {location}</p>}
        {spotsLeft !== null && (
          <p className="text-accent-700 font-medium">
            {isFull ? "Vol" : `${spotsLeft} plekken beschikbaar`}
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-lg font-bold text-accent-600">{price}</span>
        <button
          onClick={() => setShowForm(!showForm)}
          disabled={isFull}
          className="px-5 py-2 bg-accent-600 text-black font-semibold rounded-full hover:bg-accent-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isFull ? "Vol" : "Inschrijven"}
        </button>
      </div>

      {message && <p className="mt-4 text-sm text-green-700 bg-green-50 p-3 rounded-lg">{message}</p>}

      {showForm && !isFull && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 border-t border-primary-100 pt-4">
          <input
            type="text"
            placeholder="Naam"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-primary-200 px-4 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-primary-200 px-4 py-2"
          />
          <input
            type="tel"
            placeholder="Telefoon (optioneel)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-primary-200 px-4 py-2"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-900 text-white py-2 rounded-full font-semibold hover:bg-primary-800 disabled:opacity-50"
          >
            {loading ? "Bezig..." : "Bevestig inschrijving"}
          </button>
        </form>
      )}
    </motion.div>
  );
}
