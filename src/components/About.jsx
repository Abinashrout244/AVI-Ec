import React, { useState, useEffect } from "react";
import HeroBanner from "../components/HeroBanner";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  Award,
  Layers,
  Tag,
  Zap,
} from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
  { num: 60000, suffix: "+", label: "Happy Customers" },
  { num: 500, suffix: "+", label: "Partner Brands" },
  { num: 3, suffix: "M+", label: "Orders Delivered" },
  { num: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
];

const values = [
  {
    Icon: Award,
    title: "Curated Quality",
    desc: "Every piece passes through a strict quality check before listing. We partner only with verified brands.",
    accent: "#c4a1f5",
  },
  {
    Icon: Layers,
    title: "Customer First",
    desc: "Your satisfaction drives every decision we make — from shipping speed to effortless returns.",
    accent: "#d9b55f",
  },
  {
    Icon: Tag,
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprise charges. The price you see in INR is the price you pay.",
    accent: "#c4a1f5",
  },
  {
    Icon: Zap,
    title: "Fast Delivery",
    desc: "Same-day dispatch in major cities and express shipping nationwide — because time matters.",
    accent: "#d9b55f",
  },
];

const team = [
  {
    name: "Aryan Verma",
    role: "Founder & CEO",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "We built AVI Store to make curated fashion and everyday essentials accessible to everyone.",
  },
  {
    name: "Sneha Patel",
    role: "Head of Curation",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Each look is hand-picked to tell a story of silhouette, quality, and modern style.",
  },
  {
    name: "Rohit Das",
    role: "Chief of Logistics",
    img: "https://randomuser.me/api/portraits/men/61.jpg",
    quote:
      "Getting your order to your doorstep fast and safely is my personal mission.",
  },
];

const timeline = [
  {
    year: "2021",
    event: "AVI Store founded in Bangalore with 50 curated pieces.",
  },
  {
    year: "2022",
    event: "Crossed 10,000 customers and launched mobile experience.",
  },
  { year: "2023", event: "Expanded to 500+ brands and 3 fulfilment centres." },
  {
    year: "2024",
    event: "3M+ orders delivered — India's fastest growing store.",
  },
  {
    year: "2026",
    event: "Launched the interactive Runway Try-The-Look showroom.",
  },
];

const ABOUT_IMAGES = {
  primary:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  secondary:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
};

const TAB_DATA = {
  story:
    "Founded in 2021 by a team of design and retail specialists, AVI Store evolved from an exclusive micro-boutique into India's fastest-growing destination for authentic lifestyle goods, delivering to more than 3 million households nationwide.",
  mission:
    "Our mission is to democratize fine craftsmanship—combining certified authenticity, transparent direct-to-consumer pricing, and lightning-fast fulfillment so you never have to settle for compromises.",
  vision:
    "We envision a connected editorial showroom where discovering limited sneakers, apparel, and curated looks is effortless, backed by relentless attention to detail and care.",
};

// ── Reusable section header ───────────────────────────────────────────────────
const SectionHeader = ({ tag, title, italic, sub }) => (
  <div className="flex flex-col gap-3 text-center max-w-2xl mx-auto">
    <p className="text-[10px] uppercase tracking-[0.35em] font-medium text-[#c4a1f5]">
      — {tag}
    </p>
    <h2
      className={`${serif} text-4xl md:text-5xl font-normal text-white leading-tight tracking-[-0.02em]`}
    >
      {title}{" "}
      {italic && <span className="italic text-[#c4a1f5]">{italic}</span>}
    </h2>
    {sub && (
      <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{sub}</p>
    )}
  </div>
);

// ── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({ stat, i }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: i * 0.08, ease }}
      className="bg-[#150f1a] border border-white/[0.12] hover:border-[#c4a1f5]/50 p-7 flex flex-col items-center gap-2 text-center relative overflow-hidden transition-colors duration-300"
    >
      <p
        className={`${serif} text-4xl md:text-5xl font-normal text-[#d9b55f] tabular-nums`}
      >
        {inView ? (
          <CountUp
            end={stat.num}
            duration={2.2}
            decimals={stat.decimals || 0}
            suffix={stat.suffix}
          />
        ) : (
          `0${stat.suffix}`
        )}
      </p>
      <p className="text-white/50 text-[10px] font-medium uppercase tracking-[0.22em]">
        {stat.label}
      </p>
    </motion.div>
  );
};

