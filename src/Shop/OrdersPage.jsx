import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import HeroBanner from "../components/HeroBanner";
import Modal from "./Modal";
import { AuthContext } from "../context/AuthProvider";
import { getStorageKey } from "../utilis/Persistence";
import NoOrders from "../components/NoOrders";
import {
  Package,
  Truck,
  CheckCircle2,
  ExternalLink,
  Calendar,
  ShieldCheck,
  Copy,
  Check,
} from "lucide-react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

const serif = "font-['Instrument_Serif',Georgia,serif]";
const sans = "font-['Hanken_Grotesk',system-ui,sans-serif]";
const ease = [0.16, 1, 0.3, 1];

/* ── Order Status Timeline Component ── */
const OrderTimeline = ({ status }) => {
  const steps = [
    { label: "Ordered", desc: "Payment Confirmed" },
    { label: "Processed", desc: "Packed & Sealed" },
    { label: "Shipped", desc: "Handed to Courier" },
    { label: "Delivered", desc: "Arrived at Doorstep" },
  ];

  const currentIdx = steps.findIndex(
    (s) => s.label.toLowerCase() === (status || "").toLowerCase(),
  );
  const activeIndex = currentIdx === -1 ? 0 : currentIdx;

  return (
    <div className="w-full py-6 px-2 sm:px-6">
      <div className="relative flex items-center justify-between">
        {/* Base Timeline Track */}
        <div className="absolute left-6 right-6 top-5 -translate-y-1/2 h-px bg-white/[0.14] z-0" />

        {/* Animated Progress Fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${(activeIndex / (steps.length - 1)) * 88}%`,
          }}
          transition={{ duration: 0.8, ease }}
          className="absolute left-6 top-5 -translate-y-1/2 h-px bg-[#c4a1f5] z-0 origin-left"
        />

        {steps.map((step, idx) => {
          const isCompleted = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div key={idx} className="flex flex-col items-center relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.12 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 border ${
                  isCurrent
                    ? "bg-[#d9b55f] border-[#d9b55f] text-[#0d0910] ring-4 ring-[#d9b55f]/20"
                    : isCompleted
                      ? "bg-[#c4a1f5] border-[#c4a1f5] text-[#0d0910]"
                      : "bg-[#0d0910] border-white/[0.16] text-white/40"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={16} strokeWidth={2.2} />
                ) : (
                  `0${idx + 1}`
                )}
              </motion.div>

              <div className="text-center mt-3">
                <span
                  className={`text-[10px] font-medium uppercase tracking-[0.2em] block ${
                    isCurrent
                      ? "text-[#d9b55f]"
                      : isCompleted
                        ? "text-[#c4a1f5]"
                        : "text-white/40"
                  }`}
                >
                  {step.label}
                </span>
                <span className="hidden sm:block text-[10px] text-white/40 mt-0.5">
                  {step.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ── Main Orders Component ── */
const OrdersPage = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [mockOrders, setMockOrders] = useState([]);
  const [copiedId, setCopiedId] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!document.querySelector(`link[href="${FONT_LINK}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONT_LINK;
      document.head.appendChild(l);
    }
  }, []);

  useEffect(() => {
    const orderKey = getStorageKey("avi_orders", user);
    const stored = JSON.parse(localStorage.getItem(orderKey) || "[]");
    setMockOrders(stored);
  }, [user]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div
      className={`${sans} min-h-screen bg-[#0d0910] text-[#f4f1f8] selection:bg-[#c4a1f5] selection:text-[#0d0910]`}
      style={{
        background:
          "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(196,161,245,0.08), transparent 72%), #0d0910",
      }}
    >
      <HeroBanner title="My Orders" page="Purchase History" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header Action Bar */}
        <div className="flex items-end justify-between pb-6 mb-8 border-b border-white/[0.12]">
          <div className="flex items-baseline gap-4">
            <h2
              className={`${serif} text-3xl sm:text-4xl font-normal text-white tracking-[-0.02em]`}
            >
              Order <span className="italic text-[#c4a1f5]">history.</span>
            </h2>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 tabular-nums">
              {mockOrders.length} {mockOrders.length === 1 ? "order" : "orders"}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/50">
            <ShieldCheck size={14} className="text-[#c4a1f5]" />
            <span>Buyer Protection Guaranteed</span>
          </div>
        </div>

        {mockOrders.length === 0 ? (
          <NoOrders />
        ) : (
          <div className="flex flex-col gap-4">
            {mockOrders.map((order, i) => {
              const isDelivered = order.status === "Delivered";
              const itemCount =
                order.items?.reduce((acc, curr) => acc + (curr.qty || 1), 0) ||
                0;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4, ease }}
                  onClick={() => setSelectedOrder(order)}
                  className="group relative bg-[#150f1a] hover:bg-[#1a1321] border border-white/[0.12] hover:border-[#c4a1f5]/50 p-6 sm:p-7 cursor-pointer transition-colors duration-300"
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    {/* Left: Identification & Primary Product */}
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 border border-white/[0.12] bg-[#0d0910] flex items-center justify-center text-[#c4a1f5] flex-shrink-0">
                        <Package size={20} strokeWidth={1.5} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[11px] font-mono font-medium text-white/60">
                            {order.id}
                          </span>
                          <span className="text-white/20">·</span>
                          <span className="text-[11px] text-white/50 flex items-center gap-1.5">
                            <Calendar size={11} className="text-[#c4a1f5]" />
                            {order.date}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-[#c4a1f5] transition-colors mt-1 truncate">
                          {order.items?.[0]?.name || "Purchased Goods"}
                        </h3>

                        <p className="text-xs text-white/45 mt-0.5 tabular-nums">
                          {order.items?.length > 1
                            ? `+ ${order.items.length - 1} additional items (${itemCount} total units)`
                            : `Quantity: ${order.items?.[0]?.qty || 1} unit`}
                        </p>
                      </div>
                    </div>

                    {/* Right: Price, Status Badge, Details CTA */}
                    <div className="flex items-center justify-between lg:justify-end gap-6 w-full lg:w-auto pt-4 lg:pt-0 border-t border-white/[0.08] lg:border-t-0">
                      <div className="text-left lg:text-right">
                        <span className="text-[10px] uppercase font-medium tracking-[0.2em] text-white/45 block">
                          Total Amount
                        </span>
                        <span
                          className={`${serif} text-2xl font-normal text-[#d9b55f] tabular-nums`}
                        >
                          ₹{Number(order.total || 0).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] flex items-center gap-1.5 border ${
                            isDelivered
                              ? "bg-[#c4a1f5]/15 text-[#c4a1f5] border-[#c4a1f5]/40"
                              : "bg-[#d9b55f]/15 text-[#d9b55f] border-[#d9b55f]/40"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isDelivered
                                ? "bg-[#c4a1f5]"
                                : "bg-[#d9b55f] animate-pulse"
                            }`}
                          />
                          {order.status || "Processing"}
                        </span>

                        <div className="w-9 h-9 border border-white/[0.14] bg-transparent group-hover:border-[#c4a1f5] group-hover:text-[#c4a1f5] flex items-center justify-center text-white/50 transition-colors">
                          <ExternalLink size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Order Detail & Tracking Modal ── */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        maxWidth="max-w-[760px]"
      >
        {selectedOrder && (
          <div
            className={`${sans} flex flex-col text-[#f4f1f8] bg-[#150f1a] p-2 sm:p-4`}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/[0.12]">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] uppercase font-semibold tracking-[0.22em] text-[#c4a1f5]">
                    Order Overview
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="text-xs text-white/50">
                    {selectedOrder.date}
                  </span>
                </div>

                <h3
                  className={`${serif} text-3xl font-normal italic text-white mt-1 flex items-center gap-2.5`}
                >
                  {selectedOrder.id}
                  <button
                    onClick={() => handleCopy(selectedOrder.id)}
                    title="Copy Order ID"
                    className="p-1.5 border border-white/[0.12] hover:border-[#c4a1f5] text-white/50 hover:text-[#c4a1f5] transition-colors"
                  >
                    {copiedId ? (
                      <Check size={13} className="text-[#c4a1f5]" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </h3>
              </div>

              {/* Courier Tracking Tag */}
              <div className="px-4 py-2.5 bg-[#0d0910] border border-white/[0.12] text-right">
                <p className="text-[9px] text-white/45 uppercase tracking-[0.2em] font-medium">
                  Tracking Waybill
                </p>
                <p className="text-xs font-mono font-semibold text-[#d9b55f] mt-0.5">
                  {selectedOrder.tracking || "TRK-98241029"}
                </p>
              </div>
            </div>

            {/* Visual Shipment Timeline Stage */}
            <div className="my-6 p-5 sm:p-6 bg-[#0d0910]/60 border border-white/[0.1]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Truck size={15} className="text-[#c4a1f5]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                    Shipment Progress
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#c4a1f5]">
                  Express Courier
                </span>
              </div>
              <OrderTimeline status={selectedOrder.status} />
            </div>

            {/* Itemized Receipt Breakdown */}
            <div className="mb-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50 block mb-3">
                Purchased Items ({selectedOrder.items?.length || 0})
              </span>

              <div className="divide-y divide-white/[0.08] border border-white/[0.12] bg-[#0d0910]/40 max-h-56 overflow-y-auto">
                {selectedOrder.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 pr-4">
                      {item.img ? (
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-12 h-14 object-cover border border-white/[0.1] bg-[#0d0910] flex-shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-14 bg-[#0d0910] border border-white/[0.1] flex items-center justify-center text-white/35 flex-shrink-0">
                          <Package size={18} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-white/45 mt-0.5 tabular-nums">
                          Qty:{" "}
                          <strong className="text-white/80">
                            {item.qty || 1}
                          </strong>
                          {item.size ? ` · Size ${item.size}` : ""}
                          {item.color ? ` · ${item.color}` : ""}
                        </p>
                      </div>
                    </div>

                    <span className="text-sm font-medium text-[#d9b55f] flex-shrink-0 tabular-nums">
                      ₹
                      {((item.price || 0) * (item.qty || 1)).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Summary Footer */}
            <div className="p-4 bg-[#0d0910]/60 border border-white/[0.12] flex items-baseline justify-between mb-6">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-[0.22em] text-white/50 block">
                  Total Paid
                </span>
                <span className="text-[11px] text-white/40">
                  Taxes &amp; Shipping included
                </span>
              </div>
              <span
                className={`${serif} text-3xl font-normal text-[#d9b55f] tabular-nums`}
              >
                ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
              </span>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.12]">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-full sm:w-auto px-8 py-3.5 border border-[#d9b55f] bg-[#d9b55f] hover:bg-transparent text-[#0d0910] hover:text-[#d9b55f] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersPage;
