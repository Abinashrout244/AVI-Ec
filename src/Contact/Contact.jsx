import React, { useState, useEffect } from "react";
import HeroBanner from "../components/HeroBanner";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight, Check } from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

// ── Contact info cards ────────────────────────────────────────────────────────
const contactCards = [
  {
    Icon: MapPin,
    title: "Visit Us",
    lines: ["1201 Park Street, Fifth Avenue", "Bangalore, Karnataka 560001"],
    accent: "#c4a1f5",
    href: "https://maps.google.com",
    cta: "Get Directions",
  },
  {
    Icon: Phone,
    title: "Call Us",
    lines: ["+91 8249281685", "+91 1234567890"],
    accent: "#d9b55f",
    href: "tel:+918249281685",
    cta: "Call Now",
  },
  {
    Icon: Mail,
    title: "Email Us",
    lines: ["support@avistore.in", "admin@avistore.in"],
    accent: "#c4a1f5",
    href: "mailto:support@avistore.in",
    cta: "Send Email",
  },
  {
    Icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Sat: 9:00 AM – 8:00 PM", "Sunday: 10:00 AM – 5:00 PM"],
    accent: "#d9b55f",
    href: null,
    cta: null,
  },
];

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Most orders are delivered within 2–5 business days. Same-day delivery is available in Bangalore, Mumbai, Delhi, and Hyderabad.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a hassle-free 7-day return policy. Simply raise a request from your order page and we'll arrange a pickup.",
  },
  {
    q: "Are the products genuine?",
    a: "Absolutely. We partner directly with verified brands and authorised distributors. Every product is 100% authentic.",
  },
  {
    q: "How do I track my order?",
    a: "Once shipped, you'll receive an SMS and email with a tracking link. You can also track via the Orders section in your account.",
  },
];

