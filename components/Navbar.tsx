"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";


export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ role: string; email: string } | null>(null);
 

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, [pathname]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Kunstwerken", href: "/galerie" },
    { name: "Webshop", href: "/shop" },
    { name: "Workshops", href: "/workshops" },
    { name: "Nieuws", href: "/nieuws" },
    { name: "Over Mij", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const linkClass = (href: string) =>
    `font-medium transition-colors ${
      pathname === href ? "text-accent-600" : "text-gray-700 hover:text-accent-600"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur shadow z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="text-black text-2xl font-bold text-accent-600 font-serif">
            IH Studio
          </Link>

          <div className="hidden md:flex items-center gap-5">
            {navItems.map((item) => (
              <Link key={item.name} href={item.href} className={linkClass(item.href)}>
                {item.name}
              </Link>
            ))}



            {user?.role === "admin" && (
              <Link href="/admin" className={linkClass("/admin")}>Beheer</Link>
            )}

            {user ? (
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-full text-sm hover:bg-red-600 transition-colors"
              >
                Uitloggen
              </button>
            ) : (
              <Link
                href="/login"
                className="bg-primary-900 text-white px-4 py-2 rounded-full text-sm hover:bg-primary-800 transition-colors"
              >
                Inloggen
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl p-2"
            aria-label="Menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-primary-100">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-3 border-b border-primary-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {user?.role === "admin" && (
              <Link href="/admin" className="block py-3" onClick={() => setIsOpen(false)}>
                Beheer
              </Link>
            )}
            {user ? (
              <button onClick={logout} className="mt-2 w-full bg-red-500 text-white px-4 py-2 rounded">
                Uitloggen
              </button>
            ) : (
              <Link href="/login" className="block mt-2 bg-primary-900 text-white px-4 py-2 rounded text-center">
                Inloggen
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
