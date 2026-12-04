import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  Wifi,
  Droplets,
  ShieldCheck,
  Wind,
  BedDouble,
  Check,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  ExternalLink,
  X,
  Building2,
  GraduationCap,
  Briefcase,
  BookOpen,
  ArrowRight,
  Clock,
  Sparkles,
  Users,
  Menu
} from 'lucide-react';

const HOSTEL_INFO = {
  name: "Aaran Elite Men's Hostel",
  group: 'A Unit of Malar Study Circle Group',
  address: 'G Block, 16th Street, G1003, Anna Nagar West, Chennai – 600040',
  mapsShortUrl: 'https://maps.app.goo.gl/VunJuNQgMGfKeRAw7',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=G+Block,+16th+Street,+Anna+Nagar+West,+Chennai+600040&t=&z=16&ie=UTF8&iwloc=&output=embed',
  primaryPhone: '9042044311',
  secondaryPhone: '9486017253',
  whatsappNumber: '919042044311'
};

const ROOMS = [
  {
    id: '4-sharing',
    sharing: 4,
    label: '4 Sharing',
    price: 7000,
    badge: 'Most Popular',
    tagline: 'Best for Exam Aspirants & IT Professionals',
    spaceScore: 95,
    idealFor: 'Quiet study routine & maximum personal floor space',
    features: [
      'Individual cot, mattress & dedicated locker',
      'AC & Non-AC configurations available',
      'Extra study-desk space & low room density',
      'High-speed Wi-Fi & 24/7 RO drinking water'
    ]
  },
  {
    id: '6-sharing',
    sharing: 6,
    label: '6 Sharing',
    price: 6500,
    badge: 'Balanced Choice',
    tagline: 'Ideal mix of comfort and monthly savings',
    spaceScore: 80,
    idealFor: 'College students & early-career professionals',
    features: [
      'Well-ventilated spacious room layout',
      'AC & Non-AC configurations available',
      'Personal storage cupboard & power socket',
      'Daily housekeeping & high-speed Wi-Fi'
    ]
  },
  {
    id: '7-sharing',
    sharing: 7,
    label: '7 Sharing',
    price: 6000,
    badge: 'Smart Value',
    tagline: 'Budget-smart stay in prime Anna Nagar West',
    spaceScore: 70,
    idealFor: 'Long-term coaching & semester stays',
    features: [
      'Organized 7-bed layout with clear aisle space',
      'AC & Non-AC configurations available',
      'Dedicated storage & charging point per bed',
      'Full access to Wi-Fi, RO water & security'
    ]
  },
  {
    id: '8-sharing',
    sharing: 8,
    label: '8 Sharing',
    price: 5500,
    badge: 'Most Affordable',
    tagline: 'Lowest rent in G Block without cutting essentials',
    spaceScore: 62,
    idealFor: 'Budget-focused students & exam preparation',
    features: [
      'Entry-level ₹5,500/month transparent pricing',
      'AC & Non-AC configurations available',
      'Clean, newly opened & well-maintained interiors',
      'Full access to Wi-Fi, RO water & security'
    ]
  }
];

const AMENITIES = [
  {
    icon: BedDouble,
    title: 'Spacious, Newly Opened Rooms',
    desc: 'Fresh interiors, proper ventilation, and structured bed spacing with regular housekeeping.'
  },
  {
    icon: Wind,
    title: 'AC & Non-AC Options',
    desc: 'Choose between air-conditioned comfort or well-ventilated non-AC rooms across sharing tiers.'
  },
  {
    icon: Wifi,
    title: 'High-Speed Wi-Fi',
    desc: 'Reliable broadband suitable for online classes, remote work calls, and daily study.'
  },
  {
    icon: Droplets,
    title: 'RO Drinking Water',
    desc: 'Purified RO drinking water available round the clock on the premises.'
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Disciplined Premises',
    desc: 'Managed residential environment in a calm Anna Nagar West street with accountable management.'
  },
  {
    icon: MapPin,
    title: 'Prime Anna Nagar West Address',
    desc: 'G Block, 16th Street—quick access to coaching hubs, bus stops, eateries, and metro.'
  }
];

