"use client";

import Image from "next/image";
import {
  Anchor,
  BadgeCheck,
  Banknote,
  ChevronRight,
  Clock3,
  CreditCard,
  Facebook,
  Fish,
  Instagram,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Truck,
  Waves
} from "lucide-react";
import { motion } from "framer-motion";

const whatsappNumber = "919840605799";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi Fishly, I want to order fresh fish today."
)}`;
const whatsappOrdersHref =
  "https://wa.me/919840605799?text=Hi%20Fishly,%20I%20would%20like%20to%20order%20fresh%20fish%20today.%20Please%20share%20available%20fish%20varieties%20and%20prices.";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const trustBadges = [
  "Fresh Catch",
  "Same Day Delivery",
  "Cleaned Hygienically",
  "Cash on Delivery Available",
  "UPI Accepted",
  "Freshness Guaranteed"
];

const heroShowcaseBadges = [
  {
    icon: Banknote,
    label: "Cash on Delivery Available"
  },
  {
    icon: CreditCard,
    label: "UPI Accepted"
  },
  {
    icon: ShieldCheck,
    label: "Freshness Guaranteed"
  }
];

const features = [
  {
    icon: Anchor,
    title: "Kasimedu Direct",
    text: "Fresh sea fish sourced directly from trusted harbour vendors."
  },
  {
    icon: BadgeCheck,
    title: "Premium Quality",
    text: "Carefully selected cuts for taste, texture, and freshness."
  },
  {
    icon: Sparkles,
    title: "Affordable Pricing",
    text: "Premium seafood made practical for everyday home cooking."
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Cleaning",
    text: "Cleaned, cut, and packed with disciplined food-safe handling."
  },
  {
    icon: Waves,
    title: "Fresh Daily Stock",
    text: "Daily availability focused on quality, not stale inventory."
  },
  {
    icon: Truck,
    title: "Fast Local Delivery",
    text: "Quick doorstep delivery across selected Chennai neighborhoods."
  }
];

const fishItems = [
  {
    name: "Vanjiram Fish",
    text: "Firm, premium seer fish steaks for signature South Indian meals.",
    price: "Starting price on WhatsApp",
    image: "/fish/vanjiram.jpg"
  },
  {
    name: "Sheela Fish",
    text: "Fresh, flavorful cuts ideal for fry, curry, and weekend specials.",
    price: "Starting price on WhatsApp",
    image: "/fish/sheela.jpg"
  },
  {
    name: "Sankara Fish",
    text: "Bright, tender fish with clean ocean freshness in every order.",
    price: "Starting price on WhatsApp",
    image: "/fish/sankara.jpg"
  },
  {
    name: "Paarai Fish",
    text: "Popular local favorite, selected fresh and prepared on request.",
    price: "Starting price on WhatsApp",
    image: "/fish/paarai.jpg"
  }
];

const guarantee = [
  "Daily fresh sourcing from Kasimedu harbour",
  "Hygienic cutting and cleaning before packing",
  "Ice box freshness maintenance during handling",
  "Quality inspection before every delivery"
];

const areas = ["Porur", "Kolapakkam", "Moulivakkam", "Valasaravakkam", "Manapakkam"];

const testimonials = [
  {
    name: "R. Meenakshi",
    area: "Porur",
    quote:
      "The Vanjiram was very fresh and neatly cleaned. Delivery came on time, and the taste was excellent."
  },
  {
    name: "Arun Prakash",
    area: "Valasaravakkam",
    quote:
      "Good quality fish without the usual market hassle. The WhatsApp ordering was quick and clear."
  },
  {
    name: "S. Kavitha",
    area: "Manapakkam",
    quote:
      "Fresh smell, clean packing, and perfect cuts for curry. Fishly feels reliable for weekly orders."
  }
];

function WhatsAppButton({
  className = "",
  children = "Order Fresh Fish on WhatsApp"
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappHref}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-aqua-500 px-6 py-3 text-sm font-extrabold text-ocean-950 shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-aqua-400 focus:outline-none focus:ring-4 focus:ring-aqua-300/40 ${className}`}
      aria-label="Order fresh fish on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span>{children}</span>
    </a>
  );
}

