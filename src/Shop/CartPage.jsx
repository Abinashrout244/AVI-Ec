import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CartProduct from "../Shop/CartProduct";
import HeroBanner from "../components/HeroBanner";
import { Link, useNavigate } from "react-router-dom";
import Modal from "./Modal";
import { clearCart } from "../utilis/CartSlice";
import {
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
  Trash2,
  CheckCircle2,
  Lock,
  ChevronDown,
  RotateCcw,
} from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";

const INDIAN_STATES = [
  "Telangana",
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Gujarat",
  "Uttar Pradesh",
  "West Bengal",
];

const formatPrice = (price) => Number(price || 0).toLocaleString("en-IN");

const getProductImage = (product) =>
  product?.img ||
  product?.image ||
  product?.images?.[0] ||
  product?.thumbnail ||
  "";

const CartPage = () => {
  const CartItem = useSelector((store) => store?.cart?.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Quick-view modal
  const [selectedItem, setSelectedItem] = useState(null);
  const selectedProduct = selectedItem;

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState(null);

  // Shipping state
  const [selectedState, setSelectedState] = useState("Telangana");
  const [pincode, setPincode] = useState("");
  const [shippingCalculated, setShippingCalculated] = useState(false);
  const [shippingMessage, setShippingMessage] = useState("");

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_LINK}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = FONT_LINK;
    document.head.appendChild(l);
  }, []);

  // Cart calculations
  const subtotal = CartItem.reduce((total, item) => {
    return total + Number(item.price || 0) * Number(item.quantity || 1);
  }, 0);

  const totalItemsCount = CartItem.reduce((total, item) => {
    return total + Number(item.quantity || 1);
  }, 0);

  const finalTotal = Math.max(0, subtotal - discount);

  // Apply coupon
  const handleApplyCoupon = (event) => {
    event.preventDefault();

    const normalizedCode = couponCode.trim().toUpperCase();

    if (!normalizedCode) {
      setCouponMessage({
        type: "error",
        text: "Please enter a coupon code.",
      });
      return;
    }

    if (normalizedCode === "AVI10" || normalizedCode === "SAVE10") {
      const discountValue = Math.round(subtotal * 0.1);
      setDiscount(discountValue);
      setCouponMessage({
        type: "success",
        text: "10% discount applied successfully!",
      });
    } else {
      setDiscount(0);
      setCouponMessage({
        type: "error",
        text: "Invalid code. Try AVI10 for 10% off.",
      });
    }
  };

  // Check delivery PIN
  const handleCheckShipping = () => {
    setShippingCalculated(false);
    setShippingMessage("");

    if (!/^\d{6}$/.test(pincode.trim())) {
      setShippingMessage("Enter a valid 6-digit PIN code.");
      return;
    }

    setShippingCalculated(true);
    setShippingMessage(`Delivery estimate checked for ${selectedState}.`);
  };

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner title="Shopping Bag" page="Cart" />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {CartItem.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-white/[0.12] bg-[#150f1a] px-6 py-24 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#c4a1f5]/40 bg-[#c4a1f5]/10 text-[#c4a1f5]">
              <ShoppingBag size={28} strokeWidth={1.5} />
            </div>

            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
              Shopping Bag
            </p>

            <h1
              className={`${serif} text-4xl font-normal italic tracking-[-0.02em] text-white md:text-5xl`}
            >
              Your bag is currently empty.
            </h1>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/55">
              Explore our curated runway edit and add your favorite pieces to
              begin checkout.
            </p>

            <Link
              to="/shop"
              className="group mt-8 inline-flex items-center gap-2.5 border border-[#d9b55f] bg-[#d9b55f] px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0d0910] transition-colors duration-300 hover:bg-transparent hover:text-[#d9b55f]"
            >
              <span>Start Shopping</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Cart items */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              <div className="flex items-end justify-between border-b border-white/[0.12] pb-5">
                <div className="flex items-baseline gap-4">
                  <h2
                    className={`${serif} text-3xl font-normal tracking-[-0.02em] text-white sm:text-4xl`}
                  >
                    Cart <span className="italic text-[#c4a1f5]">items.</span>
                  </h2>

                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 tabular-nums">
                    {totalItemsCount} {totalItemsCount === 1 ? "item" : "items"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    dispatch(clearCart());
                    setDiscount(0);
                    setCouponMessage(null);
                  }}
                  className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-rose-400"
                >
                  <Trash2 size={13} />
                  <span>Clear Bag</span>
                </button>
              </div>

              <div className="hidden grid-cols-12 border border-white/[0.1] bg-[#150f1a] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 md:grid">
                <span className="col-span-6">Product Details</span>
                <span className="col-span-2 text-center">Price</span>
                <span className="col-span-2 text-center">Quantity</span>
                <span className="col-span-2 text-right">Subtotal</span>
              </div>

              <div className="flex flex-col gap-3">
                {CartItem.map((item, index) => (
                  <CartProduct
                    {...item}
                    key={item.id ?? index}
                    onClickProduct={() => setSelectedItem(item)}
                  />
                ))}
              </div>

              {/* Trust badges */}
              <div className="mt-2 grid grid-cols-3 border border-white/[0.1] bg-[#150f1a] p-4 text-[10px] uppercase tracking-[0.16em] text-white/55">
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck size={15} className="text-[#c4a1f5]" />
                  <span>100% Authentic</span>
                </div>

                <div className="flex items-center justify-center gap-2 border-x border-white/[0.1]">
                  <Truck size={15} className="text-[#d9b55f]" />
                  <span>Express Dispatch</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <RotateCcw size={15} className="text-[#c4a1f5]" />
                  <span>7-Day Return</span>
                </div>
              </div>

              {/* Delivery estimate */}
              <div className="mt-2 border border-white/[0.12] bg-[#150f1a] p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <Truck size={15} className="text-[#c4a1f5]" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                    Delivery Estimate
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="relative">
                    <select
                      value="India"
                      disabled
                      aria-label="Country"
                      className="w-full appearance-none border border-white/[0.12] bg-[#0d0910] px-4 py-2.5 text-xs text-white/55 outline-none"
                    >
                      <option value="India" className="bg-[#150f1a]">
                        India (Domestic)
                      </option>
                    </select>
                  </div>

                  <div className="relative">
                    <select
                      value={selectedState}
                      onChange={(event) => {
                        setSelectedState(event.target.value);
                        setShippingCalculated(false);
                        setShippingMessage("");
                      }}
                      aria-label="State"
                      className="w-full cursor-pointer appearance-none border border-white/[0.12] bg-[#0d0910] px-4 py-2.5 text-xs text-white outline-none transition-colors focus:border-[#c4a1f5]"
                    >
                      {INDIAN_STATES.map((state) => (
                        <option
                          key={state}
                          value={state}
                          className="bg-[#150f1a]"
                        >
                          {state}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={14}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40"
                    />
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pincode}
                      onChange={(event) => {
                        setPincode(
                          event.target.value.replace(/\D/g, "").slice(0, 6),
                        );
                        setShippingCalculated(false);
                        setShippingMessage("");
                      }}
                      placeholder="6-digit PIN"
                      aria-label="Delivery PIN code"
                      className="w-full border border-white/[0.12] bg-[#0d0910] px-4 py-2.5 text-xs text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#c4a1f5]"
                    />

                    <button
                      type="button"
                      onClick={handleCheckShipping}
                      className="flex-shrink-0 border border-white/[0.16] bg-transparent px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#c4a1f5] hover:bg-[#c4a1f5] hover:text-[#0d0910]"
                    >
                      Check
                    </button>
                  </div>
                </div>

                {shippingMessage && (
                  <p
                    className={`mt-3 flex items-center gap-1.5 text-xs font-medium ${
                      shippingCalculated ? "text-[#c4a1f5]" : "text-rose-400"
                    }`}
                  >
                    {shippingCalculated && <CheckCircle2 size={13} />}
                    <span>{shippingMessage}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Order summary */}
            <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
              <div className="flex flex-col gap-6 border border-white/[0.12] bg-[#150f1a] p-6 md:p-8">
                <h3
                  className={`${serif} border-b border-white/[0.12] pb-4 text-3xl font-normal italic tracking-[-0.02em] text-white`}
                >
                  Order Summary
                </h3>

                {/* Coupon */}
                <form onSubmit={handleApplyCoupon} className="space-y-2.5">
                  <label className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">
                    <Tag size={12} className="text-[#c4a1f5]" />
                    Promotional Voucher
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value)}
                      placeholder="e.g. AVI10"
                      className="w-full border border-white/[0.12] bg-[#0d0910] px-4 py-2.5 font-mono text-xs uppercase text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#c4a1f5]"
                    />

                    <button
                      type="submit"
                      className="border border-white/[0.16] bg-transparent px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-[#c4a1f5] hover:bg-[#c4a1f5] hover:text-[#0d0910]"
                    >
                      Apply
                    </button>
                  </div>

                  {couponMessage && (
                    <p
                      className={`mt-1 text-[11px] ${
                        couponMessage.type === "success"
                          ? "text-[#c4a1f5]"
                          : "text-rose-400"
                      }`}
                    >
                      {couponMessage.text}
                    </p>
                  )}
                </form>

                {/* Price breakdown */}
                <div className="flex flex-col gap-3 border-y border-white/[0.12] py-5 text-xs">
                  <div className="flex items-center justify-between text-white/55">
                    <span>Bag Subtotal</span>
                    <span className="font-medium text-white tabular-nums">
                      ₹{formatPrice(subtotal)}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex items-center justify-between text-[#c4a1f5]">
                      <span>Promotional Discount (10%)</span>
                      <span className="font-medium tabular-nums">
                        - ₹{formatPrice(discount)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-white/55">
                    <span>Estimated Shipping</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c4a1f5]">
                      Free
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-white/55">
                    <span>Estimated Taxes &amp; GST</span>
                    <span className="text-white/40">Included</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                      Total Payable
                    </span>
                    <span className="text-[10px] text-white/35">
                      All local taxes included
                    </span>
                  </div>

                  <span
                    className={`${serif} text-3xl font-normal tracking-tight text-[#d9b55f] tabular-nums md:text-4xl`}
                  >
                    ₹{formatPrice(finalTotal)}
                  </span>
                </div>

                {/* Checkout */}
                <button
                  type="button"
                  onClick={() => navigate("/checkout")}
                  className="group flex w-full items-center justify-center gap-2.5 border border-[#d9b55f] bg-[#d9b55f] py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0d0910] transition-colors duration-300 hover:bg-transparent hover:text-[#d9b55f] active:scale-[0.98]"
                >
                  <Lock size={14} />
                  <span>Secure Checkout</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-center text-[10px] text-white/40">
                  <ShieldCheck size={13} className="text-[#c4a1f5]" />
                  <span>256-bit encrypted checkout with bank-grade safety</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Product quick-view modal */}
      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        maxWidth="max-w-[760px]"
      >
        {selectedProduct && selectedItem && (
          <div
            className={`${sans} flex w-full flex-col gap-6 bg-[#150f1a] p-2 text-[#f4f1f8] md:flex-row`}
          >
            {/* Product image */}
            <div className="flex aspect-square w-full items-center justify-center border border-white/[0.12] bg-[#0d0910] p-6 md:w-1/2">
              {getProductImage(selectedProduct) ? (
                <img
                  src={getProductImage(selectedProduct)}
                  alt={selectedProduct.name || "Product"}
                  className="max-h-full max-w-full object-contain drop-shadow-2xl"
                />
              ) : (
                <ShoppingBag size={48} className="text-white/25" />
              )}
            </div>

            {/* Product information */}
            <div className="flex w-full flex-col justify-between gap-4 md:w-1/2">
              <div>
                <span className="border border-[#c4a1f5]/35 bg-[#c4a1f5]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#c4a1f5]">
                  {selectedProduct.seller || "Official Brand"}
                </span>

                <h3
                  className={`${serif} mt-3 text-3xl font-normal italic leading-tight text-white`}
                >
                  {selectedProduct.name || "Product"}
                </h3>

                <div className="mt-3 flex items-baseline gap-3">
                  <span
                    className={`${serif} text-3xl font-normal text-[#d9b55f] tabular-nums`}
                  >
                    ₹{formatPrice(selectedProduct.price)}
                  </span>

                  {(selectedProduct.ratings ?? selectedProduct.rating) !=
                    null && (
                    <span className="border border-white/[0.14] px-2 py-0.5 text-[10px] font-medium text-white/70">
                      {selectedProduct.ratings ?? selectedProduct.rating} ★
                    </span>
                  )}
                </div>

                {(selectedItem.size || selectedItem.color) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                    {selectedItem.size && (
                      <span className="border border-white/[0.12] bg-[#0d0910] px-3 py-1 text-white/55">
                        Size:{" "}
                        <strong className="text-white">
                          {selectedItem.size}
                        </strong>
                      </span>
                    )}

                    {selectedItem.color && (
                      <span className="border border-white/[0.12] bg-[#0d0910] px-3 py-1 text-white/55">
                        Color:{" "}
                        <strong className="text-white">
                          {selectedItem.color}
                        </strong>
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-white/55">
                  {selectedProduct.description ||
                    "Experience top-tier quality with this piece from our curated runway line."}
                </p>
              </div>

              <div className="flex gap-3 border-t border-white/[0.12] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 border border-white/[0.16] bg-transparent py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:border-[#c4a1f5] hover:text-[#c4a1f5]"
                >
                  Close
                </button>

                <Link
                  to={`/shop/${selectedProduct.id}`}
                  onClick={() => setSelectedItem(null)}
                  className="flex flex-1 items-center justify-center gap-1.5 border border-[#d9b55f] bg-[#d9b55f] py-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0d0910] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
                >
                  <span>Product Details</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CartPage;
