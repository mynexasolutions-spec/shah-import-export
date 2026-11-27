export const site = {
  name: "Shah Global Trade",
  tagline: "India-based sourcing and export supply across sectors",
  email: "Shahgroup07@gmail.com",
  address: "Near Barla Chauraha, Shastri Nagar, Bhilwara 311001, Rajasthan, India",
  contacts: [
    { role: "CEO", name: "Mr. Shah", phone: "+91 95092 07770", tel: "+919509207770" },
    { role: "VP", name: "Mr. JiShan", phone: "+91 97724 27770", tel: "+919772427770" },
  ],
  companies: [
    {
      name: "India Shah Textile Spare",
      gst: "08AVUPS7070D1Z0",
      description: "Textile machinery spares and components, including Sulzer loom parts.",
      icon: "factory" as const,
    },
    {
      name: "Tricord Global Private Limited",
      gst: "27AANCT3330N1ZW",
      description: "Importer, exporter and global supplier; its company profile features buffalo halal offal.",
      icon: "globe" as const,
    },
  ],
};

export const primaryPhone = site.contacts[0].tel.replace("+", "");

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message = "Hello Shah Global Trade, I would like to get a quote.") {
  return `https://wa.me/${primaryPhone}?text=${encodeURIComponent(message)}`;
}

export const mailLink = (subject = "Business Enquiry - Shah Global Trade") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Business Lines", dropdown: true },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
