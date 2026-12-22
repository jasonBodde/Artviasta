"use client";

import { useEffect, useState } from "react";

type Tab = "dashboard" | "artworks" | "workshops" | "news" | "orders" | "contacts" | "registrations" | "profile";

const emptyArtwork = {
  title: "", description: "", imageUrl: "", price: "", categoryName: "Aquarel",
  technique: "", dimensions: "", year: "", status: "available", stock: "1", featured: false,
};
const emptyWorkshop = {
  title: "", description: "", date: "", time: "", location: "", maxParticipants: "", price: "", imageUrl: "",
};
const emptyNews = { title: "", content: "", category: "nieuws", imageUrl: "", date: "", published: true };

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [status, setStatus] = useState<string | null>(null);
  const [artworks, setArtworks] = useState<any[]>([]);
  const [workshops, setWorkshops] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);

  const [artForm, setArtForm] = useState(emptyArtwork);
  const [workshopForm, setWorkshopForm] = useState(emptyWorkshop);
  const [newsForm, setNewsForm] = useState(emptyNews);
  const [editArtId, setEditArtId] = useState<number | null>(null);

  const fetchData = async () => {
    const [a, w, n, o, c, r, p] = await Promise.all([
      fetch("/api/artworks").then((r) => r.json()),
      fetch("/api/workshops").then((r) => r.json()),
      fetch("/api/news?admin=true").then((r) => r.json()),
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/contact").then((r) => r.json()),
      fetch("/api/workshop-registrations").then((r) => r.json()),
      fetch("/api/artist-profile").then((r) => r.json()),
    ]);
    if (Array.isArray(a)) setArtworks(a);
    if (Array.isArray(w)) setWorkshops(w);
    if (Array.isArray(n)) setNews(n);
    if (Array.isArray(o)) setOrders(o);
    if (Array.isArray(c)) setContacts(c);
    if (Array.isArray(r)) setRegistrations(r);
  };

  useEffect(() => { fetchData(); }, []);

  const showStatus = (msg: string) => {
    setStatus(msg);
    setTimeout(() => setStatus(null), 3000);
  };

  const deleteItem = async (endpoint: string, id: number) => {
    await fetch(endpoint, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    showStatus("Verwijderd");
    fetchData();
  };

  const saveArtwork = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editArtId ? "PATCH" : "POST";
    const body = editArtId ? { id: editArtId, ...artForm } : artForm;
    await fetch("/api/artworks", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setArtForm(emptyArtwork);
    setEditArtId(null);
    showStatus("Kunstwerk opgeslagen");
    fetchData();
  };

  const saveWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/workshops", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(workshopForm) });
    setWorkshopForm(emptyWorkshop);
    showStatus("Workshop toegevoegd");
    fetchData();
  };

  const saveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/news", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newsForm) });
    setNewsForm(emptyNews);
    showStatus("Nieuwsbericht gepubliceerd");
    fetchData();
  };

 

  const tabs: { id: Tab; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "artworks", label: "Kunstwerken" },
    { id: "workshops", label: "Workshops" },
    { id: "news", label: "Nieuws" },
    { id: "orders", label: "Bestellingen" },
  ];

  const inp = "text-black w-full border border-gray-300 rounded-lg px-3 py-2 text-sm";

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8 text-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold font-serif">CMS Beheer</h1>
          <button
            onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); window.location.href = "/"; }}
            className="text-sm text-red-600 hover:underline"
          >
            Uitloggen
          </button>
        </div>

        {status && <p className="mb-4 p-3 bg-green-50 text-green-800 rounded-lg border border-green-200 text-sm">{status}</p>}

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === t.id ? "bg-primary-900 text-black" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === "dashboard" && (
          <div className="text-black grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Kunstwerken", value: artworks.length },
              { label: "Workshops", value: workshops.length },
              { label: "Bestellingen", value: orders.length },
              { label: "Contactaanvragen", value: contacts.filter((c) => c.status === "unread").length },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6 shadow-sm border">
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-3xl font-bold mt-1">{s.value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "artworks" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveArtwork} className="bg-white rounded-xl p-6 shadow-sm border space-y-3">
              <h2 className="font-bold">{editArtId ? "Bewerk kunstwerk" : "Nieuw kunstwerk"}</h2>
              <input className={inp} placeholder="Titel" required value={artForm.title} onChange={(e) => setArtForm({ ...artForm, title: e.target.value })} />
              <textarea className={inp} placeholder="Beschrijving" rows={3} value={artForm.description} onChange={(e) => setArtForm({ ...artForm, description: e.target.value })} />
              <input className={inp} placeholder="Afbeelding URL" value={artForm.imageUrl} onChange={(e) => setArtForm({ ...artForm, imageUrl: e.target.value })} />
              <input className={inp} placeholder="Prijs" type="number" required value={artForm.price} onChange={(e) => setArtForm({ ...artForm, price: e.target.value })} />
              <select className={inp} value={artForm.categoryName} onChange={(e) => setArtForm({ ...artForm, categoryName: e.target.value })}>
                {["Aquarel", "Acryl", "Pastel", "Prints", "Gemengde technieken"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className={inp} placeholder="Techniek" value={artForm.technique} onChange={(e) => setArtForm({ ...artForm, technique: e.target.value })} />
              <input className={inp} placeholder="Afmetingen" value={artForm.dimensions} onChange={(e) => setArtForm({ ...artForm, dimensions: e.target.value })} />
              <input className={inp} placeholder="Jaar" type="number" value={artForm.year} onChange={(e) => setArtForm({ ...artForm, year: e.target.value })} />
              <select className={inp} value={artForm.status} onChange={(e) => setArtForm({ ...artForm, status: e.target.value })}>
                <option value="available">Beschikbaar</option>
                <option value="sold">Verkocht</option>
                <option value="reserved">Gereserveerd</option>
              </select>
              <input className={inp} placeholder="Voorraad" type="number" value={artForm.stock} onChange={(e) => setArtForm({ ...artForm, stock: e.target.value })} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={artForm.featured} onChange={(e) => setArtForm({ ...artForm, featured: e.target.checked })} />
                Uitgelicht op homepage
              </label>
              <button type="submit" className="w-full bg-primary-900 text-black py-2 rounded-lg font-semibold">Opslaan</button>
            </form>

            <div className="space-y-2">
              {artworks.map((a) => (
                <div key={a.id} className="bg-white border rounded-lg p-4 flex justify-between items-center gap-4">
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-sm text-gray-500">€{a.price} · {a.status} · voorraad {a.stock}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditArtId(a.id); setArtForm({ title: a.title, description: a.description ?? "", imageUrl: a.imageUrl ?? "", price: String(a.price), categoryName: a.category?.name ?? "Aquarel", technique: a.technique ?? "", dimensions: a.dimensions ?? "", year: a.year ? String(a.year) : "", status: a.status, stock: String(a.stock), featured: a.featured }); }} className="text-sm text-blue-600">Bewerk</button>
                    <button onClick={() => deleteItem("/api/artworks", a.id)} className="text-sm text-red-600">Verwijder</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "workshops" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveWorkshop} className="bg-white rounded-xl p-6 shadow-sm border space-y-3">
              <h2 className="font-bold">Nieuwe workshop</h2>
              {Object.entries(workshopForm).map(([key, val]) => (
                <input key={key} className={inp} placeholder={key} value={val} onChange={(e) => setWorkshopForm({ ...workshopForm, [key]: e.target.value })} />
              ))}
              <button type="submit" className="w-full bg-primary-900 text-black py-2 rounded-lg font-semibold">Toevoegen</button>
            </form>
            <div className="space-y-2">
              {workshops.map((w) => (
                <div key={w.id} className="bg-white border rounded-lg p-4 flex justify-between">
                  <div>
                    <p className="font-semibold">{w.title}</p>
                    <p className="text-sm text-gray-500">{new Date(w.date).toLocaleDateString("nl-NL")} · €{w.price}</p>
                  </div>
                  <button onClick={() => deleteItem("/api/workshops", w.id)} className="text-sm text-red-600">Verwijder</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "news" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveNews} className="bg-white rounded-xl p-6 shadow-sm border space-y-3">
              <h2 className="font-bold">Nieuw bericht</h2>
              <input className={inp} placeholder="Titel" required value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} />
              <textarea className={inp} placeholder="Inhoud" required rows={5} value={newsForm.content} onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })} />
              <select className={inp} value={newsForm.category} onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}>
                <option value="nieuws">Nieuws</option>
                <option value="expositie">Expositie</option>
                <option value="blog">Blog</option>
              </select>
              <input className={inp} placeholder="Afbeelding URL" value={newsForm.imageUrl} onChange={(e) => setNewsForm({ ...newsForm, imageUrl: e.target.value })} />
              <input className={inp} type="date" value={newsForm.date} onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })} />
              <button type="submit" className="w-full bg-primary-900 text-black py-2 rounded-lg font-semibold">Publiceren</button>
            </form>
            <div className="space-y-2">
              {news.map((n) => (
                <div key={n.id} className="bg-white border rounded-lg p-4 flex justify-between">
                  <div>
                    <p className="font-semibold">{n.title}</p>
                    <p className="text-sm text-gray-500">{n.category}</p>
                  </div>
                  <button onClick={() => deleteItem("/api/news", n.id)} className="text-sm text-red-600">Verwijder</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="bg-white border rounded-lg p-4">
                <p className="font-semibold">{o.orderNumber} — {o.customerName}</p>
                <p className="text-sm text-gray-500">{o.customerEmail} · €{o.totalPrice} · {o.status}</p>
                <ul className="mt-2 text-sm text-gray-600">
                  {o.orderItems?.map((item: any) => (
                    <li key={item.id}>{item.artwork?.title} × {item.quantity}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === "registrations" && (
          <div className="space-y-3">
            {registrations.map((r) => (
              <div key={r.id} className="bg-white border rounded-lg p-4">
                <p className="font-semibold">{r.name} — {r.workshop?.title}</p>
                <p className="text-sm text-gray-500">{r.email} · {new Date(r.createdAt).toLocaleDateString("nl-NL")}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
