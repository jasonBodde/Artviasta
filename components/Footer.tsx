"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "Pinterest", href: "https://pinterest.com" },
  ];

  return (
    <footer className="bg-primary-900 text-neutral-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-accent-400 mb-2 font-serif">IH Studio</h3>
            <p className="text-primary-300">Kunstwerken die inspireren en verbinden</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h4 className="font-bold text-accent-400 mb-4">Navigatie</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "/" },
                { name: "Portfolio", href: "/galerie" },
                { name: "Webshop", href: "/shop" },
                { name: "Workshops", href: "/workshops" },
                { name: "Over Mij", href: "/about" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-300 hover:text-accent-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h4 className="font-bold text-accent-400 mb-4">Contact</h4>
            <div className="space-y-3 text-primary-300 text-sm">
              <p><span className="text-accent-400">Locatie:</span><br />Maassluis, Nederland</p>
              <p><span className="text-accent-400">Email:</span><br />info@ihstudio.nl</p>
              <p><span className="text-accent-400">Telefoon:</span><br />+31 6 12345678</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h4 className="font-bold text-accent-400 mb-4">Volg mij</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-accent-600 text-white rounded-full text-sm hover:bg-accent-700 transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-primary-400 text-sm gap-4">
          <p>&copy; {currentYear} Ilse Hoekstra. Alle rechten voorbehouden.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-accent-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent-400 transition-colors">Algemene Voorwaarden</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