const FAQS = [
  {
    q: 'What are the exact monthly rents for each sharing option?',
    a: 'Monthly rent is ₹7,000 for 4 Sharing, ₹6,500 for 6 Sharing, ₹6,000 for 7 Sharing, and ₹5,500 for 8 Sharing. Contact us on 9042044311 for AC vs Non-AC availability and current bed openings.'
  },
  {
    q: 'Can I visit the hostel in person before booking a bed?',
    a: 'Yes. We encourage walk-in visits at G Block, 16th Street, G1003, Anna Nagar West. Use the "Schedule Visit" button or call 9042044311 / 9486017253 before arriving so we can show you available rooms.'
  },
  {
    q: 'Is the environment suitable for UPSC / TNPSC and working professionals?',
    a: 'Yes. Aaran Elite is a unit of the Malar Study Circle Group, so the premises are maintained with a disciplined, study-friendly atmosphere suited for exam aspirants, students, and working professionals.'
  },
  {
    q: 'How close is the hostel to transport and daily essentials?',
    a: 'Located in G Block, Anna Nagar West (600040), you get easy access to Anna Nagar coaching centers, local mess options, pharmacies, supermarkets, MTC bus routes, and Anna Nagar Metro connectivity.'
  }
];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState(ROOMS[0]);
  const [roomType, setRoomType] = useState('Non-AC');
  const [showCompare, setShowCompare] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  // Booking form state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestRole, setGuestRole] = useState('Exam Aspirant');
  const [moveInDate, setMoveInDate] = useState('');

  const buildWhatsAppUrl = (customText) => {
    const text =
      customText ||
      `Hi Aaran Elite Men's Hostel, I'm interested in the ${selectedRoom.label} (${roomType}) room at ₹${selectedRoom.price.toLocaleString(
        'en-IN'
      )}/month. Please share bed availability and visit timings.`;
    return `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const message = `Hello Aaran Elite Men's Hostel,
Name: ${guestName || 'Not provided'}
Phone: ${guestPhone || 'Not provided'}
Profile: ${guestRole}
Preferred Room: ${selectedRoom.label} (${roomType}) - ₹${selectedRoom.price.toLocaleString('en-IN')}/mo
Expected Move-in: ${moveInDate || 'Flexible'}

I would like to schedule a visit / check bed availability.`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setBookingModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 pb-20 md:pb-0">
      {/* Top Announcement Strip */}
      <div className="bg-[#0F4C5C] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            Newly Opened in Anna Nagar West • Direct Management (Zero Brokerage)
          </span>
          <a
            href={`tel:${HOSTEL_INFO.primaryPhone}`}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {HOSTEL_INFO.primaryPhone} / {HOSTEL_INFO.secondaryPhone}
          </a>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group" aria-label="Aaran Elite Men's Hostel Home">
            <div className="w-10 h-10 rounded-xl bg-[#0F4C5C] flex items-center justify-center text-white shadow-sm group-hover:bg-[#0B3B47] transition-colors">
              <Building2 className="w-5 h-5 text-amber-300" />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-extrabold text-base sm:text-lg tracking-tight text-slate-900">
                AARAN <span className="text-[#0F4C5C]">ELITE</span>
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Men&apos;s Hostel • Anna Nagar West
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Primary Navigation">
            <a href="#rooms" className="hover:text-[#0F4C5C] transition-colors">Rooms &amp; Rent</a>
            <a href="#amenities" className="hover:text-[#0F4C5C] transition-colors">Amenities</a>
            <a href="#location" className="hover:text-[#0F4C5C] transition-colors">Location &amp; Map</a>
            <a href="#faq" className="hover:text-[#0F4C5C] transition-colors">FAQs</a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${HOSTEL_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#0F4C5C] px-3 py-2 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0F4C5C]" />
              {HOSTEL_INFO.primaryPhone}
            </a>
            <button
              onClick={() => setBookingModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#0F4C5C] hover:bg-[#0B3B47] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
            >
              Schedule Visit
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
            <a href="#rooms" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5">Rooms &amp; Pricing</a>
            <a href="#amenities" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5">Amenities</a>
            <a href="#location" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5">Location &amp; Map</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5">FAQs</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setBookingModalOpen(true);
              }}
              className="w-full bg-[#0F4C5C] text-white font-semibold py-2.5 rounded-xl text-sm"
            >
              Schedule a Free Visit
            </button>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-slate-200/80 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                A Unit of Malar Study Circle Group
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Clean, Quiet &amp; Affordable Men&apos;s Hostel in{' '}
                <span className="text-[#0F4C5C]">Anna Nagar West.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                A comfortable space built for focus and daily convenience. Transparent monthly rent starting at{' '}
                <strong className="text-slate-900 font-semibold">₹5,500/month</strong>—ideal for{' '}
                <strong className="text-slate-900 font-semibold">UPSC/TNPSC aspirants, college students, and IT professionals.</strong>
              </p>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                <div className="flex items-center gap-2.5 bg-[#FAFAF9] border border-slate-200/80 rounded-xl p-3">
                  <ShieldCheck className="w-5 h-5 text-[#0F4C5C] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">Zero Brokerage</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#FAFAF9] border border-slate-200/80 rounded-xl p-3">
                  <Wifi className="w-5 h-5 text-[#0F4C5C] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">High-Speed Wi-Fi</span>
                </div>
                <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 bg-[#FAFAF9] border border-slate-200/80 rounded-xl p-3">
                  <MapPin className="w-5 h-5 text-[#0F4C5C] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">G Block, 600040</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 bg-[#0F4C5C] hover:bg-[#0B3B47] text-white font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all text-sm sm:text-base"
                >
                  Explore Room Options
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={HOSTEL_INFO.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-5 py-3.5 rounded-xl transition-all text-sm sm:text-base"
                >
                  <MapPin className="w-4 h-4 text-[#0F4C5C]" />
                  View on Google Maps
                </a>
              </div>
            </div>

            {/* Right Interactive Room Quick-Finder Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-lg shadow-slate-200/60">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="font-display font-bold text-lg text-slate-900">Quick Room Finder</h2>
                    <p className="text-xs text-slate-500">Pick your sharing preference to check rent</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                    Beds Open
                  </span>
                </div>

                {/* Sharing Selector Pills */}
                <div className="mt-5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    1. Select Sharing Type
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ROOMS.map((room) => {
                      const active = selectedRoom.id === room.id;
                      return (
                        <button
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white shadow-sm'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display font-bold text-sm">{room.label}</span>
                            <Users className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                          </div>
                          <div className={`text-xs mt-1 font-medium ${active ? 'text-slate-200' : 'text-slate-500'}`}>
                            ₹{room.price.toLocaleString('en-IN')}/mo
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* AC / Non-AC Toggle */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    2. Room Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-200/70 p-1 rounded-xl">
                    {['Non-AC', 'AC'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setRoomType(type)}
                        className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                          roomType === type
                            ? 'bg-white text-[#0F4C5C] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {type} Room
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Price Summary */}
                <div className="mt-5 p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      {selectedRoom.label} • {roomType}
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-display text-2xl font-extrabold text-slate-900">
                        ₹{selectedRoom.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-slate-500">/ month</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {selectedRoom.badge}
                    </span>
                  </div>
                </div>

                {/* Instant Actions */}
                <div className="mt-4 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0F4C5C] hover:bg-[#0B3B47] text-white font-semibold py-3.5 px-4 rounded-xl transition-all text-sm shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-amber-300" />
                    Check {selectedRoom.label} Availability on WhatsApp
                  </a>
                  <button
                    onClick={() => setBookingModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold py-3 px-4 rounded-xl transition-all text-sm cursor-pointer"
                  >
                    Book a Free In-Person Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHO IT'S BUILT FOR */}
        <section className="py-12 border-b border-slate-200/80 bg-[#FAFAF9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  icon: BookOpen,
                  title: 'Competitive Exam Aspirants',
                  desc: 'Backed by Malar Study Circle Group—a quiet, distraction-free routine near Anna Nagar coaching centers.'
                },
                {
                  icon: Briefcase,
                  title: 'Working Professionals',
                  desc: 'Dependable Wi-Fi, clean rooms, and straightforward commuting across Anna Nagar, Ambattur, and central Chennai.'
                },
                {
                  icon: GraduationCap,
                  title: 'College Students',
                  desc: 'Safe residential block with transparent monthly pricing starting at ₹5,500 and zero broker fees.'
                }
              ].map((item, idx) => (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="bg-white border border-slate-200/90 rounded-2xl p-5 h-full">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-[#0F4C5C] mb-3.5">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ROOM SHARING OPTIONS & COMPARISON */}
        <section id="rooms" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C5C]">
                    Transparent Pricing
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">
                    Choose Your Room Sharing
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
                    Four structured sharing options designed for every budget—all inside our newly opened G Block property.
                  </p>
                </div>
                <button
                  onClick={() => setShowCompare(!showCompare)}
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl border border-slate-300 bg-[#FAFAF9] hover:bg-slate-100 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
                >
                  {showCompare ? 'Hide Comparison Table' : 'Compare All 4 Options'}
                  {showCompare ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </Reveal>

            {/* 4 Room Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ROOMS.map((room, idx) => {
                const isSelected = selectedRoom.id === room.id;
                return (
                  <Reveal key={room.id} delay={idx * 80}>
                    <article
                      className={`rounded-2xl border p-5 flex flex-col justify-between h-full transition-all ${
                        isSelected
                          ? 'border-[#0F4C5C] bg-[#FAFAF9] ring-2 ring-[#0F4C5C]/15 shadow-md'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                            {room.badge}
                          </span>
                          <span className="text-xs font-semibold text-[#0F4C5C]">AC / Non-AC</span>
                        </div>

                        <h3 className="font-display text-xl font-extrabold text-slate-900">{room.label}</h3>
                        <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{room.tagline}</p>

                        <div className="mt-4 pb-4 border-b border-slate-200">
                          <span className="font-display text-3xl font-extrabold text-slate-900">
                            ₹{room.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-medium text-slate-500"> / month</span>
                        </div>

                        {/* Visual Space Meter */}
                        <div className="mt-4">
                          <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
                            <span>Personal Space Index</span>
                            <span className="text-slate-800">{room.spaceScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0F4C5C] rounded-full"
                              style={{ width: `${room.spaceScore}%` }}
                            />
                          </div>
                        </div>

                        <ul className="mt-4 space-y-2.5">
                          {room.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-2">
                        <button
                          onClick={() => {
                            setSelectedRoom(room);
                            setBookingModalOpen(true);
                          }}
                          className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#0F4C5C] hover:bg-[#0B3B47] text-white'
                              : 'bg-slate-900 hover:bg-[#0F4C5C] text-white'
                          }`}
                        >
                          Enquire {room.label}
                        </button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Expandable Side-by-Side Comparison Table */}
            {showCompare && (
              <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-3.5 px-4 font-display font-bold">Sharing Tier</th>
                      <th className="py-3.5 px-4 font-display font-bold">Monthly Rent</th>
                      <th className="py-3.5 px-4 font-display font-bold">AC / Non-AC</th>
                      <th className="py-3.5 px-4 font-display font-bold">Wi-Fi &amp; RO Water</th>
                      <th className="py-3.5 px-4 font-display font-bold">Best Suited For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {ROOMS.map((room) => (
                      <tr key={room.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{room.label}</td>
                        <td className="py-3.5 px-4 font-bold text-[#0F4C5C]">
                          ₹{room.price.toLocaleString('en-IN')} / mo
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">Both Available</td>
                        <td className="py-3.5 px-4 text-emerald-700 font-medium">Included</td>
                        <td className="py-3.5 px-4 text-slate-600">{room.idealFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* AMENITIES SECTION */}
        <section id="amenities" className="py-16 sm:py-20 bg-[#FAFAF9] border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="max-w-2xl mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C5C]">
                  Everyday Essentials
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">
                  Everything You Need, Maintained Daily
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  No gimmicks—just clean rooms, reliable connectivity, safe drinking water, and responsive management.
                </p>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {AMENITIES.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="bg-white border border-slate-200/90 rounded-2xl p-6 h-full hover:border-[#0F4C5C]/40 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-[#0F4C5C] mb-4">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION & LIVE GOOGLE MAP */}
        <section id="location" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Address & Contact Card */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAFAF9] border border-slate-200 rounded-2xl p-6 sm:p-7">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C5C]">
                    Prime Connectivity
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1.5">
                    Located in Anna Nagar West
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Peaceful residential street with fast access to major coaching academies, bus routes, and daily amenities.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-500">Exact Address</p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">{HOSTEL_INFO.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-500">Direct Contact</p>
                        <div className="flex flex-wrap gap-3 mt-1">
                          <a
                            href={`tel:${HOSTEL_INFO.primaryPhone}`}
                            className="text-sm font-bold text-[#0F4C5C] hover:underline"
                          >
                            {HOSTEL_INFO.primaryPhone}
                          </a>
                          <span className="text-slate-300">|</span>
                          <a
                            href={`tel:${HOSTEL_INFO.secondaryPhone}`}
                            className="text-sm font-bold text-[#0F4C5C] hover:underline"
                          >
                            {HOSTEL_INFO.secondaryPhone}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-500">Walk-In Visits</p>
                        <p className="text-sm font-medium text-slate-700 mt-0.5">
                          Open Daily • Call ahead to confirm available beds
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                  <a
                    href={HOSTEL_INFO.mapsShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0F4C5C] hover:bg-[#0B3B47] text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${HOSTEL_INFO.primaryPhone}`}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0F4C5C]" />
                    Call Now
                  </a>
                </div>
              </div>

              {/* Embedded Interactive Google Map */}
              <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                <iframe
                  title="Aaran Elite Men's Hostel Location Map - Anna Nagar West, Chennai"
                  src={HOSTEL_INFO.mapsEmbedUrl}
                  className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="py-16 sm:py-20 bg-[#FAFAF9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0F4C5C]">
                  Common Questions
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1.5">
                  Frequently Asked Questions
                </h2>
              </div>
            </Reveal>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-slate-900">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#0F4C5C] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* SEO NAP FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display font-extrabold text-white text-lg">AARAN ELITE MEN&apos;S HOSTEL</h3>
            <p className="text-xs font-semibold text-amber-400 mt-1">{HOSTEL_INFO.group}</p>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              A comfortable space and disciplined living environment for students, working professionals, and competitive exam aspirants in Anna Nagar West.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">
              Room Tariffs
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {ROOMS.map((r) => (
                <li key={r.id} className="flex justify-between max-w-[220px]">
                  <span>{r.label}</span>
                  <span className="font-semibold text-white">₹{r.price.toLocaleString('en-IN')}/mo</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">
              Address &amp; Contact
            </h4>
            <address className="not-italic text-sm text-slate-400 space-y-2">
              <p>{HOSTEL_INFO.address}</p>
              <p>
                Phone:{' '}
                <a href={`tel:${HOSTEL_INFO.primaryPhone}`} className="text-white hover:text-amber-300">
                  {HOSTEL_INFO.primaryPhone}
                </a>
                ,{' '}
                <a href={`tel:${HOSTEL_INFO.secondaryPhone}`} className="text-white hover:text-amber-300">
                  {HOSTEL_INFO.secondaryPhone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Aaran Elite Men&apos;s Hostel. All rights reserved.</span>
          <span>Anna Nagar West, Chennai – 600040</span>
        </div>
      </footer>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-slate-200 px-3 py-2.5 flex gap-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <a
          href={`tel:${HOSTEL_INFO.primaryPhone}`}
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm"
        >
          <Phone className="w-4 h-4 text-[#0F4C5C]" />
          Call Now
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0F4C5C] text-white font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4 text-amber-300" />
          WhatsApp
        </a>
      </div>

      {/* SCHEDULE VISIT MODAL */}
      {bookingModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 id="modal-title" className="font-display font-extrabold text-lg text-slate-900">
                  Schedule a Free Hostel Visit
                </h3>
                <p className="text-xs text-slate-500">
                  Selected: {selectedRoom.label} ({roomType}) — ₹{selectedRoom.price.toLocaleString('en-IN')}/mo
                </p>
              </div>
              <button
                onClick={() => setBookingModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0F4C5C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0F4C5C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">I am a</label>
                  <select
                    value={guestRole}
                    onChange={(e) => setGuestRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0F4C5C]"
                  >
                    <option>Exam Aspirant</option>
                    <option>Working Professional</option>
                    <option>College Student</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Move-in Date</label>
                  <input
                    type="date"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0F4C5C]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0F4C5C] hover:bg-[#0B3B47] text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-amber-300" />
                Send Details on WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}