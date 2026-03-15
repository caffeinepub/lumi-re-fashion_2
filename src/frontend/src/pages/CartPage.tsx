import { Button } from "@/components/ui/button";
import { useLocalCart } from "@/context/LocalCartContext";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type CheckoutStep = "cart" | "checkout" | "confirmed";

export default function CartPage() {
  const { items, subtotal, removeItem, updateQty, clearCart, formatPrice } =
    useLocalCart();
  const [step, setStep] = useState<CheckoutStep>("cart");
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      setStep("confirmed");
      setSubmitting(false);
    }, 1200);
  }

  return (
    <div className="pt-20">
      <section className="py-16 px-6 text-center bg-secondary">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Your Selection
        </p>
        <h1 className="font-display text-5xl font-medium">Shopping Cart</h1>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {step === "confirmed" ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
              data-ocid="cart.success_state"
            >
              <div className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center mx-auto mb-8">
                <svg
                  aria-hidden="true"
                  className="w-7 h-7 text-background"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="font-display text-4xl font-medium mb-4">
                Order Confirmed
              </h2>
              <p className="font-body text-sm text-muted-foreground mb-10">
                Thank you for your order. We&apos;ll be in touch soon.
              </p>
              <Link to="/shop">
                <Button className="rounded-none px-10 py-6 font-body text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90">
                  Continue Shopping
                </Button>
              </Link>
            </motion.div>
          ) : step === "checkout" ? (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              className="max-w-lg mx-auto"
            >
              <h2 className="font-display text-3xl font-medium mb-10">
                Checkout
              </h2>
              <form onSubmit={handleCheckout} className="space-y-6">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="font-body text-xs tracking-widest uppercase block mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    required
                    data-ocid="cart.name_input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="font-body text-xs tracking-widest uppercase block mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    required
                    type="email"
                    data-ocid="cart.email_input"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="font-body text-xs tracking-widest uppercase block mb-2"
                  >
                    Shipping Address
                  </label>
                  <textarea
                    id="checkout-address"
                    required
                    data-ocid="cart.address_input"
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    rows={3}
                    className="w-full border border-border px-4 py-3 font-body text-sm bg-background focus:outline-none focus:border-foreground transition-colors resize-none"
                    placeholder="Street address, city, country"
                  />
                </div>
                <div className="border-t border-border pt-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between font-semibold text-base">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep("cart")}
                    className="flex-1 rounded-none py-6 font-body text-xs tracking-widest uppercase"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    data-ocid="cart.submit_button"
                    className="flex-1 rounded-none py-6 font-body text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90"
                  >
                    {submitting ? "Placing Order…" : "Place Order"}
                  </Button>
                </div>
              </form>
            </motion.div>
          ) : items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="cart.empty_state"
              className="text-center py-24"
            >
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-6" />
              <h2 className="font-display text-3xl font-medium mb-4">
                Your cart is empty
              </h2>
              <p className="font-body text-sm text-muted-foreground mb-8">
                Looks like you haven&apos;t added any items yet.
              </p>
              <Link to="/shop">
                <Button className="rounded-none px-10 py-6 font-body text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90">
                  Start Shopping
                </Button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="cart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-3 gap-12"
            >
              <div className="md:col-span-2 space-y-6">
                <AnimatePresence>
                  {items.map((item, i) => (
                    <motion.div
                      key={item.product.id}
                      data-ocid={`cart.item.${i + 1}`}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex gap-4 border-b border-border pb-6"
                    >
                      <div className="w-24 h-32 flex-shrink-0 bg-secondary overflow-hidden">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1 capitalize">
                          {item.product.category}
                        </p>
                        <h3 className="font-display text-lg font-medium mb-2">
                          {item.product.name}
                        </h3>
                        <p className="font-body text-sm font-medium mb-4">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(item.product.id, item.quantity - 1)
                            }
                            className="h-8 w-8 border border-border hover:border-foreground transition-colors flex items-center justify-center"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-body text-sm">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(item.product.id, item.quantity + 1)
                            }
                            className="h-8 w-8 border border-border hover:border-foreground transition-colors flex items-center justify-center"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            data-ocid={`cart.remove_button.${i + 1}`}
                            onClick={() => removeItem(item.product.id)}
                            className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <div className="md:col-span-1">
                <div className="border border-border p-8 sticky top-24">
                  <h2 className="font-display text-xl font-medium mb-6">
                    Order Summary
                  </h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between font-medium">
                      <span>Total</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                  </div>
                  <Button
                    data-ocid="cart.checkout_button"
                    onClick={() => setStep("checkout")}
                    className="w-full rounded-none py-6 font-body text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
