import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Heart, ShoppingBag, Sparkles } from "lucide-react";
import { addItem } from "../utilis/CartSlice";
import { toggleWishlist } from "../utilis/WishlistSlice";
import { addToast } from "../utilis/ToastSlice";
import { RUNWAY_ITEMS, getProductById } from "../utilis/runwayCatalog";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";

const inr = (v) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(v) || 0);

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((store) => store?.wishlist?.items || []);

  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || "Standard",
  );

  useEffect(() => {
    if (!document.querySelector(`link[href="${FONT_LINK}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONT_LINK;
      document.head.appendChild(l);
    }
  }, []);

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, product]);

  if (!product) {
    return (
      <div
        className={`${sans} flex min-h-screen flex-col items-center justify-center bg-[#0d0910] px-6 text-center text-[#f4f1f8]`}
      >
        <h1 className={`${serif} text-4xl italic text-white`}>
          Piece not found.
        </h1>
        <p className="mt-2 text-xs text-white/50">
          We couldn’t find a product matching “{id}”.
        </p>
        <Link
          to="/shop"
          className="mt-8 border border-[#d9b55f] bg-[#d9b55f] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0d0910] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
        >
          Back to Runway
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const related = RUNWAY_ITEMS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    dispatch(
      addItem({
        id: product.id,
        seller: product.vendor,
        name: product.name,
        img: product.image,
        price: product.price,
        size: selectedSize,
        color: "",
      }),
    );
    dispatch(
      addToast({
        type: "success",
        message: `${product.name} (${selectedSize}) added to cart`,
      }),
    );
  };

  const handleWishlist = () => {
    dispatch(
      toggleWishlist({
        id: product.id,
        name: product.name,
        img: product.image,
        price: product.price,
        category: product.category,
        seller: product.vendor,
      }),
    );
    dispatch(
      addToast({
        type: isWishlisted ? "info" : "success",
        message: isWishlisted ? "Removed from wishlist" : "Saved to wishlist",
      }),
    );
  };

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] px-4 pb-20 pt-28 text-[#f4f1f8] sm:px-6 md:px-10`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Back link */}
        <Link
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/55 transition-colors hover:text-[#c4a1f5]"
        >
          <ArrowLeft size={14} />
          <span>Back to Runway</span>
        </Link>

        {/* Product Detail Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Image */}
          <div className="md:col-span-6">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-white/[0.12] bg-[#150f1a] p-8">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
              />
              <span className="absolute left-4 top-4 border border-[#c4a1f5]/35 bg-[#0d0910]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#c4a1f5]">
                {product.category}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center md:col-span-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/45">
              {product.vendor}
            </p>

            <h1
              className={`${serif} mt-2 text-5xl font-normal italic leading-none tracking-[-0.02em] text-white md:text-6xl`}
            >
              {product.name}
            </h1>

            <p className={`${serif} mt-5 text-3xl text-[#d9b55f] tabular-nums`}>
              {inr(product.price)}
            </p>

            <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-white/60">
              {product.description}
            </p>

            {/* Size picker */}
            <div className="mt-8">
              <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.22em] text-white/55">
                {product.legend}:{" "}
                <strong className="text-white">{selectedSize}</strong>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[42px] min-w-[48px] rounded-full border px-4 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#c4a1f5] bg-[#c4a1f5] text-[#0d0910]"
                          : "border-white/[0.16] bg-transparent text-white/75 hover:border-[#c4a1f5]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2.5 border border-[#d9b55f] bg-[#d9b55f] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0d0910] transition-colors hover:bg-transparent hover:text-[#d9b55f]"
              >
                <ShoppingBag size={15} />
                <span>Add to bag</span>
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                aria-label="Toggle wishlist"
                className={`flex h-[52px] w-[52px] items-center justify-center border transition-colors ${
                  isWishlisted
                    ? "border-[#c4a1f5] bg-[#c4a1f5]/15 text-[#c4a1f5]"
                    : "border-white/[0.16] text-white/65 hover:border-[#c4a1f5] hover:text-[#c4a1f5]"
                }`}
              >
                <Heart
                  size={18}
                  className={isWishlisted ? "fill-[#c4a1f5]" : ""}
                />
              </button>
            </div>

            <Link
              to={`/shop?item=${encodeURIComponent(product.id)}`}
              className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#c4a1f5] transition-colors hover:text-white"
            >
              <Sparkles size={13} />
              <span>View this piece on the Runway</span>
            </Link>
          </div>
        </div>

        {/* Related Pieces */}
        <div className="mt-20 border-t border-white/[0.12] pt-12">
          <h2 className={`${serif} mb-8 text-3xl italic text-white`}>
            More from the runway
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/shop/${item.id}`}
                className="group block"
              >
                <div className="aspect-[3/4] overflow-hidden border border-white/[0.1] bg-[#150f1a] p-4 transition-colors group-hover:border-[#c4a1f5]/50">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 text-xs font-medium text-white group-hover:text-[#c4a1f5]">
                  {item.name}
                </p>
                <p className={`${serif} mt-0.5 text-lg text-[#d9b55f]`}>
                  {inr(item.price)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
