export const site = {
  name: "Shah Import Export",
  tagline: "Global supplier of textile machinery spares & components",
  email: "Shahgroup07@gmail.com",
  contacts: [
    { role: "CEO", name: "Mr. Shah", phone: "+91 95092 07770", tel: "+919509207770" },
    { role: "VP", name: "Mr. JiShan", phone: "+91 97724 27770", tel: "+919772427770" },
  ],
  companies: [
    {
      name: "India Shah Textile Spare",
      gst: "08AVUPS7070D1Z0",
      description: "Specialized in textile machinery spares, components and exports.",
      icon: "factory" as const,
    },
    {
      name: "Tricord Global Private Limited",
      gst: "27AANCT3330N1ZW",
      description: "Global trading and supply solutions for textile industry requirements.",
      icon: "globe" as const,
    },
  ],
};

export const primaryPhone = site.contacts[0].tel.replace("+", "");

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message = "Hello Shah Import Export, I would like to get a quote.") {
  return `https://wa.me/${primaryPhone}?text=${encodeURIComponent(message)}`;
}

export const mailLink = (subject = "Inquiry - Textile Machinery Spares") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products", dropdown: true },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
