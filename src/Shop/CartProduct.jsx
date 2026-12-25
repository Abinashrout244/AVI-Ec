import React from "react";
import { useDispatch } from "react-redux";
import { addItem, deleteItem, removeItem } from "../utilis/CartSlice";
import { motion } from "framer-motion";
import { addToast } from "../utilis/ToastSlice";
import { Trash2, Plus, Minus, ExternalLink } from "lucide-react";

const CartProduct = ({
  id,
  seller,
  name,
  price = 0,
  img,
  size,
  color,
  quantity = 1,
  onClickProduct,
}) => {
  const total = quantity * price;
  const dispatch = useDispatch();

  const increment = () => {
    dispatch(addItem({ id, seller, name, img, price, size, color }));
    dispatch(addToast({ type: "success", message: "Quantity increased" }));
  };

  const decrement = () => {
    dispatch(removeItem({ id, size, color }));
    dispatch(
      addToast({
        type: quantity > 1 ? "info" : "warning",
        message: quantity > 1 ? "Quantity decreased" : "Removed from cart",
      }),
    );
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    dispatch(deleteItem({ id, size, color }));
    dispatch(addToast({ type: "warning", message: "Removed from cart" }));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-transparent hover:bg-[#150f1a]/60 px-2 sm:px-4 py-5 transition-colors duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* ── Product Info (Image + Details) [6 Cols on Desktop] ── */}
        <div className="md:col-span-6 flex items-center gap-4 pr-8 md:pr-2">
          {/* Thumbnail preview button */}
          <button
            type="button"
            onClick={onClickProduct}
            className="relative flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 overflow-hidden bg-[#1e1626] border border-white/[0.1] group-hover:border-[#c4a1f5]/50 transition-colors outline-none"
          >
            <img
              src={img}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute inset-0 bg-[#0d0910]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#c4a1f5]">
              <ExternalLink size={14} />
            </span>
          </button>

          {/* Description & variant chips */}
          <div className="flex flex-col min-w-0 text-left">
            {seller && (
              <span className="text-[10px] uppercase font-medium tracking-[0.16em] text-white/45 mb-1 truncate">
                {seller}
              </span>
            )}

            <button
              type="button"
              onClick={onClickProduct}
              className="text-left font-medium text-xs sm:text-sm text-white hover:text-[#c4a1f5] transition-colors line-clamp-1 leading-snug outline-none"
            >
              {name}
            </button>

            {/* Variant Badges */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {size && (
                <span className="px-2.5 py-0.5 border border-white/[0.12] bg-white/[0.03] text-[10px] font-medium text-white/60">
                  Size: <strong className="text-white">{size}</strong>
                </span>
              )}
              {color && (
                <span className="px-2.5 py-0.5 border border-white/[0.12] bg-white/[0.03] text-[10px] font-medium text-white/60">
                  Color: <strong className="text-white">{color}</strong>
                </span>
              )}
            </div>

            {/* Mobile price tag */}
            <div className="md:hidden mt-2 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-xs text-white/45">
                Unit: ₹{price?.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-semibold text-[#d9b55f]">
                ₹{total?.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* ── Unit Price [2 Cols on Desktop] ── */}
        <div className="hidden md:flex md:col-span-2 items-center justify-center text-xs font-medium text-white/70 tabular-nums">
          ₹{price?.toLocaleString("en-IN")}
        </div>

        {/* ── Quantity Controls [2 Cols on Desktop] ── */}
        <div className="flex items-center justify-between md:justify-center md:col-span-2 mt-2 md:mt-0 pt-2 md:pt-0 border-t border-white/[0.06] md:border-t-0">
          <span className="text-xs text-white/45 md:hidden font-medium">
            Quantity:
          </span>

          <div className="inline-flex items-center border border-white/[0.14] bg-[#0d0910] overflow-hidden">
            <button
              type="button"
              onClick={decrement}
              aria-label="Decrease quantity"
              className="w-8 h-8 flex items-center justify-center text-white/55 hover:text-[#c4a1f5] hover:bg-white/[0.05] active:scale-95 transition-all outline-none"
            >
              <Minus size={13} />
            </button>

            <span className="w-8 text-center text-xs font-semibold text-white select-none tabular-nums">
              {quantity}
            </span>

            <button
              type="button"
              onClick={increment}
              aria-label="Increase quantity"
              className="w-8 h-8 flex items-center justify-center text-white/55 hover:text-[#c4a1f5] hover:bg-white/[0.05] active:scale-95 transition-all outline-none"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        {/* ── Line Total & Delete Action [2 Cols on Desktop] ── */}
        <div className="hidden md:flex md:col-span-2 items-center justify-end gap-4 text-right">
          <span className="font-medium text-sm text-[#d9b55f] tabular-nums">
            ₹{total?.toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove item"
            className="p-2 text-white/35 hover:text-rose-400 transition-colors outline-none"
          >
            <Trash2 size={15} />
          </button>
        </div>

        {/* Mobile floating delete button */}
        <button
          type="button"
          onClick={handleRemove}
          aria-label="Remove item"
          className="md:hidden absolute top-5 right-2 p-1.5 text-white/35 hover:text-rose-400 transition-colors"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </motion.div>
  );
};

export default CartProduct;
