export const HOSTEL_INFO = {
  name: "Aaran Elite Men's Hostel",
  shortName: 'AARAN ELITE',
  group: 'A Unit of Malar Study Circle Group',
  tagline: 'A Comfortable Space. A Better Lifestyle.',
  address: 'G Block, 16th Street, G1003, Adjacent to Chinmaya School, Anna Nagar West, Chennai – 600040',
  landmark: 'Adjacent to Chinmaya School, G Block',
  mapsShortUrl: 'https://maps.app.goo.gl/hHhS9RAHrdkqF197A?g_st=aw',
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=AARAN+ELITE+MEN'S+HOSTEL,+adjacent+to+chinmaya+school,+G+Block,+16th+St,+Anna+Nagar,+Chennai,+Tamil+Nadu+600040&t=&z=17&ie=UTF8&iwloc=&output=embed",
  primaryPhone: '9042044311',
  secondaryPhone: '9486017253',
  whatsappNumber: '919042044311',
  siteUrl: 'https://aaranelitehostel.com'
};

export const ROOMS = [
  {
    id: '4-sharing',
    sharing: 4,
    label: '4 Sharing',
    price: 7000,
    badge: 'Most Popular',
    tagline: 'Extra privacy & quiet space for study or WFH',
    spaceScore: 95,
    idealFor: 'UPSC / TNPSC Aspirants & IT Professionals',
    image: '/images/room-4-sharing.webp',
    features: [
      'Individual cot, mattress & personal locker',
      'AC & Non-AC configurations available',
      'Low room density with extra study space',
      'High-speed Wi-Fi & 24/7 RO drinking water'
    ]
  },
  {
    id: '6-sharing',
    sharing: 6,
    label: '6 Sharing',
    price: 6500,
    badge: 'Balanced Choice',
    tagline: 'Great balance of personal comfort & monthly rent',
    spaceScore: 80,
    idealFor: 'College Students & Early-Career Pros',
    image: '/images/room-6-sharing.webp',
    features: [
      'Spacious, well-ventilated room layout',
      'AC & Non-AC configurations available',
      'Dedicated cupboard & bedside power socket',
      'Daily housekeeping & high-speed Wi-Fi'
    ]
  },
  {
    id: '7-sharing',
    sharing: 7,
    label: '7 Sharing',
    price: 6000,
    badge: 'Smart Value',
    tagline: 'Budget-friendly stay in prime Anna Nagar West',
    spaceScore: 70,
    idealFor: 'Long-term Coaching & Semester Stays',
    image: '/images/room-7-sharing.webp',
    features: [
      'Organized 7-bed layout with clean walkways',
      'AC & Non-AC configurations available',
      'Personal storage & charging point per bed',
      'Full access to Wi-Fi, RO water & security'
    ]
  },
  {
    id: '8-sharing',
    sharing: 8,
    label: '8 Sharing',
    price: 5500,
    badge: 'Best Budget',
    tagline: 'Lowest rent in G Block with all core essentials',
    spaceScore: 62,
    idealFor: 'Budget-Focused Students & Exam Aspirants',
    image: '/images/room-8-sharing.webp',
    features: [
      'Transparent ₹5,500/month entry pricing',
      'AC & Non-AC configurations available',
      'Newly opened, clean & well-maintained rooms',
      'Full access to Wi-Fi, RO water & security'
    ]
  }
];

export const GALLERY_PHOTOS = [
  {
    id: 1,
    src: '/images/building-front.webp',
    title: 'Aaran Elite Building Exterior',
    category: 'Exterior',
    alt: "Aaran Elite Men's Hostel exterior in G Block Anna Nagar West Chennai"
  },
  {
    id: 2,
    src: '/images/room-4-sharing.webp',
    title: '4 Sharing Spacious Room',
    category: 'Rooms',
    alt: "4 sharing AC and Non-AC room at Aaran Elite Men's Hostel Anna Nagar"
  },
  {
    id: 3,
    src: '/images/room-6-sharing.webp',
    title: '6 Sharing Well-Ventilated Room',
    category: 'Rooms',
    alt: "6 sharing men's PG room in Anna Nagar West Chennai"
  },
  {
    id: 4,
    src: '/images/room-8-sharing.webp',
    title: '8 Sharing Budget Room',
    category: 'Rooms',
    alt: "Affordable 8 sharing boys hostel room in Anna Nagar West"
  },
  {
    id: 5,
    src: '/images/corridor.webp',
    title: 'Clean Balcony & Corridor',
    category: 'Common Area',
    alt: "Clean balcony and corridor inside Aaran Elite Men's Hostel"
  },
  {
    id: 6,
    src: '/images/ro-water.webp',
    title: '24/7 RO Drinking Water & Facilities',
    category: 'Amenities',
    alt: "RO drinking water and amenities at Aaran Elite Men's Hostel"
  }
];

export const LANDMARKS = [
  { name: 'Chinmaya Vidyalaya School', distance: '1 min walk', note: 'Immediate landmark' },
  { name: 'Anna Nagar West Bus Depot', distance: '5 mins', note: 'Major MTC bus connectivity' },
  { name: 'UPSC / TNPSC Coaching Hubs', distance: '5–10 mins', note: 'Easy daily commute' },
  { name: 'Thirumangalam / Anna Nagar Metro', distance: '8–10 mins', note: 'Direct Green Line access' }
];

export const FAQS = [
  {
    q: 'What are the exact monthly rents for each sharing option?',
    a: 'Monthly rent is ₹7,000 for 4 Sharing, ₹6,500 for 6 Sharing, ₹6,000 for 7 Sharing, and ₹5,500 for 8 Sharing. Call 9042044311 to check AC vs Non-AC bed availability.'
  },
  {
    q: 'Can I visit the hostel in person before booking a bed?',
    a: 'Yes. Walk-in visits are welcome at G Block, 16th Street, G1003 (Adjacent to Chinmaya School), Anna Nagar West. Call 9042044311 or 9486017253 before arriving.'
  },
  {
    q: 'Is it suitable for UPSC / TNPSC aspirants and working professionals?',
    a: 'Yes. As a unit of Malar Study Circle Group, the hostel is run with a quiet, disciplined routine tailored for exam aspirants, college students, and IT professionals.'
  },
  {
    q: 'Are there any brokerage or hidden charges?',
    a: 'Zero brokerage. You deal directly with the hostel management with transparent monthly tariffs.'
  }
];

export const buildWhatsAppUrl = (customText) => {
  const text =
    customText ||
    "Hi Aaran Elite Men's Hostel, I would like to check room availability and visit timings in Anna Nagar West.";
  return `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
};