// ── MAIN ─────────────────────────────────────────────────────────────────────
const About = () => {
  const [activeTab, setActiveTab] = useState("story");

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner title="About AVI Store" page="About" />

      {/* ── INTRO SECTION ── */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center overflow-hidden">
        {/* Left: Editorial Image Collage */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease }}
          className="lg:col-span-6 relative pb-10 sm:pb-12"
        >
          {/* Primary Flagship Image */}
          <div className="relative overflow-hidden border border-white/[0.12] bg-[#150f1a] group">
            <img
              src={ABOUT_IMAGES.primary}
              alt="AVI Store Interior & Flagship Curation"
              className="w-full object-cover aspect-[4/3] saturate-[0.88] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0910]/80 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-[#150f1a]/85 backdrop-blur-md border border-[#c4a1f5]/35 text-[9px] font-semibold text-[#c4a1f5] uppercase tracking-[0.22em]">
              <Sparkles size={11} />
              Curated Showroom
            </div>
          </div>

          {/* Overlapping Secondary Image */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 right-0 sm:-right-6 w-[46%] overflow-hidden border border-[#d9b55f]/40 bg-[#150f1a]"
          >
            <img
              src={ABOUT_IMAGES.secondary}
              alt="AVI Precision Product Selection"
              className="w-full object-cover aspect-square saturate-[0.9] hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0910]/50 to-transparent pointer-events-none" />
          </motion.div>

          {/* Floating Stat Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5, ease }}
            className="absolute -bottom-6 left-0 sm:-left-4 bg-[#150f1a] px-5 py-4 border border-white/[0.14] flex items-center gap-4 z-20"
          >
            <div className="text-center pr-4 border-r border-white/[0.12]">
              <p
                className={`${serif} text-3xl md:text-4xl text-[#d9b55f] leading-none`}
              >
                5+
              </p>
              <p className="text-white/45 text-[9px] font-medium uppercase tracking-[0.2em] mt-1">
                Years
              </p>
            </div>
            <div className="text-left text-xs leading-tight">
              <p className="font-medium text-white tracking-wide">Excellence</p>
              <p className="text-white/45 text-[11px] mt-0.5">
                3M+ Packages Sent
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Narrative & Mission */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease }}
          className="lg:col-span-6 flex flex-col gap-7"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#c4a1f5] font-medium mb-3">
              — Our Brand Heritage
            </p>
            <h2
              className={`${serif} text-4xl sm:text-5xl text-white leading-[1.05] font-normal tracking-[-0.02em]`}
            >
              Premium Shopping,{" "}
              <span className="italic text-[#c4a1f5]">Redefined.</span>
            </h2>
          </div>

          <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
            AVI Store was born from a singular proposition: exceptional design,
            uncompromising authenticity, and seamless service shouldn’t belong
            solely to luxury gatekeepers. We partner with over 500 hand-selected
            makers across footwear, apparel, and lifestyle—delivering flagship
            quality directly to your doorstep.
          </p>

          {/* Trust Points Mini-Grid */}
          <div className="grid grid-cols-2 gap-3 py-1">
            <div className="flex items-center gap-3 p-3.5 bg-[#150f1a] border border-white/[0.12]">
              <div className="p-2 border border-[#c4a1f5]/35 bg-[#c4a1f5]/10 text-[#c4a1f5]">
                <ShieldCheck size={16} />
              </div>
              <div className="text-xs">
                <p className="font-medium text-white">Direct Source</p>
                <p className="text-white/45 text-[11px]">Zero Middlemen</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 bg-[#150f1a] border border-white/[0.12]">
              <div className="p-2 border border-[#d9b55f]/35 bg-[#d9b55f]/10 text-[#d9b55f]">
                <Truck size={16} />
              </div>
              <div className="text-xs">
                <p className="font-medium text-white">Priority Dispatch</p>
                <p className="text-white/45 text-[11px]">Across 28 States</p>
              </div>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-1 p-1 border border-white/[0.12] bg-[#150f1a] w-fit">
            {["story", "mission", "vision"].map((tab) => {
              const isCurrent = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-5 py-2 text-[10px] uppercase tracking-[0.22em] font-semibold transition-colors duration-200 ${
                    isCurrent
                      ? "text-[#0d0910]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="about-active-tab"
                      className="absolute inset-0 bg-[#c4a1f5]"
                      transition={{
                        type: "spring",
                        bounce: 0.15,
                        duration: 0.45,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Tab Body */}
          <div className="min-h-[80px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-white/55 text-xs sm:text-sm leading-relaxed border-l border-[#c4a1f5] pl-4"
              >
                {TAB_DATA[activeTab]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* CTA Button */}
          <div>
            <Link to="/shop" className="inline-block">
              <button
                type="button"
                className="group flex items-center gap-3 px-8 py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] hover:bg-transparent hover:text-[#d9b55f] font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors duration-300"
              >
                <span>Explore Runway</span>
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} i={i} />
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          tag="Our Principles"
          title="What We Stand"
          italic="For."
          sub="Every decision at AVI Store is guided by these four core values."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {values.map((v, i) => {
            const Icon = v.Icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease }}
                className="bg-[#150f1a] border border-white/[0.12] hover:border-[#c4a1f5]/50 p-7 flex flex-col gap-5 group relative overflow-hidden transition-colors duration-300"
              >
                <div
                  className="size-11 border flex items-center justify-center"
                  style={{
                    borderColor: `${v.accent}55`,
                    backgroundColor: `${v.accent}14`,
                    color: v.accent,
                  }}
                >
                  <Icon size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-medium text-sm uppercase tracking-[0.14em] text-white mb-2">
                    {v.title}
                  </h3>
                  <p className="text-white/50 text-xs leading-relaxed">
                    {v.desc}
                  </p>
                </div>
                <div
                  className="mt-auto h-px w-8 group-hover:w-full transition-all duration-500"
                  style={{ backgroundColor: v.accent }}
                />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader tag="Our Journey" title="Built Year by" italic="Year." />
        <div className="relative mt-16 max-w-3xl mx-auto">
          <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-px bg-white/[0.12]" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease }}
              className={`relative flex items-center gap-6 mb-8 ${
                i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
              }`}
            >
              <div className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 size-2.5 rounded-full bg-[#c4a1f5] ring-4 ring-[#0d0910] z-10 flex-shrink-0" />

              <div
                className={`ml-12 md:ml-0 md:w-[45%] bg-[#150f1a] border border-white/[0.12] p-5 ${
                  i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <span className="text-[#d9b55f] text-[10px] font-semibold uppercase tracking-[0.28em]">
                  {item.year}
                </span>
                <p className="text-white/60 text-xs leading-relaxed mt-1.5">
                  {item.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          tag="Meet The Team"
          title="People Behind"
          italic="AVI Store."
          sub="Passionate, driven, and customer-obsessed."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
              className="bg-[#150f1a] border border-white/[0.12] hover:border-[#c4a1f5]/50 p-8 flex flex-col items-center gap-5 text-center group transition-colors duration-300"
            >
              <div className="relative">
                <div className="size-20 rounded-full overflow-hidden border border-[#c4a1f5]/45 group-hover:border-[#c4a1f5] transition-colors duration-300">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="size-full object-cover saturate-[0.85] group-hover:saturate-100 transition-all duration-300"
                  />
                </div>
              </div>
              <div>
                <h3 className={`${serif} text-2xl italic text-white`}>
                  {member.name}
                </h3>
                <p className="text-[#d9b55f] text-[10px] uppercase tracking-[0.24em] mt-1">
                  {member.role}
                </p>
              </div>
              <p className="text-white/50 text-xs leading-relaxed italic">
                “{member.quote}”
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="relative overflow-hidden border border-[#c4a1f5]/30 bg-[#150f1a] px-8 md:px-14 py-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="text-center md:text-left">
            <p className="text-[#c4a1f5] text-[10px] uppercase tracking-[0.32em] font-medium mb-2">
              Join Us
            </p>
            <h3
              className={`${serif} text-3xl md:text-4xl text-white font-normal`}
            >
              Ready to experience{" "}
              <span className="italic text-[#c4a1f5]">AVI Store?</span>
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-3 flex-shrink-0">
            <Link to="/shop">
              <button
                type="button"
                className="px-8 py-3.5 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] hover:bg-transparent hover:text-[#d9b55f] font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                Shop Now →
              </button>
            </Link>
            <Link to="/contact">
              <button
                type="button"
                className="px-8 py-3.5 border border-white/[0.16] text-white/75 font-medium text-[11px] uppercase tracking-[0.22em] hover:border-[#c4a1f5] hover:text-[#c4a1f5] transition-colors"
              >
                Contact Us
              </button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
