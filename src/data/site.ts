export const brand = {
  name: "Inspire Salon and Spa",
  tagline: "Look and feel your best",
  mission:
    "Enhancing natural beauty and confidence through expert care, personalized service, and a relaxing atmosphere.",
  about:
    "Our team of skilled professionals is dedicated to providing personalized care, high-quality service, and an experience that leaves you feeling refreshed, confident, and inspired.",
} as const;

export const contact = {
  address: "309 NW Renfro St, Suite 109",
  city: "Burleson",
  state: "TX",
  zip: "76028",
  phone: "(817) 297-4190",
  email: "inspiresalonspa.ag@yahoo.com",
  fullAddress: "309 NW Renfro St, Suite 109, Burleson, TX 76028",
} as const;

export const hours = {
  weekdays: { days: "Monday – Saturday", hours: "9:00 AM – 6:00 PM" },
  sunday: { days: "Sunday", hours: "By Appointment Only" },
} as const;

export const social = {
  facebook: "https://www.facebook.com/inspiresalonspa",
  instagram: "https://www.instagram.com/inspiresalonspa",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

/** Curated free images for the gallery / visual sections */
export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop",
    alt: "Elegant hair styling",
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=400&fit=crop",
    alt: "Salon interior",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop",
    alt: "Professional hair treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=400&fit=crop",
    alt: "Color treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=400&fit=crop",
    alt: "Blow dry styling",
  },
  {
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop",
    alt: "Beautiful hair result",
  },
  {
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=400&fit=crop",
    alt: "Spa treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=400&h=400&fit=crop",
    alt: "Salon atmosphere",
  },
  {
    src: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=400&h=400&fit=crop",
    alt: "Hair care products",
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
    alt: "Styling session",
  },
] as const;

export const testimonials = [
  {
    id: "1",
    text: "Absolutely love the team at Inspire! My hair has never looked better. The atmosphere is so calming and welcoming.",
    author: "Maria S.",
    role: "Loyal Client",
  },
  {
    id: "2",
    text: "Best salon experience in Burleson. Professional, friendly, and the results speak for themselves. Highly recommend!",
    author: "Jennifer L.",
    role: "New Client",
  },
  {
    id: "3",
    text: "The facials here are incredible. My skin has completely transformed. I wouldn't go anywhere else.",
    author: "Ashley T.",
    role: "Monthly Member",
  },
] as const;
