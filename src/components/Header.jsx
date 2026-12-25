import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { AuthContext } from "../context/AuthProvider";
import UserAvatar from "./UserAvatar";
import { useSelector } from "react-redux";
import { X, ArrowRight } from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const ASSETS = "https://reel-ref-try-the-look.vercel.app/assets";

const RUNWAY_PRODUCTS = [
  {
    id: "tatum-5-orbit-copy",
    name: "Air Jordan 12 Retro",
    category: "Shoes",
    image: `${ASSETS}/source-tatum-5-orbit-copy.webp`,
  },
  {
    id: "tatum-5-orbit",
    name: "Tatum 5 Orbit",
    category: "Shoes",
    image: `${ASSETS}/source-tatum-5-orbit.webp`,
  },
  {
    id: "air-jordan-12-retro-copy",
    name: "Luka 5",
    category: "Shoes",
    image: `${ASSETS}/source-air-jordan-12-retro-copy.webp`,
  },
  {
    id: "tshirt",
    name: "Tshirt",
    category: "Apparel",
    image: `${ASSETS}/source-tshirt.webp`,
  },
  {
    id: "sweatshirt",
    name: "Sweatshirt",
    category: "Apparel",
    image: `${ASSETS}/source-sweatshirt.webp`,
  },
  {
    id: "sweatshirt-plus",
    name: "Sweatshirt Plus",
    category: "Hoodies",
    image: `${ASSETS}/source-sweatshirt-plus.webp`,
  },
  {
    id: "hoodie",
    name: "Hoodie",
    category: "Hoodies",
    image: `${ASSETS}/source-hoodie.webp`,
  },
  {
    id: "hoodie-black",
    name: "Hoodie Black",
    category: "Hoodies",
    image: `${ASSETS}/source-hoodie-black.webp`,
  },
];

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";

/* ── Smooth physics easing for expand/squeeze morphing ── */
const MORPH_EASE = [0.16, 1, 0.3, 1];
const MORPH_DURATION = 0.65;

const useViewportWidth = () => {
  const [vw, setVw] = useState(
    typeof window === "undefined" ? 1280 : window.innerWidth,
  );
  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setVw(window.innerWidth));
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return vw;
};

