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
}

const categories = ["All", "Food & Spices", "Groceries", "Apparel", "Skincare", "Bakery"] as const;

const initialOrders: SimulatedOrder[] = [
  { id: "HY-1042", customer: "Ananya Nair", city: "Kochi", itemsSummary: "Wayanad Green Cardamom × 2", total: 680, status: "Packing" },
  { id: "HY-1041", customer: "Rahul Menon", city: "Thiruvananthapuram", itemsSummary: "Daily Fresh Produce Basket × 1", total: 499, status: "Confirmed (Demo)" },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function EcommerceDemo() {
  const [viewMode, setViewMode] = useState<"store" | "admin">("store");
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [cart, setCart] = useState<CartItem[]>([{ product: demoStoreProducts[0], qty: 1 }]);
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
    const summary = cart.map((item) => `${item.product.name} × ${item.qty}`).join(", ");
    const newOrder: SimulatedOrder = {
      id: `HY-${1043 + orders.length}`,
      customer: customerName.trim() || "Demo Shopper",
      city: customerCity.trim() || "Kerala",
      itemsSummary: summary,
      total: cartTotal,
      status: "Confirmed (Demo)",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setReceipt(newOrder);
    setCart([]);
    setCheckoutOpen(false);
    setCustomerName("");
    setCustomerCity("");
  };

  return (
    <div className="rounded-3xl border border-[#E6E3F2] bg-white shadow-xl shadow-[#09091B]/[0.05] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E3F2] bg-[#FAF9FF] px-4 py-3.5 sm:px-6">
        <div className="flex items-center rounded-xl border border-[#E6E3F2] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode("store")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === "store" ? "bg-[#632BDB] text-white" : "text-[#5C5F7A] hover:text-[#0F1021]"
            }`}
          >
            <Store className="size-3.5" aria-hidden="true" />
            <span>Customer Storefront</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("admin")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === "admin" ? "bg-[#09091B] text-white" : "text-[#5C5F7A] hover:text-[#0F1021]"
            }`}
          >
            <ClipboardList className="size-3.5" aria-hidden="true" />
            <span>Admin Orders ({orders.length})</span>
          </button>
        </div>
        <p className="text-xs text-[#5C5F7A]">
          Interactive Demo — <span className="font-semibold text-[#0F1021]">No real payments processed</span>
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
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#E6E3F2]">
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E6E3F2]">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectedCategory === cat
                        ? "bg-[#09091B] text-white"
                        : "bg-[#FAF9FF] text-[#5C5F7A] hover:text-[#0F1021] border border-[#E6E3F2]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {visibleProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E3F2] bg-white transition-all hover:border-[#632BDB]/40 hover:shadow-md"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#FAF9FF]">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C5F7A]">
                        {product.category}
                      </p>
                      <h4 className="mt-0.5 font-display text-sm font-bold text-[#0F1021] line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#5C5F7A]">{product.unit}</p>
                      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold text-[#0F1021] tabular-nums">
                          {formatInr(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#09091B] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#632BDB] transition-colors"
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

            <div className="lg:col-span-4 flex flex-col bg-[#FAF9FF]/70 p-4 sm:p-6">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E6E3F2]">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="size-4 text-[#632BDB]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#0F1021]">
                    Shopping Cart ({cartCount})
                  </h3>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="text-xs font-medium text-[#5C5F7A] hover:text-rose-600"
                  >
                    Clear
                  </button>
                )}
              </div>

              {receipt ? (
                <div className="my-auto py-8 text-center">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#E8DFFF] text-[#632BDB]">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#0F1021]">
                    Order {receipt.id} Placed
                  </h4>
                  <p className="mt-1 text-xs text-[#5C5F7A]">Demo simulation only — no payment charged.</p>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setViewMode("admin")}
                      className="w-full rounded-xl bg-[#09091B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#632BDB]"
                    >
                      View in Admin Orders
                    </button>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="w-full rounded-xl border border-[#E6E3F2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F1021]"
                    >
                      Start Another Demo Order
                    </button>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="my-auto py-10 text-center">
                  <ShoppingBag className="mx-auto size-8 text-slate-300" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-[#0F1021]">Your demo cart is empty</p>
                </div>
              ) : (
                <>
                  <ul className="mt-4 space-y-3 flex-1 max-h-64 overflow-y-auto pr-1">
                    {cart.map(({ product, qty }) => (
                      <li key={product.id} className="flex items-center gap-3 rounded-xl border border-[#E6E3F2] bg-white p-2.5">
                        <img src={product.image} alt={product.imageAlt} className="size-12 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#0F1021] truncate">{product.name}</p>
                          <p className="font-mono text-xs font-bold text-[#632BDB] tabular-nums">{formatInr(product.price * qty)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button type="button" onClick={() => updateQty(product.id, -1)} aria-label="Decrease" className="inline-flex size-6 items-center justify-center rounded-md border border-[#E6E3F2]">
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center font-mono text-xs font-semibold tabular-nums">{qty}</span>
                          <button type="button" onClick={() => updateQty(product.id, 1)} aria-label="Increase" className="inline-flex size-6 items-center justify-center rounded-md border border-[#E6E3F2]">
                            <Plus className="size-3" />
                          </button>
                          <button type="button" onClick={() => removeItem(product.id)} aria-label="Remove" className="ml-0.5 inline-flex size-6 items-center justify-center rounded-md text-[#5C5F7A] hover:text-rose-600">
                            <Trash2 className="size-3" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 border-t border-[#E6E3F2] pt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5C5F7A]">Subtotal</span>
                      <span className="font-mono text-lg font-bold text-[#0F1021] tabular-nums">{formatInr(cartTotal)}</span>
                    </div>
                    {checkoutOpen ? (
                      <form onSubmit={handleSimulatedCheckout} className="space-y-2.5">
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Your name (optional)"
                          className="w-full rounded-lg border border-[#E6E3F2] bg-white px-3 py-2 text-xs outline-none focus:border-[#632BDB]"
                        />
                        <input
                          type="text"
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          placeholder="Delivery city (e.g., Kochi)"
                          className="w-full rounded-lg border border-[#E6E3F2] bg-white px-3 py-2 text-xs outline-none focus:border-[#632BDB]"
                        />
                        <div className="flex gap-2">
                          <button type="submit" className="flex-1 rounded-xl bg-[#632BDB] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#5220C2]">
                            Confirm Demo Order
                          </button>
                          <button type="button" onClick={() => setCheckoutOpen(false)} className="rounded-xl border border-[#E6E3F2] bg-white px-3 py-2.5 text-xs font-semibold text-[#5C5F7A]">
                            Back
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCheckoutOpen(true)}
                        className="w-full rounded-xl bg-[#632BDB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#5220C2] transition-colors"
                      >
                        Proceed to Demo Checkout
                      </button>
                    )}
                    <Link href="/contact?service=E-commerce+Website" className="block text-center text-xs font-semibold text-[#632BDB] hover:underline">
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
            className="p-4 sm:p-6 overflow-x-auto"
          >
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E3F2] text-[11px] font-mono uppercase tracking-wider text-[#5C5F7A]">
                  <th className="py-3 pr-4">Order ID</th>
                  <th className="py-3 pr-4">Customer</th>
                  <th className="py-3 pr-4">Items</th>
                  <th className="py-3 pr-4">City</th>
                  <th className="py-3 pr-4 text-right">Amount</th>
                  <th className="py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3F2]">
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 pr-4 font-mono text-xs font-bold text-[#632BDB] whitespace-nowrap">{order.id}</td>
                    <td className="py-3 pr-4 font-semibold text-[#0F1021] whitespace-nowrap">{order.customer}</td>
                    <td className="py-3 pr-4 text-xs text-[#5C5F7A]">{order.itemsSummary}</td>
                    <td className="py-3 pr-4 text-xs text-[#5C5F7A] whitespace-nowrap">{order.city}</td>
                    <td className="py-3 pr-4 text-right font-mono text-xs font-bold text-[#0F1021] tabular-nums">{formatInr(order.total)}</td>
                    <td className="py-3 text-right text-xs font-semibold text-[#632BDB] whitespace-nowrap">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