function FishlyLogo() {
  return (
    <span className="flex items-center gap-3" aria-label="Fishly logo">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/94 shadow-glow ring-1 ring-aqua-300/30 backdrop-blur">
        <svg
          viewBox="0 0 64 64"
          className="h-9 w-9"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fishly-mark" x1="8" x2="56" y1="14" y2="50">
              <stop offset="0%" stopColor="#062338" />
              <stop offset="52%" stopColor="#20d0c4" />
              <stop offset="100%" stopColor="#07304a" />
            </linearGradient>
          </defs>
          <path
            d="M10 34c8-13 20-13 32 0 5 5 9 7 13 6-2 7-10 10-18 5-5-3-9-8-14-12-6-5-11-5-13 1Z"
            fill="url(#fishly-mark)"
          />
          <path
            d="M54 30c-8 13-20 13-32 0-5-5-9-7-13-6 2-7 10-10 18-5 5 3 9 8 14 12 6 5 11 5 13-1Z"
            fill="url(#fishly-mark)"
            opacity="0.92"
          />
          <path d="M14 24l-6-5 2 10Z" fill="#20d0c4" />
          <path d="M50 40l6 5-2-10Z" fill="#062338" />
          <circle cx="19" cy="26" r="1.5" fill="#ffffff" />
          <circle cx="45" cy="38" r="1.5" fill="#ffffff" />
          <path
            d="M16 32c9-10 21-10 32 0M48 32c-9 10-21 10-32 0"
            fill="none"
            stroke="#ffffff"
            strokeLinecap="round"
            strokeWidth="2.2"
            opacity="0.5"
          />
        </svg>
      </span>
      <span className="font-display text-2xl font-black tracking-normal text-white">
        Fishly
      </span>
    </span>
  );
}