const Header = () => {
  const [scrollState, setScrollState] = useState("top"); // 'top' | 'hidden' | 'pill'
  const [toggleMenu, setToggleMenu] = useState(false);
  const [profileDrop, setProfileDrop] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [products] = useState(RUNWAY_PRODUCTS);

  const cartItems = useSelector((store) => store?.cart?.items || []);
  const wishlistItems = useSelector((store) => store?.wishlist?.items || []);
  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0,
  );
  const wishlistCount = wishlistItems.length;

  const location = useLocation();
  const { user, logOut } = useContext(AuthContext);
  const { scrollY } = useScroll();
  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const vw = useViewportWidth();

  const isHome = location.pathname === "/";
  const isDesktop = vw >= 768;

  /* Inject matching editorial fonts once */
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  /* Close popovers on route change */
  useEffect(() => {
    setToggleMenu(false);
    setProfileDrop(false);
    setSearchOpen(false);
  }, [location]);

  /* ── Evaluate header scroll phase with hysteresis ── */
  const evaluateScroll = (y) => {
    if (!isDesktop) {
      setScrollState(y > 30 ? "pill" : "top");
      return;
    }

    if (isHome) {
      const heroThreshold = window.innerHeight * 0.9;
      if (y <= 40) {
        setScrollState("top");
      } else if (y > 40 && y < heroThreshold) {
        setScrollState("hidden");
      } else {
        setScrollState("pill");
      }
    } else {
      setScrollState(y <= 40 ? "top" : "pill");
    }
  };

  useMotionValueEvent(scrollY, "change", evaluateScroll);

  useEffect(() => {
    evaluateScroll(scrollY.get());
  }, [isHome, isDesktop]);

  const query = searchText.trim().toLowerCase();
  const showDropdown = searchOpen;
  const filterProducts = useMemo(() => {
    if (!query) return products;
    return products.filter(
      (p) =>
        String(p?.name ?? "")
          .toLowerCase()
          .includes(query) ||
        String(p?.category ?? "")
          .toLowerCase()
          .includes(query),
    );
  }, [query, products]);

  /* Click outside to close menus */
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDrop(false);
      }
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, []);

  /* Lock body scroll on mobile menu */
  useEffect(() => {
    document.body.style.overflow = toggleMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [toggleMenu]);

  const navLinks = [
    { label: "Home", link: "/" },
    { label: "Shop", link: "/shop" },
    { label: "Blog", link: "/blog" },
    { label: "About", link: "/about" },
    { label: "Contact", link: "/contact" },
  ];

  const isPill = isDesktop && scrollState === "pill";
  const isHidden = isDesktop && scrollState === "hidden";

  const fullMax = Math.min(vw, 1536);
  const compactMax = Math.min(vw >= 1024 ? 820 : 700, vw - 24);
  const padX = isPill ? 22 : isDesktop ? 64 : 20;

  return (
    <div
      className={`${sans} pointer-events-none fixed left-0 top-0 z-50 flex w-full flex-col items-center`}
    >
      {/* ── Main Morphing Header ── */}
      <motion.header
        initial={false}
        animate={{
          y: isHidden ? -110 : 0,
          opacity: isHidden ? 0 : 1,
          maxWidth: !isDesktop ? "100%" : isPill ? compactMax : fullMax,
          marginTop: isPill ? 14 : 0,
          paddingTop: isPill ? 8 : !isDesktop ? 16 : 22,
          paddingBottom: isPill ? 8 : !isDesktop ? 16 : 22,
          paddingLeft: padX,
          paddingRight: padX,
          borderRadius: isPill ? 999 : 0,
          backgroundColor: isPill
            ? "rgba(21, 15, 26, 0.84)"
            : !isDesktop && scrollState !== "top"
              ? "rgba(13, 9, 16, 0.92)"
              : "rgba(13, 9, 16, 0)",
          borderColor: isPill
            ? "rgba(255, 255, 255, 0.12)"
            : !isDesktop && scrollState !== "top"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(255, 255, 255, 0)",
          boxShadow: isPill
            ? "0px 20px 50px 0px rgba(0, 0, 0, 0.65)"
            : "0px 0px 0px 0px rgba(0, 0, 0, 0)",
          backdropFilter:
            isPill || (!isDesktop && scrollState !== "top")
              ? "blur(20px) saturate(140%)"
              : "blur(0px) saturate(100%)",
          WebkitBackdropFilter:
            isPill || (!isDesktop && scrollState !== "top")
              ? "blur(20px) saturate(140%)"
              : "blur(0px) saturate(100%)",
        }}
        transition={{
          duration: MORPH_DURATION,
          ease: MORPH_EASE,
        }}
        style={{
          willChange: "transform, opacity, max-width, padding, border-radius",
        }}
        className="pointer-events-auto w-full border border-solid"
      >
        <div className="flex w-full flex-row items-center justify-between gap-3 md:gap-6">
          {/* Logo */}
          <Link
            to="/"
            className="group z-50 flex flex-shrink-0 items-center gap-3"
            aria-label="AVI Elements home"
          >
            <motion.div
              animate={{
                width: isPill ? 34 : isDesktop ? 40 : 34,
                height: isPill ? 34 : isDesktop ? 40 : 34,
              }}
              transition={{ duration: MORPH_DURATION, ease: MORPH_EASE }}
              className="relative flex flex-shrink-0 items-center justify-center border border-[#d9b55f]/60 bg-[#d9b55f] transition-colors duration-300 group-hover:bg-transparent"
            >
              <span
                className={`${serif} text-xl italic leading-none text-[#0d0910] transition-colors duration-300 group-hover:text-[#d9b55f] md:text-2xl`}
              >
                A
              </span>
            </motion.div>

            {/* Wordmark smoothly collapses when squeezing */}
            <motion.div
              initial={false}
              animate={{
                width: isPill ? 0 : "auto",
                opacity: isPill ? 0 : 1,
                marginLeft: isPill ? -6 : 0,
              }}
              transition={{ duration: MORPH_DURATION * 0.85, ease: MORPH_EASE }}
              className="hidden flex-col overflow-hidden whitespace-nowrap sm:flex"
              aria-hidden={isPill}
            >
              <span className="text-base font-medium uppercase leading-none tracking-[0.26em] text-white transition-colors duration-300 group-hover:text-[#c4a1f5] md:text-lg">
                AVI
              </span>
              <span className="mt-1.5 text-[9px] font-medium uppercase leading-none tracking-[0.4em] text-white/45 md:text-[10px]">
                Elements
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center md:flex" aria-label="Primary">
            <ul className="flex gap-0.5 lg:gap-1.5">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.link;
                return (
                  <li key={item.label}>
                    <motion.div
                      animate={{
                        paddingLeft: isPill ? 10 : 16,
                        paddingRight: isPill ? 10 : 16,
                      }}
                      transition={{
                        duration: MORPH_DURATION,
                        ease: MORPH_EASE,
                      }}
                    >
                      <Link
                        to={item.link}
                        className={`relative block py-2 font-medium uppercase transition-colors duration-300 ${
                          isPill
                            ? "text-[11px] tracking-[0.16em]"
                            : "text-[11px] tracking-[0.22em]"
                        } ${
                          isActive
                            ? "text-[#c4a1f5]"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        {item.label}
                        <span
                          className={`absolute bottom-0 left-2 right-2 h-px origin-center bg-[#c4a1f5] transition-transform duration-300 ${
                            isActive ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Right Actions */}
          <motion.div
            animate={{
              gap: isPill ? 14 : 22,
              paddingLeft: isPill ? 14 : 22,
              borderColor: isPill
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(255, 255, 255, 0.12)",
            }}
            transition={{ duration: MORPH_DURATION, ease: MORPH_EASE }}
            className="hidden items-center border-l md:flex"
          >
            {/* Search Button */}
            <div
              className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center"
              ref={searchRef}
            >
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className={`flex h-full w-full items-center justify-center transition-colors ${
                  searchOpen
                    ? "text-[#c4a1f5]"
                    : "text-white/60 hover:text-white"
                }`}
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                <svg
                  className="size-[18px]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                  />
                </svg>
              </button>

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full z-[60] mt-4 w-[360px] max-w-[calc(100vw-2rem)] border border-white/[0.12] bg-[#150f1a] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
                  >
                    <div className="flex items-center gap-3 border border-white/[0.12] bg-[#0d0910] px-4 py-2.5">
                      <svg
                        className="size-4 text-white/40"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                        />
                      </svg>
                      <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Escape" && setSearchOpen(false)
                        }
                        placeholder="Search Air Jordan, Tatum 5, Hoodie..."
                        className="flex-1 bg-transparent text-xs text-white outline-none placeholder:text-white/30"
                        autoComplete="off"
                        autoFocus
                      />
                    </div>

                    <AnimatePresence>
                      {showDropdown && (
                        <motion.ul
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="mt-2 max-h-[280px] divide-y divide-white/[0.06] overflow-y-auto"
                        >
                          {filterProducts.length > 0 ? (
                            filterProducts.map((item) => (
                              <li key={item.id}>
                                <Link
                                  to={`/shop?item=${encodeURIComponent(item.id)}`}
                                  onClick={() => {
                                    setSearchText("");
                                    setSearchOpen(false);
                                  }}
                                  className="group flex items-center gap-3 px-2 py-2.5 transition hover:bg-white/[0.04]"
                                >
                                  <div className="size-10 flex-shrink-0 overflow-hidden border border-white/[0.08] bg-[#0d0910] p-1">
                                    {item.image && (
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        loading="lazy"
                                        className="size-full object-contain"
                                      />
                                    )}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-medium text-white transition-colors group-hover:text-[#c4a1f5]">
                                      {item.name}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                                      {item.category}
                                    </p>
                                  </div>
                                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#d9b55f] opacity-0 transition-opacity group-hover:opacity-100">
                                    View
                                  </span>
                                </Link>
                              </li>
                            ))
                          ) : (
                            <li className="px-4 py-6 text-center text-xs text-white/40">
                              No products found for "{searchText}"
                            </li>
                          )}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Link */}
            <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center">
              <Link
                to="/cart-page"
                className="flex h-full w-full items-center justify-center text-white/60 transition-colors hover:text-[#d9b55f]"
                aria-label="Cart"
              >
                <svg
                  className="size-[18px]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zm0 0h12M16 10a4 4 0 01-8 0"
                  />
                </svg>
              </Link>
              {cartCount > 0 && (
                <span className="pointer-events-none absolute right-0 top-0 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#d9b55f] px-1 text-[9px] font-bold text-[#0d0910] ring-2 ring-[#0d0910]">
                  {cartCount}
                </span>
              )}
            </div>

            {/* Wishlist Link */}
            <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center">
              <Link
                to="/like-page"
                className="flex h-full w-full items-center justify-center text-white/60 transition-colors hover:text-[#c4a1f5]"
                aria-label="Wishlist"
              >
                <svg
                  className="size-[18px]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </Link>
              {wishlistCount > 0 && (
                <span className="pointer-events-none absolute right-0 top-0 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c4a1f5] px-1 text-[9px] font-bold text-[#0d0910] ring-2 ring-[#0d0910]">
                  {wishlistCount}
                </span>
              )}
            </div>

            {/* Avatar / Auth */}
            {!user ? (
              <div className="flex flex-shrink-0 items-center gap-3 pl-1">
                <Link
                  to="/login"
                  className={`text-[11px] uppercase tracking-[0.2em] text-white/65 transition hover:text-[#c4a1f5] ${
                    isPill ? "hidden xl:inline" : ""
                  }`}
                >
                  Login
                </Link>
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="border border-[#d9b55f] bg-[#d9b55f] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0d0910] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
                  >
                    Join Free
                  </motion.button>
                </Link>
              </div>
            ) : (
              <div
                className="relative ml-1 flex flex-shrink-0 items-center"
                ref={profileRef}
              >
                <button
                  onClick={() => setProfileDrop(!profileDrop)}
                  className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-white/20 transition-all hover:ring-[#c4a1f5]"
                  aria-label="Account menu"
                  aria-expanded={profileDrop}
                >
                  <UserAvatar user={user} size="sm" />
                </button>

                <AnimatePresence>
                  {profileDrop && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-3 w-52 overflow-hidden border border-white/[0.12] bg-[#150f1a] p-1.5 shadow-2xl"
                    >
                      {["Profile", "Orders", "Cart Page"].map((label) => (
                        <Link
                          key={label}
                          to={`/${label.toLowerCase().replace(" ", "-")}`}
                          className="flex items-center gap-3 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-white/65 transition hover:bg-white/[0.05] hover:text-[#c4a1f5]"
                        >
                          {label}
                        </Link>
                      ))}
                      <div className="my-1 border-t border-white/[0.1]" />
                      <button
                        onClick={logOut}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[10px] uppercase tracking-[0.2em] text-[#d9b55f] transition hover:bg-white/[0.05]"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>

          {/* Mobile Controls */}
          <div className="z-50 flex items-center gap-4 md:hidden">
            <Link
              to="/cart-page"
              className="relative text-white/70"
              aria-label="Cart"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zm0 0h12M16 10a4 4 0 01-8 0"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-[#d9b55f] text-[9px] font-bold text-[#0d0910]">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/like-page"
              className="relative text-white/70"
              aria-label="Wishlist"
            >
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-[#c4a1f5] text-[9px] font-bold text-[#0d0910]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Hamburger Icon */}
            <button
              onClick={() => setToggleMenu(!toggleMenu)}
              className="flex h-8 w-8 flex-col items-end justify-center gap-1.5"
              aria-label="Menu"
              aria-expanded={toggleMenu}
            >
              <motion.span
                animate={
                  toggleMenu
                    ? { rotate: 45, y: 7, width: "100%" }
                    : { rotate: 0, y: 0, width: "100%" }
                }
                className="block h-[1.5px] rounded-full bg-white"
              />
              <motion.span
                animate={
                  toggleMenu ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }
                }
                className="block h-[1.5px] w-2/3 rounded-full bg-white"
              />
              <motion.span
                animate={
                  toggleMenu
                    ? { rotate: -45, y: -7, width: "100%" }
                    : { rotate: 0, y: 0, width: "100%" }
                }
                className="block h-[1.5px] rounded-full bg-white"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Fullscreen Drawer ── */}
      <AnimatePresence>
        {toggleMenu && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: MORPH_EASE }}
            className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-[#0d0910] md:hidden"
            style={{
              background:
                "radial-gradient(ellipse 70% 45% at 50% 20%, rgba(196,161,245,0.10), transparent 70%), #0d0910",
            }}
          >
            {/* Mobile Header Bar */}
            <div className="relative z-10 flex items-center justify-between px-6 pb-3 pt-[max(1.25rem,env(safe-area-inset-top))]">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-medium uppercase tracking-[0.22em] text-white">
                  AVI
                </span>
                <span className="h-1 w-1 rounded-full bg-[#c4a1f5]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
                  Elements
                </span>
              </div>

              <button
                onClick={() => setToggleMenu(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] text-white/60 transition-colors hover:border-[#c4a1f5] hover:text-[#c4a1f5]"
                aria-label="Close menu"
              >
                <X size={15} />
              </button>
            </div>

            <div className="mx-6 h-px bg-white/[0.1]" />

            {/* Links */}
            <nav className="relative z-10 my-auto flex flex-col gap-1 px-7 py-8">
              {navLinks.map((item, i) => {
                const isActive = location.pathname === item.link;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.055,
                      ease: MORPH_EASE,
                      duration: 0.5,
                    }}
                  >
                    <Link
                      to={item.link}
                      onClick={() => setToggleMenu(false)}
                      className={`flex items-center justify-between border px-4 py-3.5 transition-colors duration-200 ${
                        isActive
                          ? "border-[#c4a1f5]/35 bg-[#c4a1f5]/10"
                          : "border-transparent hover:border-white/[0.08]"
                      }`}
                    >
                      <span
                        className={`${serif} text-3xl italic tracking-tight ${
                          isActive ? "text-[#c4a1f5]" : "text-white/75"
                        }`}
                      >
                        {item.label}
                      </span>
                      <ArrowRight
                        size={16}
                        className={
                          isActive ? "text-[#c4a1f5]" : "text-white/25"
                        }
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Mobile Footer Auth */}
            <div className="relative z-10 px-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <div className="mb-6 h-px bg-white/[0.1]" />

              {!user ? (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={() => setToggleMenu(false)}
                    className="flex items-center justify-center border border-white/[0.16] py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-white/75 transition-colors hover:border-[#c4a1f5] hover:text-[#c4a1f5]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setToggleMenu(false)}
                    className="flex items-center justify-center border border-[#d9b55f] bg-[#d9b55f] py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0d0910] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
                  >
                    Join Free
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <Link
                    to="/orders"
                    onClick={() => setToggleMenu(false)}
                    className="flex w-full items-center justify-center border border-white/[0.12] bg-[#150f1a] py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-white/80"
                  >
                    Orders
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setToggleMenu(false);
                      logOut();
                    }}
                    className="py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#d9b55f]"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