const socialLinks = [
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg className="size-4" fill="currentColor" viewBox="0 0 16 16">
        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.056-4.425 5.056H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.6.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

// ── FAQ Item ─────────────────────────────────────────────────────────────────
const FaqItem = ({ faq, i }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.07, ease }}
      className="border border-white/[0.12] bg-[#150f1a] overflow-hidden transition-colors hover:border-[#c4a1f5]/40"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-white font-medium text-sm leading-snug">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.28 }}
          className={`flex-shrink-0 size-7 rounded-full border flex items-center justify-center text-sm font-medium transition-colors ${
            open
              ? "border-[#c4a1f5] bg-[#c4a1f5] text-[#0d0910]"
              : "border-white/[0.16] text-white/60"
          }`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="px-6 pb-5 text-white/55 text-xs sm:text-[13px] leading-relaxed border-t border-white/[0.08] pt-4">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ── MAIN ─────────────────────────────────────────────────────────────────────
const Contact = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const number = form.number.value;
    const sub = form.sub.value;

    if (!name || !email || !number || !sub) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => navigate("/"), 3000);
    }, 1800);
  };

  const inputCls =
    "w-full bg-[#0d0910] border border-white/[0.12] px-4 py-3 text-white text-xs placeholder:text-white/25 outline-none focus:border-[#c4a1f5] transition-colors duration-200";

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner page="Contact Us" title="Get In Touch" />

      {/* ── CONTACT INFO CARDS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactCards.map((card, i) => {
            const Icon = card.Icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease }}
                className="bg-[#150f1a] border border-white/[0.12] hover:border-[#c4a1f5]/50 p-7 flex flex-col gap-5 group relative overflow-hidden transition-colors duration-300"
              >
                {/* Bottom hairline accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{ backgroundColor: card.accent }}
                />

                <div
                  className="size-11 border flex items-center justify-center"
                  style={{
                    borderColor: `${card.accent}55`,
                    backgroundColor: `${card.accent}14`,
                    color: card.accent,
                  }}
                >
                  <Icon size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <h3 className="text-white font-medium text-sm uppercase tracking-[0.16em] mb-2">
                    {card.title}
                  </h3>
                  {card.lines.map((line, j) => (
                    <p
                      key={j}
                      className="text-white/55 text-xs leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {card.href && (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-1.5 transition-colors hover:text-white"
                    style={{ color: card.accent }}
                  >
                    <span>{card.cta}</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── MAP + FORM ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease }}
          className="flex flex-col gap-6"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#c4a1f5] font-medium mb-2">
              — Find Us Here
            </p>
            <h2
              className={`${serif} text-4xl md:text-5xl font-normal italic text-white`}
            >
              Our Location
            </h2>
          </div>

          <div className="relative overflow-hidden border border-white/[0.12] bg-[#150f1a]">
            <div className="absolute inset-0 bg-[#0d0910]/20 pointer-events-none z-10 mix-blend-color" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.3685061566284!2d85.93193057501024!3d20.28500848118472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a197555eca1853d%3A0x60083b2363b95fc2!2sOXFORD%20COLLEGE%20OF%20ENGINEERING%20%26%20MANAGEMENT!5e0!3m2!1sen!2sin!4v1764078506794!5m2!1sen!2sin"
              className="w-full h-[360px] md:h-[440px]"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AVI Store Location"
              style={{ filter: "grayscale(35%) contrast(1.05)" }}
            />
          </div>

          {/* Social links */}
          <div className="bg-[#150f1a] border border-white/[0.12] p-5 flex items-center justify-between">
            <p className="text-white/50 text-[10px] font-medium uppercase tracking-[0.24em]">
              Follow Us
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  aria-label={s.label}
                  className="size-9 border border-white/[0.14] bg-[#0d0910] text-white/60 hover:border-[#c4a1f5] hover:text-[#c4a1f5] flex items-center justify-center transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease }}
        >
          <div className="mb-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#c4a1f5] font-medium mb-2">
              — Drop a Message
            </p>
            <h2
              className={`${serif} text-4xl md:text-5xl font-normal italic text-white`}
            >
              Send Us a Message
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-[#150f1a] border border-white/[0.12] p-12 flex flex-col items-center justify-center text-center gap-5 min-h-[400px]"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.45, delay: 0.15 }}
                  className="size-16 rounded-full border border-[#c4a1f5] bg-[#c4a1f5]/15 text-[#c4a1f5] flex items-center justify-center"
                >
                  <Check size={28} strokeWidth={2} />
                </motion.div>
                <h3 className={`${serif} text-3xl italic text-white`}>
                  Message Sent.
                </h3>
                <p className="text-white/55 text-xs max-w-xs leading-relaxed">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">
                  Redirecting to home…
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="bg-[#150f1a] border border-white/[0.12] p-7 md:p-8 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[10px] uppercase tracking-[0.2em]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Abinash Rout"
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[10px] uppercase tracking-[0.2em]">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[10px] uppercase tracking-[0.2em]">
                      Phone *
                    </label>
                    <input
                      type="text"
                      name="number"
                      required
                      placeholder="+91 8249281685"
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[10px] uppercase tracking-[0.2em]">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="sub"
                      required
                      placeholder="Order issue, partnership..."
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-white/50 text-[10px] uppercase tracking-[0.2em]">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <p className="text-white/35 text-[11px] leading-relaxed">
                  By submitting this form you agree to our{" "}
                  <span className="text-[#c4a1f5] cursor-pointer hover:underline">
                    Privacy Policy
                  </span>
                  .
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors hover:bg-transparent hover:text-[#d9b55f] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="size-4 border-2 border-[#0d0910]/30 border-t-[#0d0910] rounded-full inline-block"
                      />
                      Sending Message…
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2.5">
                      <span>Send Message</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex flex-col gap-3 text-center max-w-2xl mx-auto mb-12">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#c4a1f5] font-medium">
            — FAQ
          </p>
          <h2
            className={`${serif} text-4xl md:text-5xl font-normal text-white`}
          >
            Frequently Asked{" "}
            <span className="italic text-[#c4a1f5]">Questions.</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem key={faq.q} faq={faq} i={i} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
