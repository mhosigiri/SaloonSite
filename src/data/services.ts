export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  bookable?: boolean;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  heroImage: string;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    title: "Hair",
    description:
      "Transform your look with a customized haircut and color designed just for you.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop",
    heroImage:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=600&fit=crop&q=80",
    services: [
      {
        id: "mens-haircut",
        name: "Men's Haircut",
        description:
          "Precision cut tailored to your face shape and personal style.",
        duration: "30 min",
        price: "$25",
        image:
          "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "womens-haircut",
        name: "Women's Haircut",
        description:
          "A full consultation and cut shaped to enhance your natural texture.",
        duration: "1 hr",
        price: "$20",
        image:
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "new-growth-retouch",
        name: "New Growth Re-Touch",
        description:
          "Root color application to seamlessly blend new growth with existing color.",
        duration: "1 hr 30 min",
        price: "$70",
        image:
          "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "full-color",
        name: "Full Color",
        description:
          "Complete single-process color from roots to ends for an even, vibrant finish.",
        duration: "2 hr",
        price: "$95",
        image:
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "highlights",
        name: "Highlights / Balayage",
        description:
          "Hand-painted or foiled dimension for natural-looking depth and movement.",
        duration: "2 hr 30 min",
        price: "$120",
        image:
          "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "blowout",
        name: "Blowout & Style",
        description:
          "Professional blow-dry and styling for a polished, event-ready finish.",
        duration: "45 min",
        price: "$35",
        image:
          "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=480&h=320&fit=crop",
        bookable: true,
      },
    ],
  },
  {
    id: "facials",
    title: "Facials",
    description:
      "Target your skin goals with facials tailored to your needs — from deep cleansing to age-defying treatments.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop",
    heroImage:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=600&fit=crop&q=80",
    services: [
      {
        id: "classic-facial",
        name: "Classic Facial",
        description:
          "A restorative treatment including cleanse, exfoliation, mask, and moisturizer.",
        duration: "1 hr",
        price: "$65",
        image:
          "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "deep-cleanse",
        name: "Deep Cleanse Facial",
        description:
          "Targeted extraction and purifying treatment for congested or oily skin.",
        duration: "1 hr 15 min",
        price: "$85",
        image:
          "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "anti-aging",
        name: "Anti-Aging Facial",
        description:
          "Advanced serums and techniques to firm, brighten, and reduce fine lines.",
        duration: "1 hr 30 min",
        price: "$110",
        image:
          "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=480&h=320&fit=crop",
        bookable: true,
      },
    ],
  },
  {
    id: "waxing",
    title: "Waxing",
    description:
      "Achieve smooth, flawless skin with our professional waxing services for long-lasting results.",
    image:
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=600&h=400&fit=crop",
    heroImage:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&h=600&fit=crop&q=80",
    services: [
      {
        id: "eyebrow-wax",
        name: "Eyebrow Wax",
        description:
          "Clean, precise shaping to frame and define your natural brow line.",
        duration: "15 min",
        price: "$15",
        image:
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "lip-wax",
        name: "Lip Wax",
        description:
          "Quick, gentle removal for smooth, clear skin around the upper lip.",
        duration: "10 min",
        price: "$10",
        image:
          "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "full-face-wax",
        name: "Full Face Wax",
        description:
          "Complete facial hair removal covering brow, lip, chin, and sideburns.",
        duration: "30 min",
        price: "$40",
        image:
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=480&h=320&fit=crop",
        bookable: true,
      },
      {
        id: "full-leg-wax",
        name: "Full Leg Wax",
        description:
          "Smooth, long-lasting results from ankle to upper thigh.",
        duration: "1 hr",
        price: "$65",
        image:
          "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=480&h=320&fit=crop",
        bookable: true,
      },
    ],
  },
];

/** Utility: find a category by its URL slug */
export function getCategoryBySlug(
  slug: string
): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.id === slug);
}
