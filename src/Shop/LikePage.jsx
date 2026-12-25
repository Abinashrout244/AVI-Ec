import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import { addItem } from "../utilis/CartSlice";
import { removeWishlist } from "../utilis/WishlistSlice";
import { addToast } from "../utilis/ToastSlice";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  ExternalLink,
  Share2,
} from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

const LikePage = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((store) => store?.wishlist?.items || []);

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const handleAddToCart = (item) => {
    dispatch(
      addItem({
        id: item.id,
        name: item.name,
        img: item.img,
        price: item.price,
        seller: item.seller || "Official Brand",
        size: "Standard",
        color: "Default",
      }),
    );
    dispatch(
      addToast({ type: "success", message: `"${item.name}" added to cart!` }),
    );
  };

  const handleRemove = (id) => {
    dispatch(removeWishlist({ id }));
    dispatch(addToast({ type: "info", message: "Removed from wishlist" }));
  };

  const handleShare = async (item) => {
    const url = `${window.location.origin}/shop?item=${encodeURIComponent(item.id)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        dispatch(addToast({ type: "success", message: "Runway link copied!" }));
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        dispatch(addToast({ type: "info", message: "Could not copy link." }));
      }
    }
  };

  const handleMoveAllToCart = () => {
    wishlistItems.forEach((item) => {
      dispatch(
        addItem({
          id: item.id,
          name: item.name,
          img: item.img,
          price: item.price,
          seller: item.seller || "Official Brand",
          size: "Standard",
          color: "Default",
        }),
      );
    });
    dispatch(
      addToast({
        type: "success",
        message: "All liked products moved to cart!",
      }),
    );
  };

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner title="Curated Wishlist" page="Saved Items" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {wishlistItems.length === 0 ? (
          /* ── Empty Wishlist State ── */
          <div className="flex flex-col items-center justify-center text-center py-24 px-6 border border-white/[0.12] bg-[#150f1a]">
            <div className="w-16 h-16 rounded-full bg-[#c4a1f5]/10 border border-[#c4a1f5]/40 flex items-center justify-center text-[#c4a1f5] mb-6">
              <Heart
                size={28}
                strokeWidth={1.5}
                className="fill-[#c4a1f5]/15"
              />
            </div>

            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
              Saved Edit
            </p>

            <h1
              className={`${serif} text-4xl md:text-5xl font-normal italic text-white tracking-[-0.02em]`}
            >
              Your wishlist is currently empty.
            </h1>

            <p className="mt-3 text-xs text-white/55 max-w-sm leading-relaxed">
              Explore our curated runway and tap the heart icon on any piece to
              save it here for later.
            </p>

            <Link to="/shop" className="mt-8">
              <button className="group flex items-center gap-2.5 px-9 py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 hover:bg-transparent hover:text-[#d9b55f]">
                <span>Browse Collection</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </Link>
          </div>
        ) : (
          /* ── Wishlist Active Grid ── */
          <div>
            {/* Header Action Bar */}
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-white/[0.12]">
              <div className="flex items-baseline gap-4">
                <h2
                  className={`${serif} text-3xl sm:text-4xl font-normal text-white tracking-[-0.02em]`}
                >
                  Saved <span className="italic text-[#c4a1f5]">pieces.</span>
                </h2>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 tabular-nums">
                  {wishlistItems.length}{" "}
                  {wishlistItems.length === 1 ? "piece" : "pieces"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleMoveAllToCart}
                className="flex items-center gap-2 px-6 py-3 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-transparent hover:text-[#d9b55f] active:scale-[0.98]"
              >
                <ShoppingBag size={14} />
                <span>Move All to Bag</span>
              </button>
            </div>

            {/* Product Cards Grid */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              <AnimatePresence>
                {wishlistItems.map((item, idx) => {
                  const mrp = Math.round((item.price || 0) * 1.3);
                  const runwayLink = `/shop?item=${encodeURIComponent(item.id)}`;
                  return (
                    <motion.div
                      layout
                      variants={itemAnim}
                      exit={{ opacity: 0, scale: 0.94 }}
                      key={item.id}
                      className="group relative flex flex-col overflow-hidden bg-[#150f1a] border border-white/[0.12] hover:border-[#c4a1f5]/50 transition-colors duration-300"
                    >
                      {/* Image Block */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#0d0910]">
                        <Link to={runwayLink} className="block w-full h-full">
                          <img
                            src={item.img}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover saturate-[0.88] group-hover:saturate-100 group-hover:scale-105 transition-all duration-700 ease-out"
                          />
                        </Link>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0910]/85 via-transparent to-transparent pointer-events-none" />

                        {/* Index / Category Pill */}
                        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                          <span className="grid h-6 w-6 place-items-center rounded-full border border-[#c4a1f5]/55 bg-[#150f1a]/85 text-[10px] font-semibold tabular-nums text-white backdrop-blur-md">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] bg-[#150f1a]/85 backdrop-blur-md text-[#c4a1f5] border border-white/[0.12]">
                            {item.category || "Curation"}
                          </span>
                        </div>

                        {/* Remove / Unlike Trigger */}
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          aria-label="Remove from wishlist"
                          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#150f1a]/85 hover:bg-rose-500/20 text-white/65 hover:text-rose-400 border border-white/[0.12] hover:border-rose-500/40 backdrop-blur-md flex items-center justify-center transition-all duration-200 active:scale-90"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {/* Content & Actions */}
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div>
                          {item.seller && (
                            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 block mb-1">
                              {item.seller}
                            </span>
                          )}

                          <Link to={runwayLink}>
                            <h3 className="text-white font-medium text-sm leading-snug line-clamp-2 hover:text-[#c4a1f5] transition-colors">
                              {item.name}
                            </h3>
                          </Link>

                          {/* Pricing Row */}
                          <div className="flex items-baseline gap-2.5 mt-2.5 tabular-nums">
                            <span
                              className={`${serif} text-xl font-normal text-[#d9b55f]`}
                            >
                              ₹{Number(item.price || 0).toLocaleString("en-IN")}
                            </span>
                            <span className="text-[11px] text-white/40 line-through">
                              ₹{mrp.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c4a1f5] border border-[#c4a1f5]/35 bg-[#c4a1f5]/10 px-1.5 py-0.5">
                              Save 25%
                            </span>
                          </div>
                        </div>

                        {/* Interactive Buttons */}
                        <div className="flex items-center gap-2 pt-3 border-t border-white/[0.1]">
                          <Link
                            to={runwayLink}
                            className="p-2.5 border border-white/[0.14] bg-transparent text-white/55 hover:text-[#c4a1f5] hover:border-[#c4a1f5]/50 transition-colors"
                            title="View on Runway"
                            aria-label="View on Runway"
                          >
                            <ExternalLink size={14} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleShare(item)}
                            className="p-2.5 border border-white/[0.14] bg-transparent text-white/55 hover:text-[#c4a1f5] hover:border-[#c4a1f5]/50 transition-colors"
                            title="Share Runway link"
                            aria-label="Share Runway link"
                          >
                            <Share2 size={14} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAddToCart(item)}
                            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white bg-transparent border border-white/[0.18] hover:border-[#d9b55f] hover:bg-[#d9b55f] hover:text-[#0d0910] transition-colors duration-300 active:scale-[0.98]"
                          >
                            <ShoppingBag size={13} />
                            <span>Add to Bag</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
};

export default LikePage;
