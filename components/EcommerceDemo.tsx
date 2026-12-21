"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  ClipboardList,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Store,
  Trash2,
  X,
} from "lucide-react";
import { demoStoreProducts, type DemoStoreProduct } from "@/lib/solutionsData";

interface CartItem {
  product: DemoStoreProduct;
  qty: number;
}

interface SimulatedOrder {
  id: string;
  customer: string;
  city: string;
  itemsSummary: string;
  total: number;
  status: "Confirmed (Demo)" | "Packing";
  time: string;
}

const categories = ["All", "Food & Spices", "Groceries", "Apparel", "Skincare", "Bakery"] as const;

const initialOrders: SimulatedOrder[] = [
  {
    id: "HY-1042",
    customer: "Ananya Nair",
    city: "Kochi",
    itemsSummary: "Wayanad Green Cardamom × 2",
    total: 680,
    status: "Packing",
    time: "Sample order",
  },
  {
    id: "HY-1041",
    customer: "Rahul Menon",
    city: "Thiruvananthapuram",
    itemsSummary: "Daily Fresh Produce Basket × 1",
    total: 499,
    status: "Confirmed (Demo)",
    time: "Sample order",
  },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function EcommerceDemo() {
  const [viewMode, setViewMode] = useState<"store" | "admin">("store");
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [activeProduct, setActiveProduct] = useState<DemoStoreProduct | null>(null);
  const [cart, setCart] = useState<CartItem[]>([
    { product: demoStoreProducts[0], qty: 1 },
  ]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [orders, setOrders] = useState<SimulatedOrder[]>(initialOrders);
  const [receipt, setReceipt] = useState<SimulatedOrder | null>(null);

  const visibleProducts =
    selectedCategory === "All"
      ? demoStoreProducts
      : demoStoreProducts.filter((p) => p.category === selectedCategory);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  const addToCart = (product: DemoStoreProduct) => {
    setReceipt(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleSimulatedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const summary = cart
      .map((item) => `${item.product.name} × ${item.qty}`)
      .join(", ");
    const orderNumber = `HY-${1043 + orders.length}`;
    const newOrder: SimulatedOrder = {
      id: orderNumber,
      customer: customerName.trim() || "Demo Shopper",
      city: customerCity.trim() || "Kerala",
      itemsSummary: summary,
      total: cartTotal,
      status: "Confirmed (Demo)",
      time: "Just now",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setReceipt(newOrder);
    setCart([]);
    setCheckoutOpen(false);
    setCustomerName("");
    setCustomerCity("");
  };

  return (
    <div className="rounded-3xl border border-[#E5E7EB] bg-white shadow-xl shadow-[#101426]/[0.05] overflow-hidden">
      {/* Top Simulator Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#F8F9FC] px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xl border border-[#E5E7EB] bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode("store")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === "store"
                  ? "bg-[#635BFF] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
              }`}
            >
              <Store className="size-3.5" aria-hidden="true" />
              <span>Customer Storefront</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("admin")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === "admin"
                  ? "bg-[#101426] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
              }`}
            >
              <ClipboardList className="size-3.5" aria-hidden="true" />
              <span>Admin Orders ({orders.length})</span>
            </button>
          </div>
        </div>

        <p className="text-xs font-medium text-[#64748B]">
          Interactive Demo — <span className="text-[#111827] font-semibold">No real payments processed</span>
        </p>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "store" ? (
          <motion.div
            key="store"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-12"
          >
            {/* Left — Product Listing */}
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#E5E7EB]">
              {/* Category Filter */}
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E5E7EB]">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      selectedCategory === cat
                        ? "bg-[#101426] text-white"
                        : "bg-[#F8F9FC] text-[#64748B] hover:text-[#111827] border border-[#E5E7EB]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Active Product Quick View */}
              <AnimatePresence>
                {activeProduct && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-4 flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#635BFF]/25 bg-[#635BFF]/[0.03] p-4"
                  >
                    <img
                      src={activeProduct.image}
                      alt={activeProduct.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-28 w-full sm:w-28 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#635BFF]">
                            {activeProduct.category} · {activeProduct.unit}
                          </p>
                          <h4 className="font-display text-base font-bold text-[#111827]">
                            {activeProduct.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveProduct(null)}
                          aria-label="Close product detail"
                          className="rounded-md p-1 text-[#64748B] hover:bg-white hover:text-[#111827]"
                        >
                          <X className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {activeProduct.description}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-base font-bold text-[#111827] tabular-nums">
                          {formatInr(activeProduct.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(activeProduct)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#4F46E5] transition-colors"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </button>
                        <span className="text-[11px] font-medium text-[#009B86]">
                          {activeProduct.stockNote}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Product Grid */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {visibleProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#635BFF]/40 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F9FC] text-left"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                    <div className="flex flex-1 flex-col p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        {product.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="mt-0.5 text-left font-display text-sm font-bold text-[#111827] hover:text-[#635BFF] transition-colors line-clamp-1"
                      >
                        {product.name}
                      </button>
                      <p className="mt-0.5 text-xs text-[#64748B]">{product.unit}</p>
                      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold text-[#111827] tabular-nums">
                          {formatInr(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#101426] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#635BFF]"
                        >
                          <Plus className="size-3" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Live Shopping Cart & Simulated Checkout */}
            <div className="lg:col-span-4 flex flex-col bg-[#F8F9FC]/60 p-4 sm:p-6">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="size-4 text-[#635BFF]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#111827]">
                    Shopping Cart ({cartCount})
                  </h3>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="text-xs font-medium text-[#64748B] hover:text-rose-600 transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>

              {receipt ? (
                <div className="my-auto py-8 text-center">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#00C2A8]/15 text-[#009B86]">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#111827]">
                    Order {receipt.id} Placed
                  </h4>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Demo simulation only — no real payment was charged.
                  </p>
                  <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-left text-xs space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">Customer</span>
                      <span className="font-semibold text-[#111827]">{receipt.customer}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">City</span>
                      <span className="font-semibold text-[#111827]">{receipt.city}</span>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-[#E5E7EB] pt-1.5">
                      <span className="text-[#64748B]">Total</span>
                      <span className="font-mono font-bold text-[#111827] tabular-nums">
                        {formatInr(receipt.total)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setViewMode("admin")}
                      className="w-full rounded-xl bg-[#101426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#635BFF] transition-colors"
                    >
                      View in Admin Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:bg-[#F8F9FC]"
                    >
                      Start Another Demo Order
                    </button>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="my-auto py-10 text-center">
                  <ShoppingBag className="mx-auto size-8 text-slate-300" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-[#111827]">Your demo cart is empty</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Tap &ldquo;Add&rdquo; on any product to try checkout.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="mt-4 space-y-3 flex-1 max-h-64 overflow-y-auto pr-1">
                    {cart.map(({ product, qty }) => (
                      <li
                        key={product.id}
                        className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-2.5"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="size-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#111827] truncate">
                            {product.name}
                          </p>
                          <p className="font-mono text-xs font-bold text-[#635BFF] tabular-nums">
                            {formatInr(product.price * qty)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="inline-flex size-6 items-center justify-center rounded-md border border-[#E5E7EB] text-[#111827] hover:bg-[#F8F9FC]"
                          >
                            <Minus className="size-3" aria-hidden="true" />
                          </button>
                          <span className="w-5 text-center font-mono text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="inline-flex size-6 items-center justify-center rounded-md border border-[#E5E7EB] text-[#111827] hover:bg-[#F8F9FC]"
                          >
                            <Plus className="size-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="ml-0.5 inline-flex size-6 items-center justify-center rounded-md text-[#64748B] hover:text-rose-600"
                          >
                            <Trash2 className="size-3" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 border-t border-[#E5E7EB] pt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#64748B]">Subtotal</span>
                      <span className="font-mono text-lg font-bold text-[#111827] tabular-nums">
                        {formatInr(cartTotal)}
                      </span>
                    </div>

                    {checkoutOpen ? (
                      <form onSubmit={handleSimulatedCheckout} className="space-y-2.5">
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Your name (optional)"
                          className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#635BFF]"
                        />
                        <input
                          type="text"
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          placeholder="Delivery city (e.g., Kollam)"
                          className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#111827] outline-none focus:border-[#635BFF]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="flex-1 rounded-xl bg-[#00C2A8] px-4 py-2.5 text-xs font-bold text-[#101426] hover:bg-[#00b098] transition-colors"
                          >
                            Confirm Demo Order
                          </button>
                          <button
                            type="button"
                            onClick={() => setCheckoutOpen(false)}
                            className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-xs font-semibold text-[#64748B]"
                          >
                            Back
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCheckoutOpen(true)}
                        className="w-full rounded-xl bg-[#635BFF] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#4F46E5] transition-colors"
                      >
                        Proceed to Demo Checkout
                      </button>
                    )}

                    <Link
                      href="/contact?service=E-commerce+Website"
                      className="block text-center text-xs font-semibold text-[#635BFF] hover:text-[#111827] transition-colors"
                    >
                      Want a store like this? Get a quote →
                    </Link>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="p-4 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  Store Admin Orders Queue
                </h3>
                <p className="text-xs text-[#64748B]">
                  Orders placed in the Customer Storefront tab appear here immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode("store")}
                className="rounded-lg border border-[#E5E7EB] bg-[#F8F9FC] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:border-[#635BFF]/40"
              >
                ← Back to Storefront
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    <th className="py-3 pr-4">Order ID</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Items</th>
                    <th className="py-3 pr-4">City</th>
                    <th className="py-3 pr-4 text-right">Amount</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#F8F9FC]/70">
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#635BFF] whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-[#111827] whitespace-nowrap">
                        {order.customer}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#64748B] max-w-xs truncate">
                        {order.itemsSummary}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#64748B] whitespace-nowrap">
                        {order.city}
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono text-xs font-bold text-[#111827] tabular-nums whitespace-nowrap">
                        {formatInr(order.total)}
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <span className="inline-flex items-center rounded-md bg-[#00C2A8]/12 px-2 py-1 text-[11px] font-semibold text-[#009B86]">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
