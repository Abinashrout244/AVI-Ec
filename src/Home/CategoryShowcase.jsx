import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import CategoryShowcaseHeader from "./CategoryShowcaseHeader";
import CategoryShowcaseCard from "./CategoryShowcaseCard";
import { Link } from "react-router-dom";

const ASSETS = "https://reel-ref-try-the-look.vercel.app/assets";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const ProductData = [
  {
    id: "tatum-5-orbit-copy",
    imgUrl: `${ASSETS}/source-tatum-5-orbit-copy.webp`,
    cate: "Shoes",
    title: "Air Jordan 12 Retro",
    brand: "Nikey | Password: 1",
    price: "$149.00",
    rating: 4.9,
    reviews: 1240,
    badge: "Best Seller",
  },
  {
    id: "tshirt",
    imgUrl: `${ASSETS}/source-tshirt.webp`,
    cate: "Apparel",
    title: "Tshirt",
    brand: "Nike",
    price: "$199.00",
    rating: 4.8,
    reviews: 832,
    badge: "Featured",
  },
  {
    id: "sweatshirt",
    imgUrl: `${ASSETS}/source-sweatshirt.webp`,
    cate: "Apparel",
    title: "Sweatshirt",
    brand: "Nike",
    price: "$199.00",
    rating: 4.7,
    reviews: 678,
  },
  {
    id: "tatum-5-orbit",
    imgUrl: `${ASSETS}/source-tatum-5-orbit.webp`,
    cate: "Shoes",
    title: "Tatum 5 Orbit",
    brand: "Nikey | Password: 1",
    price: "$149.00",
    rating: 4.9,
    reviews: 921,
    badge: "New",
  },
  {
    id: "hoodie-black",
    imgUrl: `${ASSETS}/source-hoodie-black.webp`,
    cate: "Hoodies",
    title: "Hoodie Black",
    brand: "Nike",
    price: "$199.00",
    rating: 4.8,
    reviews: 1120,
    badge: "New",
  },
  {
    id: "sweatshirt-plus",
    imgUrl: `${ASSETS}/source-sweatshirt-plus.webp`,
    cate: "Hoodies",
    title: "Sweatshirt Plus",
    brand: "Nike",
    price: "$199.00",
    rating: 4.7,
    reviews: 450,
  },
  {
    id: "hoodie",
    imgUrl: `${ASSETS}/source-hoodie.webp`,
    cate: "Hoodies",
    title: "Hoodie",
    brand: "Nike",
    price: "$199.00",
    rating: 4.6,
    reviews: 765,
    badge: "Trending",
  },
  {
    id: "air-jordan-12-retro-copy",
    imgUrl: `${ASSETS}/source-air-jordan-12-retro-copy.webp`,
    cate: "Shoes",
    title: "Luka 5",
    brand: "Nikey | Password: 1",
    price: "$149.00",
    rating: 4.8,
    reviews: 540,
    badge: "Hot",
  },
];

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: -10,
    transition: { duration: 0.3 },
  },
};

const CategoryShowcase = () => {
  const [data, setData] = useState(ProductData);
  const [active, setActive] = useState("All");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const filterItem = (select) => {
    setActive(select);
    if (select === "All") {
      setData(ProductData);
    } else {
      setData(ProductData.filter((item) => item.cate === select));
    }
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
      className={`${sans} py-20 px-4 sm:px-6 md:px-10 bg-[#0d0910] text-[#f4f1f8] flex flex-col gap-10`}
      style={{
        background:
          "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease }}
        className="text-center flex flex-col gap-3"
      >
        <p className="text-[#c4a1f5] text-[11px] uppercase tracking-[0.35em] font-medium">
          — Runway Pieces
        </p>
        <h2
          className={`${serif} text-4xl md:text-5xl text-white font-normal tracking-[-0.02em]`}
        >
          Our <span className="italic text-[#c4a1f5]">Bestsellers.</span>
        </h2>
        <p className="text-white/50 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
          Handpicked Nike runway pieces styled head to toe
        </p>
      </motion.div>

      {/* Filter Header */}
      <CategoryShowcaseHeader filterItem={filterItem} active={active} />

      {/* Product Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="mx-auto w-full max-w-7xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {data.map((item) => (
            <motion.div key={item.id} variants={cardVariants}>
              <CategoryShowcaseCard {...item} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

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
    </section>
  );
};

export default CategoryShowcase;
