import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import CategoryCard from "./CategoryCard";
import icon from "../assets/icons/cube.svg";

const ASSETS = "https://reel-ref-try-the-look.vercel.app/assets";

const categoryList = [
  {
    imgUrl: `${ASSETS}/original-look-1.webp`,
    imgAlt: "The City Edit — Nike Runway Look 01",
    iconName: icon,
    title: "The City Edit",
    categoryKey: "The City Edit",
    lookIndex: 0,
    count: "3 Pieces",
    accent: "#c4a1f5",
  },
  {
    imgUrl: `${ASSETS}/original-look-5.webp`,
    imgAlt: "Gallery Opening — Nike Runway Look 02",
    iconName: icon,
    title: "Gallery Opening",
    categoryKey: "Gallery Opening",
    lookIndex: 1,
    count: "3 Pieces",
    accent: "#d9b55f",
  },
  {
    imgUrl: `${ASSETS}/original-look-4.webp`,
    imgAlt: "Gallery Opening II — Nike Runway Look 03",
    iconName: icon,
    title: "Gallery Opening II",
    categoryKey: "Gallery Opening II",
    lookIndex: 2,
    count: "3 Pieces",
    accent: "#c4a1f5",
  },
  {
    imgUrl: `${ASSETS}/original-look-6.webp`,
    imgAlt: "Studio Day — Nike Runway Look 04",
    iconName: icon,
    title: "Studio Day",
    categoryKey: "Studio Day",
    lookIndex: 3,
    count: "3 Pieces",
    accent: "#d9b55f",
  },
  {
    imgUrl: `${ASSETS}/original-look-3.webp`,
    imgAlt: "Studio Day II — Nike Runway Look 05",
    iconName: icon,
    title: "Studio Day II",
    categoryKey: "Studio Day II",
    lookIndex: 4,
    count: "3 Pieces",
    accent: "#c4a1f5",
  },
  {
    imgUrl: `${ASSETS}/original-look-2.webp`,
    imgAlt: "Studio Day III — Nike Runway Look 06",
    iconName: icon,
    title: "Studio Day III",
    categoryKey: "Studio Day III",
    lookIndex: 5,
    count: "3 Pieces",
    accent: "#d9b55f",
  },
];

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const HomeCategory = () => {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };
  const itemVariants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
  };

  const Arrow = () => (
    <svg
      viewBox="0 0 24 24"
      className="size-4 transition-transform duration-500 group-hover:translate-x-1.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12h17M14 6l6 6-6 6" />
    </svg>
  );

  return (
    <section
      className={`${sans} w-full bg-[#0d0910] text-[#f4f1f8] px-4 sm:px-6 md:px-10 py-20`}
      style={{
        background:
          "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(196,161,245,0.08), transparent 70%), #0d0910",
      }}
    >
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className="flex flex-col items-start justify-between gap-8 border-b border-white/[0.12] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-5 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] text-white/55">
              <span className="h-px w-10 bg-[#c4a1f5]/60" />
              Try the Look
            </p>
            <h2
              className={`${serif} text-[clamp(2.8rem,6vw,4.8rem)] font-normal leading-[0.96] tracking-[-0.025em] text-white`}
            >
              Shop by <span className="italic text-[#c4a1f5]">look.</span>
            </h2>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 border-b border-white/25 pb-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/80 transition-colors duration-500 hover:border-[#c4a1f5] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4a1f5]"
          >
            View all looks
            <Arrow />
          </Link>
        </motion.div>

        {/* Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5"
        >
          {categoryList.map((item, index) => (
            <motion.div key={item.categoryKey || index} variants={itemVariants}>
              <CategoryCard
                {...item}
                index={index}
                to={`/shop?look=${item.lookIndex}`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="flex justify-center pt-4"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 border border-[#d9b55f] bg-[#d9b55f] px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0d0910] transition-colors duration-500 hover:bg-transparent hover:text-[#d9b55f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4a1f5]"
          >
            Explore Runway
            <Arrow />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeCategory;
