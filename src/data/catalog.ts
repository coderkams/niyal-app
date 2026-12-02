export interface ShoeProduct {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  image: string;
  cutoutImage: string;
  originalPrice: number;
  price: number;
  discountBadge: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const featuredShoes: ShoeProduct[] = [
  {
    id: 'lagos-duo',
    name: 'LAGOS DUO PALM',
    subtitle: 'CHESTNUT & IVORY CALF',
    category: 'Slides',
    image: '/images/palm.jpeg',
    cutoutImage: '/images/palm1-cutout.png',
    originalPrice: 20000,
    price: 15000,
    discountBadge: '-25%',
    description:
      'Two-tone sculpted leather slide crafted from smooth chestnut and ivory calfskin on a contoured footbed.',
  },
  {
    id: 'ondine-wave',
    name: 'ONDINE WAVE PALM',
    subtitle: 'EMBOSSED NOIR LEATHER',
    category: 'Slides',
    image: '/images/palm2.jpeg',
    cutoutImage: '/images/palm2-cutout.png',
    originalPrice: 20000,
    price: 16000,
    discountBadge: '-20%',
    description:
      'Architectural scalloped-wave embossed black leather upper paired with a cushioned tonal black leather sole.',
  },
  {
    id: 'blanc-classic',
    name: 'BLANC CLASSIC PALM',
    subtitle: 'OPTIC WHITE CALFSKIN',
    category: 'Slides',
    image: '/images/palm3.jpeg',
    cutoutImage: '/images/palm3.jpeg',
    originalPrice: 20000,
    price: 15500,
    discountBadge: '-23%',
    description:
      'Minimalist crisp white full-grain leather palm framed by dark contrast welt piping for effortless resort styling.',
  },
  {
    id: 'azure-pebble',
    name: 'AZURE PEBBLE PALM',
    subtitle: 'NAVY & SKY GRAINED CALF',
    category: 'Slides',
    image: '/images/palm4.jpeg',
    cutoutImage: '/images/palm4-cutout.png',
    originalPrice: 21000,
    price: 16500,
    discountBadge: '-21%',
    description:
      'Deep midnight-navy textured calfskin strap resting over a serene sky-blue cushioned leather insole.',
  },
  {
    id: 'monarch-cross',
    name: 'MONARCH CROSS PALM',
    subtitle: 'ONYX PEBBLED LEATHER',
    category: 'Luxury',
    image: '/images/palm5.png',
    cutoutImage: '/images/palm5-cutout.png',
    originalPrice: 24000,
    price: 18000,
    discountBadge: '-25%',
    description:
      'Bold geometric crossover vamp in supple grained onyx hide atop an embossed cushioned footbed.',
  },
  {
    id: 'sahara-suede',
    name: 'SAHARA SUEDE PALM',
    subtitle: 'ESPRESSO NUBUCK LEATHER',
    category: 'Sandals',
    image: '/images/palm6.png',
    cutoutImage: '/images/palm6-cutout.png',
    originalPrice: 19000,
    price: 15000,
    discountBadge: '-21%',
    description:
      'Supple distressed espresso suede Y-strap palm sandal with contoured arch support and durable sole.',
  },
  {
    id: 'niyal-woven',
    name: 'NIYAL SIGNATURE PALM',
    subtitle: 'WOVEN BLACK CALFSKIN',
    category: 'Signature',
    image: '/images/palm7.jpeg',
    cutoutImage: '/images/palm7-cutout.png',
    originalPrice: 25000,
    price: 18000,
    discountBadge: '-28%',
    description:
      'Our flagship hand-woven black calfskin slide featuring the debossed Niyal crest on a sculpted leather footbed.',
  },
  {
    id: 'niyal-crossover',
    name: 'NIYAL CREST CROSSOVER',
    subtitle: 'ESPRESSO WEAVE & GOLD CREST',
    category: 'Signature',
    image: '/images/palm9.jpeg',
    cutoutImage: '/images/palm9.jpeg',
    originalPrice: 24000,
    price: 18000,
    discountBadge: '-25%',
    description:
      'Handcrafted espresso leather crossover palm finished with woven texture and the metallic gold Niyal emblem.',
  },
  {
    id: 'niyal-heritage-slide',
    name: 'NIYAL HERITAGE SLIDE',
    subtitle: 'MATTE BLACK & GOLD FOIL',
    category: 'Signature',
    image: '/images/palm10.jpeg',
    cutoutImage: '/images/palm10.jpeg',
    originalPrice: 22500,
    price: 17500,
    discountBadge: '-22%',
    description:
      'Full-grain matte black calfskin slide accented with signature gold-foil Niyal Footwear embossing and padded sole.',
  },
  {
    id: 'olympus-key-slide',
    name: 'OLYMPUS STUDDED PALM',
    subtitle: 'ONYX PATENT & CRYSTAL TRIM',
    category: 'Luxury',
    image: '/images/palm11.jpeg',
    cutoutImage: '/images/palm11.jpeg',
    originalPrice: 24000,
    price: 18000,
    discountBadge: '-25%',
    description:
      'Evening-ready crossover slide pairing glossy black patent leather with an intricate geometric studded strap.',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Ordering my first pair of handcrafted leather palms from Niyal was a revelation. The padded sole feels effortless all day and pairs cleanly with both native attire and tailored linen.',
    author: 'David O.',
    role: 'Lagos',
  },
  {
    quote:
      'The Niyal Signature woven black palm turns heads everywhere I wear it. Remarkable comfort straight out of the box and finishing that rivals luxury European houses.',
    author: 'Tunde A.',
    role: 'Abuja',
  },
  {
    quote:
      'From the supple calfskin strap to the sturdy leather footbed, you feel the artisan care in every step. Niyal has become my first stop for premium palm footwear.',
    author: 'Chidi K.',
    role: 'Port Harcourt',
  },
];

export const DISPLAY_PHONE = '08146704074';
export const WHATSAPP_NUMBER = '2348146704074';

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(product: ShoeProduct): string {
  return getWhatsAppUrl(
    `Hello Niyal Footwear, I would like to order ${product.name} (${product.subtitle}) listed at ${formatNaira(product.price)}.`
  );
}
