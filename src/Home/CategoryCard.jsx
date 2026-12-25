import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const CategoryCard = ({
  imgUrl,
  imgAlt,
  title,
  count,
  accent = "#c4a1f5",
  to = "/shop",
  index,
}) => {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  return (
    <Link
      to={to}
      className="group block focus-visible:outline-none"
      aria-label={`${title} — ${count}`}
    >
      <motion.article
        whileHover="hover"
        className={`${sans} relative aspect-[3/4] overflow-hidden bg-[#150f1a] border border-white/[0.12] transition-colors duration-500 group-hover:border-[#c4a1f5]/50 group-focus-visible:outline-2 group-focus-visible:outline-[#c4a1f5]`}
      >
        {/* Full-body model image — object-contain prevents head/foot cropping */}
        <motion.img
          src={imgUrl}
          alt={imgAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-bottom pt-8 pb-2 px-2 saturate-[0.88] contrast-[1.04] transition-[filter] duration-700 group-hover:saturate-100"
          variants={{ hover: { scale: reduce ? 1 : 1.04 } }}
          transition={{ duration: 1.1, ease }}
        />

        {/* Soft bottom gradient so the title stays readable over shoes/denim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0910] via-[#0d0910]/25 to-transparent" />

        {/* Top row: numbered pin badge + count */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          {index !== undefined ? (
            <span className="grid h-6 w-6 place-items-center rounded-full border border-[#c4a1f5]/55 bg-[#150f1a]/85 text-[10px] font-semibold tabular-nums text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#c4a1f5] group-hover:text-[#0d0910] group-hover:border-[#c4a1f5]">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : (
            <span />
          )}
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/60 tabular-nums">
            {count}
          </span>
        </div>

        {/* Bottom: title, arrow, hairline */}
        <div className="absolute inset-x-5 bottom-5">
          <div className="flex items-end justify-between gap-4">
            <h3
              className={`${serif} text-[1.9rem] italic leading-none text-white md:text-[2.2rem]`}
            >
              {title}
            </h3>
            <svg
              viewBox="0 0 24 24"
              className="mb-1 size-5 shrink-0 -translate-x-2 text-[#c4a1f5] opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12h17M14 6l6 6-6 6" />
            </svg>
          </div>

          <div className="mt-4 h-px w-full bg-white/[0.14]">
            <span
              className="block h-px w-8 transition-all duration-700 ease-out group-hover:w-full"
              style={{ backgroundColor: accent }}
            />
          </div>
        </div>
      </motion.article>
    </Link>
  );
};

export default CategoryCard;