function WhatsAppOrdersBadge() {
  return (
    <div className="flex items-center gap-2">
      <a
        href={whatsappOrdersHref}
        className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-aqua-300/40 bg-ocean-950/78 px-3.5 py-2 text-white shadow-glow backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-aqua-300 hover:bg-ocean-900/90 focus:outline-none focus:ring-4 focus:ring-aqua-300/35 sm:px-4"
        aria-label="Open WhatsApp orders for Fishly"
      >
        <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition duration-300 group-hover:scale-105">
          <svg
            viewBox="0 0 32 32"
            className="h-5 w-5"
            role="img"
            aria-label="WhatsApp"
          >
            <path
              fill="currentColor"
              d="M16.04 3.2A12.72 12.72 0 0 0 5.25 22.65L4 29l6.5-1.7A12.7 12.7 0 1 0 16.04 3.2Zm0 22.85c-1.9 0-3.75-.52-5.36-1.5l-.38-.22-3.86 1.01 1.03-3.76-.25-.4A10.13 10.13 0 1 1 16.04 26.05Zm5.56-7.6c-.3-.15-1.79-.88-2.07-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.52s1.08 2.93 1.23 3.13c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.79-.73 2.04-1.43.25-.7.25-1.31.18-1.43-.08-.13-.28-.2-.58-.35Z"
            />
          </svg>
        </span>
        <span className="leading-tight">
          <span className="block text-[0.64rem] font-black uppercase tracking-[0.16em] text-aqua-300 sm:text-[0.68rem]">
            WhatsApp Orders
          </span>
          <span className="block text-sm font-black tracking-normal text-white sm:text-base">
            9840605799
          </span>
        </span>
      </a>
      <a
        href="tel:+919840605799"
        className="hidden min-h-10 items-center rounded-full border border-white/16 bg-white/10 px-3 text-xs font-black text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/16 focus:outline-none focus:ring-4 focus:ring-aqua-300/30 sm:inline-flex"
        aria-label="Call Fishly at 9840605799"
      >
        Call
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-silver-100 pb-20 text-ocean-950 md:pb-0">
      <FloatingActions />
      <Hero />
      <WhyChoose />
      <BestSellers />
      <FreshnessGuarantee />
      <DeliveryAreas />
      <DeliveryTimings />
      <Testimonials />
      <GoogleReviews />
      <FinalCta />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[92svh] overflow-hidden bg-ocean-radial text-white">
      <Image
        src="https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=2200&q=88"
        alt="Premium fresh sea fish displayed on ice"
        fill
        priority
        className="object-cover opacity-55 saturate-125 contrast-110"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-950/92 via-ocean-950/76 to-ocean-800/68" />
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/38 to-transparent" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#" aria-label="Fishly home">
          <FishlyLogo />
        </a>
        <div className="flex items-center gap-3">
          <WhatsAppButton className="hidden md:inline-flex" />
          <WhatsAppOrdersBadge />
        </div>
      </nav>

      <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-24 md:pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-aqua-300 backdrop-blur">
            <Waves className="h-4 w-4" />
            Chennai fresh sea fish delivery
          </div>
          <h1 className="font-display text-5xl font-black leading-[0.96] tracking-normal text-balance sm:text-6xl lg:text-7xl">
            Fresh Premium Sea Fish Delivered to Your Doorstep
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-silver-200 md:text-xl">
            Directly sourced from Kasimedu harbour with premium quality at
            affordable prices.
          </p>
          <div className="mt-6 max-w-2xl rounded-3xl border border-aqua-300/24 bg-ocean-950/48 p-4 shadow-premium backdrop-blur">
            <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-aqua-300">
              <MapPin className="h-4 w-4" />
              Currently Serving:
            </div>
            <div className="flex flex-wrap gap-2">
              {areas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/10 px-3 py-2 text-xs font-extrabold text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-aqua-300" />
                  {area}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm font-bold leading-6 text-silver-200">
              Porur • Kolapakkam • Moulivakkam • Valasaravakkam • Manapakkam
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton className="w-full sm:w-auto" />
            <a
              href="#best-sellers"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white/90 backdrop-blur transition hover:bg-white/10"
            >
              View Best Sellers
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="glass rounded-2xl px-4 py-3 text-sm font-bold text-white"
              >
                <ShieldCheck className="mb-2 h-5 w-5 text-aqua-300" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="glass relative min-h-[330px] overflow-hidden rounded-[2rem] p-4 md:min-h-[500px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=1400&q=88"
            alt="Premium fresh seafood display"
            fill
            className="object-cover saturate-125 contrast-110"
            sizes="(min-width: 768px) 46vw, 90vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/18 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 rounded-3xl border border-white/18 bg-ocean-950/70 p-5 backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-aqua-300">
              Today&apos;s Catch
            </p>
            <p className="mt-2 text-2xl font-black">Cleaned, packed, delivered fresh.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {heroShowcaseBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-aqua-300/24 bg-white/10 px-3 py-2 text-xs font-extrabold text-white shadow-[0_10px_30px_rgba(3,24,39,0.24)]"
                >
                  <badge.icon className="h-3.5 w-3.5 text-aqua-300" />
                  <span aria-hidden="true" className="text-aqua-300">
                    ✓
                  </span>
                  {badge.label}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-aqua-300/24 bg-ocean-950/72 p-4 shadow-[0_14px_40px_rgba(3,24,39,0.28)]">
              <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-aqua-300">
                <Clock3 className="h-4 w-4" />
                Delivery Timings
              </div>
              <p className="font-display text-lg font-black text-white">
                Monday – Sunday
              </p>
              <p className="mt-1 text-base font-extrabold text-silver-100">
                6:00 AM – 9:00 PM
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-aqua-500">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-black leading-tight text-ocean-950 md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-silver-500 md:text-lg">{text}</p>
    </motion.div>
  );
}

function WhyChoose() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why choose Fishly"
          title="Premium seafood, handled with care from harbour to home."
          text="A cleaner, faster way to buy trusted sea fish for everyday South Indian cooking."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="rounded-3xl border border-white bg-white p-6 shadow-premium"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-ocean-950 text-aqua-300">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-silver-500">{feature.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section id="best-sellers" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Best selling fish"
          title="Fresh local favorites, packed for your kitchen."
          text="Choose your fish, confirm availability on WhatsApp, and get it delivered fresh."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {fishItems.map((item, index) => (
            <motion.article
              key={item.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group overflow-hidden rounded-3xl border border-silver-200 bg-silver-100 shadow-premium"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.name} fresh fish`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-black">{item.name}</h3>
                <p className="mt-2 min-h-20 text-sm leading-6 text-silver-500">
                  {item.text}
                </p>
                <p className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-ocean-800">
                  {item.price}
                </p>
                <WhatsAppButton className="mt-4 w-full px-4" children="Order on WhatsApp" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FreshnessGuarantee() {
  return (
    <section className="bg-ocean-radial px-5 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="relative min-h-[420px] overflow-hidden rounded-[2rem]"
        >
          <Image
            src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1400&q=85"
            alt="Fresh fish maintained on ice"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 45vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/82 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/12 p-5 backdrop-blur">
            <Snowflake className="mb-3 h-7 w-7 text-aqua-300" />
            <p className="text-2xl font-black">Ice-box freshness, every order.</p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-aqua-300">
            Freshness guarantee
          </p>
          <h2 className="font-display text-4xl font-black leading-tight md:text-5xl">
            Built for trust before the fish reaches your doorstep.
          </h2>
          <p className="mt-5 text-lg leading-8 text-silver-200">
            Fishly keeps the experience simple: fresh sourcing, hygienic cleaning,
            cold handling, and quality checks before delivery.
          </p>
          <div className="mt-8 grid gap-4">
            {guarantee.map((item) => (
              <div
                key={item}
                className="glass flex items-start gap-4 rounded-3xl p-5"
              >
                <PackageCheck className="mt-1 h-6 w-6 flex-none text-aqua-300" />
                <p className="font-bold leading-7">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DeliveryAreas() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-white p-6 shadow-premium md:p-10">
        <SectionHeader
          eyebrow="Delivery areas"
          title="Fast fresh fish delivery across selected Chennai locations."
          text="Currently serving key neighborhoods with focused local delivery coverage."
        />
        <div className="flex flex-wrap justify-center gap-3">
          {areas.map((area) => (
            <div
              key={area}
              className="inline-flex items-center gap-2 rounded-full border border-silver-200 bg-silver-100 px-5 py-3 text-sm font-extrabold text-ocean-800"
            >
              <MapPin className="h-4 w-4 text-aqua-500" />
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeliveryTimings() {
  return (
    <section className="bg-white px-5 py-16 md:px-8 md:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-silver-200 bg-ocean-radial p-1 shadow-premium"
      >
        <div className="rounded-[1.8rem] border border-white/18 bg-ocean-950/74 p-6 text-center text-white backdrop-blur md:p-10">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-aqua-500 text-ocean-950 shadow-glow">
            <Clock3 className="h-7 w-7" />
          </div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-aqua-300">
            Delivery Timings
          </p>
          <h2 className="mt-4 font-display text-3xl font-black md:text-5xl">
            Monday - Sunday
          </h2>
          <p className="mt-3 text-2xl font-extrabold text-silver-100 md:text-3xl">
            6:00 AM - 9:00 PM
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Customer love"
          title="Trusted by Chennai families who care about freshness."
          text="Simple ordering, clean packing, and fish that tastes like it came from the coast today."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="rounded-3xl border border-silver-200 bg-silver-100 p-6 shadow-premium"
            >
              <div className="mb-5 flex gap-1 text-aqua-500">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="leading-7 text-ocean-800">&quot;{testimonial.quote}&quot;</p>
              <div className="mt-6 border-t border-silver-200 pt-5">
                <p className="font-display text-lg font-black">{testimonial.name}</p>
                <p className="text-sm font-bold text-silver-500">{testimonial.area}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoogleReviews() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-[2rem] border border-silver-200 bg-white shadow-premium"
        >
          <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-ocean-radial p-6 text-white md:p-10">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-aqua-300">
                Google Reviews
              </p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight md:text-5xl">
                Coming Soon - Customer Reviews
              </h2>
              <p className="mt-5 leading-7 text-silver-200">
                This space is ready for verified customer ratings, review snippets,
                and Google profile links as Fishly grows.
              </p>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-3 md:p-10">
              {["Rating", "Review", "Google Link"].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-silver-200 bg-silver-100 p-5"
                >
                  <div className="mb-4 h-10 w-10 rounded-2xl bg-ocean-950/10" />
                  <p className="font-display text-lg font-black text-ocean-950">
                    {item}
                  </p>
                  <div className="mt-4 space-y-2">
                    <div className="h-2 rounded-full bg-silver-200" />
                    <div className="h-2 w-2/3 rounded-full bg-silver-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ocean-950 px-5 py-20 text-white md:px-8 md:py-28">
      <Image
        src="https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?auto=format&fit=crop&w=2200&q=85"
        alt="Premium seafood background"
        fill
        className="object-cover opacity-30"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ocean-950 via-ocean-950/82 to-ocean-900/60" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-aqua-300">
          Order today
        </p>
        <h2 className="font-display text-4xl font-black leading-tight md:text-6xl">
          Ready for Fresh Premium Seafood at Home?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-silver-200">
          Message Fishly on WhatsApp to check today&apos;s fresh catch, pricing,
          and delivery availability.
        </p>
        <WhatsAppButton className="mt-8 w-full sm:w-auto" />
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ocean-950 px-5 py-10 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
              <Fish className="h-6 w-6 text-aqua-300" />
            </span>
            <span className="font-display text-2xl font-extrabold">Fishly</span>
          </div>
          <p className="mt-4 max-w-sm leading-7 text-silver-300">
            Premium fresh sea fish delivery in Chennai, sourced from Kasimedu
            harbour and delivered with care.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-aqua-300">Contact</h3>
          <a href={whatsappHref} className="mt-3 block text-silver-200">
            +91 9840605799
          </a>
        </div>
        <div>
          <h3 className="font-bold text-aqua-300">Delivery Timing</h3>
          <p className="mt-3 flex items-center gap-2 text-silver-200">
            <Clock3 className="h-4 w-4" />
            Daily fresh slots
          </p>
        </div>
        <div>
          <h3 className="font-bold text-aqua-300">Social</h3>
          <div className="mt-3 flex gap-3">
            <a
              href="#"
              aria-label="Fishly Instagram"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-silver-200"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Fishly Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-silver-200"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-silver-500 md:flex-row md:items-center md:justify-between">
        <p>Service locations: Porur, Kolapakkam, Moulivakkam, Valasaravakkam, Manapakkam.</p>
        <p>© {new Date().getFullYear()} Fishly. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <>
      <a
        href={whatsappHref}
        aria-label="Chat with Fishly on WhatsApp"
        className="fixed bottom-24 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:-translate-y-1 md:bottom-8"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-ocean-950/92 p-3 backdrop-blur md:hidden">
        <WhatsAppButton className="w-full" />
      </div>
    </>
  );
}
