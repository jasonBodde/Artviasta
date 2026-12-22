"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Inloggen mislukt.");
      return;
    }

    router.push(redirect);
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold font-serif mb-2">Inloggen</h1>
      <p className="text-primary-600 mb-8 text-sm">CMS beheer voor IH Studio</p>

      {error && (
        <p className="mb-4 p-3 rounded-lg bg-red-50 text-red-800 border border-red-200 text-sm">{error}</p>
      )}

      <form onSubmit={login} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          required
          className="w-full border border-primary-200 p-3 rounded-xl"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Wachtwoord"
          required
          className="w-full border border-primary-200 p-3 rounded-xl"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-900 text-white p-3 rounded-full font-semibold hover:bg-primary-800 disabled:opacity-50"
        >
          {loading ? "Bezig..." : "Inloggen"}
        </button>
      </form>

      <p className="mt-6 text-xs text-primary-500 text-center">
        Demo: admin@artvista.nl / admin123
      </p>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
