import React, { useState, useContext, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { clearCart } from "../utilis/CartSlice";
import { AuthContext } from "../context/AuthProvider";
import { getStorageKey } from "../utilis/Persistence";
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Edit2,
  Banknote,
  Smartphone,
  ShoppingBag,
} from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";

const fadeInVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
};

const Checkout = () => {
  const CartItem = useSelector((store) => store?.cart?.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  const totalOrder = CartItem.reduce(
    (acc, curr) => acc + (curr.price || 0) * (curr.quantity || 1),
    0,
  );
  const totalItemCount = CartItem.reduce(
    (acc, curr) => acc + (curr.quantity || 1),
    0,
  );

  // Stepper State (1: Shipping, 2: Payment, 3: Review)
  const [step, setStep] = useState(1);

  // Form States
  const [addr, setAddr] = useState({
    name: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    zip: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("upi"); // upi, card, paypal, cash
  const [card, setCard] = useState({ name: "", num: "", exp: "", cvv: "" });
  const [paypal, setPaypal] = useState({ email: "" });
  const [upi, setUpi] = useState({ id: "" });

  const nextStep = () => setStep((s) => Math.min(3, s + 1));
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const isAddressValid = Boolean(
    addr.name.trim() &&
    addr.email.trim() &&
    addr.phone.trim() &&
    addr.street.trim() &&
    addr.city.trim() &&
    addr.zip.trim(),
  );

  const isPaymentValid = () => {
    if (paymentMethod === "card") {
      return (
        card.name.trim() &&
        card.num.trim().length >= 15 &&
        card.exp.trim() &&
        card.cvv.trim()
      );
    }
    if (paymentMethod === "paypal") return paypal.email.trim();
    if (paymentMethod === "upi") return upi.id.trim().includes("@");
    if (paymentMethod === "cash") return true;
    return false;
  };

  const handlePlaceOrder = () => {
    const newOrder = {
      id: "ORD-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      total: totalOrder,
      status: "Ordered",
      tracking: "TRK-" + Math.floor(Math.random() * 9000000 + 1000000),
      items: CartItem.map((i) => ({
        name: i.name,
        qty: i.quantity || 1,
        price: i.price,
        img: i.img,
        size: i.size,
        color: i.color,
      })),
      shippingAddress: addr,
      paymentSummary: {
        method: paymentMethod,
        ref:
          paymentMethod === "card"
            ? `•••• ${card.num.slice(-4)}`
            : paymentMethod === "upi"
              ? upi.id
              : "Cash on Delivery",
      },
    };

    const orderKey = getStorageKey("avi_orders", user);
    const existingOrders = JSON.parse(localStorage.getItem(orderKey) || "[]");
    localStorage.setItem(
      orderKey,
      JSON.stringify([newOrder, ...existingOrders]),
    );

    dispatch(clearCart());
    navigate("/order-success");
  };

  const inputCls =
    "w-full px-4 py-3 bg-[#0d0910] border border-white/[0.12] text-xs text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#c4a1f5]";

  if (CartItem.length === 0) {
    return (
      <div
        className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] flex flex-col items-center justify-center text-center px-4 py-20`}
      >
        <div className="w-16 h-16 rounded-full bg-[#c4a1f5]/10 border border-[#c4a1f5]/35 flex items-center justify-center text-[#c4a1f5] mb-6">
          <ShoppingBag size={28} strokeWidth={1.5} />
        </div>
        <h1
          className={`${serif} text-4xl font-normal italic text-white tracking-tight`}
        >
          Your bag is empty.
        </h1>
        <p className="text-white/55 text-xs max-w-sm mt-2 mb-8 leading-relaxed">
          Please add items to your cart before proceeding through checkout.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="px-9 py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910] pt-20 pb-24`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header & Security Assurance */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-10 border-b border-white/[0.12]">
          <Link
            to="/cart-page"
            className="group flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-[#c4a1f5] transition-colors"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Return to Bag</span>
          </Link>

          <div className="flex items-center gap-2 px-3 py-1 border border-[#c4a1f5]/30 bg-[#c4a1f5]/10 text-[#c4a1f5] text-[10px] uppercase tracking-[0.16em] font-medium">
            <Lock size={12} />
            <span>Encrypted 256-Bit SSL Checkout</span>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="max-w-md mx-auto relative mb-12 px-6">
          <div className="absolute left-8 right-8 top-5 h-px bg-white/[0.14] -z-0" />
          <motion.div
            className="absolute left-8 top-5 h-px bg-[#c4a1f5] -z-0 origin-left"
            animate={{ width: `${((step - 1) / 2) * 78}%` }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          />

          <div className="flex items-center justify-between relative z-10">
            {[
              { num: 1, label: "Shipping" },
              { num: 2, label: "Payment" },
              { num: 3, label: "Review" },
            ].map(({ num, label }) => {
              const isDone = step > num;
              const isCurrent = step === num;
              return (
                <div key={num} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs transition-all duration-300 ${
                      isDone
                        ? "bg-[#c4a1f5] text-[#0d0910] border border-[#c4a1f5]"
                        : isCurrent
                          ? "bg-[#d9b55f] text-[#0d0910] border border-[#d9b55f] ring-4 ring-[#d9b55f]/20"
                          : "bg-[#150f1a] border border-white/[0.16] text-white/45"
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={16} /> : `0${num}`}
                  </div>
                  <span
                    className={`mt-2.5 text-[10px] font-medium uppercase tracking-[0.2em] ${
                      isCurrent
                        ? "text-[#d9b55f]"
                        : isDone
                          ? "text-[#c4a1f5]"
                          : "text-white/40"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Main Layout: Form (Left) & Live Order Summary (Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Flow Container */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="border border-white/[0.12] bg-[#150f1a] p-6 sm:p-8 md:p-10">
              <AnimatePresence mode="wait">
                {/* ── STEP 1: SHIPPING ADDRESS ── */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-end justify-between pb-4 mb-6 border-b border-white/[0.12]">
                      <div>
                        <h2
                          className={`${serif} text-3xl font-normal italic text-white tracking-tight`}
                        >
                          Delivery Details
                        </h2>
                        <p className="text-xs text-white/50 mt-1">
                          Where should we deliver your order?
                        </p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 tabular-nums">
                        Step 1 of 3
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="sm:col-span-2">
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          Full Recipient Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={addr.name}
                          onChange={(e) =>
                            setAddr({ ...addr, name: e.target.value })
                          }
                          placeholder="e.g. Abinash Rout"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={addr.email}
                          onChange={(e) =>
                            setAddr({ ...addr, email: e.target.value })
                          }
                          placeholder="name@domain.com"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={addr.phone}
                          onChange={(e) =>
                            setAddr({ ...addr, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className={inputCls}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          Street Address & Landmark *
                        </label>
                        <input
                          type="text"
                          required
                          value={addr.street}
                          onChange={(e) =>
                            setAddr({ ...addr, street: e.target.value })
                          }
                          placeholder="Flat / House No., Building Name, Street"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          City & State *
                        </label>
                        <input
                          type="text"
                          required
                          value={addr.city}
                          onChange={(e) =>
                            setAddr({ ...addr, city: e.target.value })
                          }
                          placeholder="e.g. Bhubaneswar, Odisha"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2 block">
                          PIN / Postal Code *
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          required
                          value={addr.zip}
                          onChange={(e) =>
                            setAddr({ ...addr, zip: e.target.value })
                          }
                          placeholder="6-digit PIN"
                          className={`${inputCls} font-mono`}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-7 mt-7 border-t border-white/[0.12]">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!isAddressValid}
                        className="group flex items-center gap-2.5 px-8 py-3.5 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-transparent hover:text-[#d9b55f] disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <span>Continue to Payment</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 2: PAYMENT METHOD ── */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-end justify-between pb-4 mb-6 border-b border-white/[0.12]">
                      <div>
                        <h2
                          className={`${serif} text-3xl font-normal italic text-white tracking-tight`}
                        >
                          Payment Method
                        </h2>
                        <p className="text-xs text-white/50 mt-1">
                          Select a verified payment gateway
                        </p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 tabular-nums">
                        Step 2 of 3
                      </span>
                    </div>

                    {/* Method Selector Tabs */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {[
                        { id: "upi", label: "Instant UPI", icon: Smartphone },
                        { id: "card", label: "Card", icon: CreditCard },
                        { id: "paypal", label: "PayPal", icon: Lock },
                        { id: "cash", label: "COD", icon: Banknote },
                      ].map(({ id, label, icon: Icon }) => {
                        const isSelected = paymentMethod === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPaymentMethod(id)}
                            className={`flex flex-col items-center justify-center gap-2 py-4 px-3 border transition-colors text-xs font-medium ${
                              isSelected
                                ? "bg-[#c4a1f5]/15 border-[#c4a1f5] text-[#c4a1f5]"
                                : "bg-[#0d0910] border-white/[0.12] text-white/55 hover:text-white hover:border-white/30"
                            }`}
                          >
                            <Icon size={18} strokeWidth={1.5} />
                            <span className="tracking-[0.14em] uppercase text-[10px]">
                              {label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Gateway Inputs */}
                    <div className="min-h-[170px] p-5 bg-[#0d0910]/60 border border-white/[0.1] mb-6">
                      <AnimatePresence mode="wait">
                        {paymentMethod === "upi" && (
                          <motion.div
                            key="upi"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-3"
                          >
                            <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 block">
                              Virtual Payment Address (VPA / UPI ID) *
                            </label>
                            <input
                              type="text"
                              value={upi.id}
                              onChange={(e) => setUpi({ id: e.target.value })}
                              placeholder="e.g. yourname@oksbi or mobile@paytm"
                              className={inputCls}
                            />
                            <p className="text-[11px] text-white/45 leading-relaxed">
                              Open your UPI app (Google Pay, PhonePe, Paytm) to
                              approve the collect prompt after placing the
                              order.
                            </p>
                          </motion.div>
                        )}

                        {paymentMethod === "card" && (
                          <motion.div
                            key="card"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="grid grid-cols-2 gap-3 text-xs"
                          >
                            <div className="col-span-2">
                              <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-1.5 block">
                                Cardholder Name *
                              </label>
                              <input
                                type="text"
                                value={card.name}
                                onChange={(e) =>
                                  setCard({ ...card, name: e.target.value })
                                }
                                placeholder="Name printed on card"
                                className={inputCls}
                              />
                            </div>
                            <div className="col-span-2">
                              <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-1.5 block">
                                Card Number *
                              </label>
                              <input
                                type="text"
                                maxLength={19}
                                value={card.num}
                                onChange={(e) =>
                                  setCard({ ...card, num: e.target.value })
                                }
                                placeholder="4000 1234 5678 9010"
                                className={`${inputCls} font-mono`}
                              />
                            </div>
                            <div>
                              <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-1.5 block">
                                Expiry *
                              </label>
                              <input
                                type="text"
                                maxLength={5}
                                value={card.exp}
                                onChange={(e) =>
                                  setCard({ ...card, exp: e.target.value })
                                }
                                placeholder="MM/YY"
                                className={`${inputCls} font-mono text-center`}
                              />
                            </div>
                            <div>
                              <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 mb-1.5 block">
                                CVV *
                              </label>
                              <input
                                type="password"
                                maxLength={4}
                                value={card.cvv}
                                onChange={(e) =>
                                  setCard({ ...card, cvv: e.target.value })
                                }
                                placeholder="•••"
                                className={`${inputCls} font-mono text-center`}
                              />
                            </div>
                          </motion.div>
                        )}

                        {paymentMethod === "paypal" && (
                          <motion.div
                            key="paypal"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="space-y-3"
                          >
                            <label className="text-[10px] uppercase tracking-[0.18em] text-white/55 block">
                              PayPal Verified Email Address *
                            </label>
                            <input
                              type="email"
                              value={paypal.email}
                              onChange={(e) =>
                                setPaypal({ email: e.target.value })
                              }
                              placeholder="account@paypal.com"
                              className={inputCls}
                            />
                            <p className="text-[11px] text-white/45">
                              You will be prompted to authenticate through
                              PayPal's secure gateway on the next step.
                            </p>
                          </motion.div>
                        )}

                        {paymentMethod === "cash" && (
                          <motion.div
                            key="cash"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="py-5 text-center"
                          >
                            <p className="text-sm font-medium text-[#d9b55f] mb-1">
                              Cash on Delivery Available
                            </p>
                            <p className="text-xs text-white/50 max-w-sm mx-auto">
                              Please keep ₹{totalOrder.toLocaleString("en-IN")}{" "}
                              in exact currency ready for the courier upon
                              arrival.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex justify-between items-center pt-6 border-t border-white/[0.12]">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-3 border border-white/[0.15] text-[11px] uppercase tracking-[0.18em] text-white/60 hover:text-white hover:border-white/30 transition-colors"
                      >
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!isPaymentValid()}
                        className="group flex items-center gap-2.5 px-8 py-3.5 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-transparent hover:text-[#d9b55f] disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <span>Review Order</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 3: REVIEW & PLACE ORDER ── */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    variants={fadeInVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-end justify-between pb-4 mb-6 border-b border-white/[0.12]">
                      <div>
                        <h2
                          className={`${serif} text-3xl font-normal italic text-white tracking-tight`}
                        >
                          Review &amp; Confirm
                        </h2>
                        <p className="text-xs text-white/50 mt-1">
                          Verify your details before placing the order
                        </p>
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 tabular-nums">
                        Step 3 of 3
                      </span>
                    </div>

                    {/* Verification Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="relative p-5 bg-[#0d0910]/60 border border-white/[0.12]">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#c4a1f5] hover:underline flex items-center gap-1"
                        >
                          <Edit2 size={11} />
                          <span>Edit</span>
                        </button>
                        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/45 block mb-2">
                          Ship To
                        </span>
                        <p className="text-sm font-medium text-white">
                          {addr.name}
                        </p>
                        <p className="text-xs text-white/55 mt-1 leading-relaxed">
                          {addr.street}
                          <br />
                          {addr.city}, {addr.zip}
                          <br />
                          Phone: {addr.phone}
                        </p>
                      </div>

                      <div className="relative p-5 bg-[#0d0910]/60 border border-white/[0.12]">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#c4a1f5] hover:underline flex items-center gap-1"
                        >
                          <Edit2 size={11} />
                          <span>Edit</span>
                        </button>
                        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/45 block mb-2">
                          Payment Method
                        </span>
                        <p className="text-sm font-medium text-white uppercase">
                          {paymentMethod}
                        </p>
                        <p className="text-xs text-white/55 mt-1">
                          {paymentMethod === "card" &&
                            `Card ending in •••• ${card.num.slice(-4)}`}
                          {paymentMethod === "upi" && `VPA: ${upi.id}`}
                          {paymentMethod === "paypal" && paypal.email}
                          {paymentMethod === "cash" &&
                            "Pay in cash at doorstep"}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-6 border-t border-white/[0.12]">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-3 border border-white/[0.15] text-[11px] uppercase tracking-[0.18em] text-white/60 hover:text-white hover:border-white/30 transition-colors"
                      >
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={handlePlaceOrder}
                        className="flex items-center gap-2.5 px-9 py-4 border border-[#d9b55f] bg-[#d9b55f] text-[#0d0910] text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors hover:bg-transparent hover:text-[#d9b55f] active:scale-[0.99]"
                      >
                        <ShieldCheck size={15} />
                        <span>Confirm &amp; Place Order</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Sticky Live Cart Summary */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="border border-white/[0.12] bg-[#150f1a] p-6 sm:p-7">
              <div className="flex items-baseline justify-between pb-4 border-b border-white/[0.12]">
                <h3
                  className={`${serif} text-2xl font-normal italic text-white`}
                >
                  Order Details
                </h3>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 tabular-nums">
                  {totalItemCount} {totalItemCount === 1 ? "piece" : "pieces"}
                </span>
              </div>

              {/* Item Previews list */}
              <div className="divide-y divide-white/[0.08] max-h-60 overflow-y-auto my-4 pr-1">
                {CartItem.map((item, idx) => (
                  <div
                    key={`${item.id ?? idx}-${item.size ?? ""}-${item.color ?? ""}`}
                    className="flex items-center gap-3.5 py-3"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-12 h-14 object-cover border border-white/[0.1] bg-[#0d0910] flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-white/45 mt-0.5 tabular-nums">
                        Qty: {item.quantity || 1}
                        {item.size ? ` · Size ${item.size}` : ""}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#d9b55f] tabular-nums">
                      ₹
                      {(
                        (item.price || 0) * (item.quantity || 1)
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-2.5 pt-4 border-t border-white/[0.12] text-xs text-white/55">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-medium tabular-nums">
                    ₹{totalOrder.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span className="text-emerald-400 font-semibold uppercase tracking-[0.16em] text-[10px]">
                    Free
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Taxes</span>
                  <span className="text-white/40">Included</span>
                </div>
              </div>

              {/* Final Amount */}
              <div className="flex items-baseline justify-between pt-5 mt-4 border-t border-white/[0.12]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
                  Total
                </span>
                <span
                  className={`${serif} text-3xl font-normal text-[#d9b55f] tracking-tight tabular-nums`}
                >
                  ₹{totalOrder.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Delivery Promise */}
              <div className="mt-5 p-3 bg-[#0d0910]/60 border border-white/[0.08] flex items-center gap-2.5 text-[11px] text-white/50">
                <Truck size={14} className="text-[#c4a1f5] flex-shrink-0" />
                <span>Express courier dispatch within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
