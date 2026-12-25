import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../utilis/CartSlice";
import { ArrowRight } from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const OrderSuccess = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!document.querySelector(`link[href="${FONT_LINK}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONT_LINK;
      document.head.appendChild(l);
    }
    // Clear the cart securely when reaching the success page
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] flex items-center justify-center p-4 selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 50% at 50% 40%, rgba(196,161,245,0.10), transparent 72%), #0d0910",
      }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ease, duration: 0.7 }}
        className="flex flex-col items-center text-center gap-6 p-8 md:p-14 bg-[#150f1a] border border-white/[0.12] max-w-[92%] md:max-w-[540px] w-full relative overflow-hidden"
      >
        {/* Subtle ambient lavender glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#c4a1f5]/10 blur-[80px] pointer-events-none"
        />

        {/* Animated check circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            delay: 0.25,
            duration: 0.75,
            bounce: 0.45,
          }}
          className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#c4a1f5]/15 border border-[#c4a1f5] flex items-center justify-center text-[#c4a1f5] shadow-[0_0_40px_rgba(196,161,245,0.22)]"
        >
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.55, duration: 0.55, ease: "easeOut" }}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-9 h-9 md:w-11 md:h-11"
          >
            <path d="M20 6L9 17l-5-5" />
          </motion.svg>
        </motion.div>

        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.45 }}
            className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c4a1f5] mb-3"
          >
            Order Confirmed
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className={`${serif} text-4xl md:text-5xl font-normal italic text-white tracking-[-0.02em] leading-tight`}
          >
            Payment Successful.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="text-white/55 text-xs md:text-sm max-w-sm mx-auto mt-3 leading-relaxed"
          >
            Your order has been placed and is now being processed. You will
            receive an email confirmation shortly.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.5 }}
          className="relative z-10 w-full border-t border-white/[0.12] pt-6 mt-2 flex justify-center"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center justify-center gap-2.5 px-9 py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:bg-transparent hover:text-[#d9b55f]"
          >
            <span>Continue Shopping</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
