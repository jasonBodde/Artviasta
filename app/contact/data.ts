export const LOCATION = { studio: "IH Studio", city: "Maassluis", country: "Nederland" };

export const CONTACT_SECTIONS = [
  {
    title: "Locatie",
    content: [
      { value: LOCATION.studio, bold: true },
      { value: LOCATION.city },
      { value: LOCATION.country },
    ],
  },
  {
    title: "Email",
    link: { href: "mailto:info@ihstudio.nl", text: "info@ihstudio.nl" },
  },
  {
    title: "Telefoon",
    link: { href: "tel:+31612345678", text: "+31 (0) 6 12345678" },
  },
];

export const SOCIALS = [
  { name: "Instagram", icon: "📷", href: "#" },
  { name: "Facebook", icon: "👍", href: "#" },
  { name: "Pinterest", icon: "📌", href: "#" },
];

export const FORM_FIELDS = [
  { name: "name", type: "text", label: "Naam", placeholder: "Je naam", cols: 1 },
  { name: "email", type: "email", label: "Email", placeholder: "je@voorbeeld.nl", cols: 1 },
  { name: "subject", type: "text", label: "Onderwerp", placeholder: "Wat is je vraag?", cols: 2 },
];

export const INITIAL_FORM_STATE = { name: "", email: "", subject: "", message: "" };

export const CTA_BUTTONS = [
  { href: "/workshops", text: "Bekijk Workshops", primary: true },
  { href: "/galerie", text: "Mijn Werk", primary: false },
];
