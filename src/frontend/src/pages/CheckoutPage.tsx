import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useActor } from "@/hooks/useActor";
import { formatPrice } from "@/lib/imageMap";
import { CheckCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { cartItems, totalAmount, refreshCart } = useCart();
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postal: "",
    country: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<bigint | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) {
      toast.error("Please connect your wallet to proceed.");
      return;
    }
    setIsSubmitting(true);
    try {
      const fullAddress = `${form.address}, ${form.city}, ${form.postal}, ${form.country}`;
      const id = await actor.submitOrder(
        cartItems,
        form.name,
        form.email,
        fullAddress,
        totalAmount,
      );
      setOrderId(id);
      await refreshCart();
    } catch {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <div className="pt-20">
      <section className="py-16 px-6 text-center bg-secondary">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Almost There
        </p>
        <h1 className="font-display text-5xl font-medium">Checkout</h1>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {orderId !== null ? (
            <motion.div
              key="success"
              data-ocid="checkout.success_state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24"
            >
              <CheckCircle className="h-16 w-16 mx-auto text-primary mb-6" />
              <h2 className="font-display text-4xl font-medium mb-4">
                Order Confirmed!
              </h2>
              <p className="font-body text-sm text-muted-foreground mb-2">
                Thank you, {form.name}. Your order #{orderId.toString()} has
                been placed.
              </p>
              <p className="font-body text-sm text-muted-foreground mb-10">
                A confirmation will be sent to {form.email}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-2 gap-12"
            >
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-display text-2xl font-medium mb-2">
                  Delivery Details
                </h2>
                <div className="space-y-2">
                  <Label className="font-body text-xs tracking-widest uppercase">
                    Full Name
                  </Label>
                  <Input
                    data-ocid="checkout.name_input"
                    {...field("name")}
                    placeholder="Sophie Laurent"
                    required
                    className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-xs tracking-widest uppercase">
                    Email
                  </Label>
                  <Input
                    data-ocid="checkout.email_input"
                    {...field("email")}
                    type="email"
                    placeholder="hello@example.com"
                    required
                    className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-xs tracking-widest uppercase">
                    Address
                  </Label>
                  <Input
                    data-ocid="checkout.address_input"
                    {...field("address")}
                    placeholder="123 Rue de Rivoli"
                    required
                    className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-body text-xs tracking-widest uppercase">
                      City
                    </Label>
                    <Input
                      {...field("city")}
                      placeholder="Paris"
                      required
                      className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-body text-xs tracking-widest uppercase">
                      Postal Code
                    </Label>
                    <Input
                      {...field("postal")}
                      placeholder="75001"
                      required
                      className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-xs tracking-widest uppercase">
                    Country
                  </Label>
                  <Input
                    {...field("country")}
                    placeholder="France"
                    required
                    className="rounded-none focus-visible:ring-0 focus-visible:border-foreground"
                  />
                </div>
                <Button
                  type="submit"
                  data-ocid="checkout.submit_button"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="w-full rounded-none py-6 font-body text-xs tracking-[0.2em] uppercase bg-foreground text-background hover:bg-foreground/90"
                >
                  {isSubmitting
                    ? "Placing Order..."
                    : `Place Order — ${formatPrice(totalAmount)}`}
                </Button>
              </form>

              {/* Summary */}
              <div>
                <h2 className="font-display text-2xl font-medium mb-6">
                  Order Summary
                </h2>
                <div className="border border-border p-6 space-y-4">
                  {cartItems.length === 0 ? (
                    <p className="font-body text-sm text-muted-foreground">
                      Your cart is empty.
                    </p>
                  ) : (
                    cartItems.map((item) => (
                      <div
                        key={item.productId.toString()}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-foreground/70">
                          Item #{item.productId.toString()} ×{" "}
                          {item.quantity.toString()}
                        </span>
                        <span>{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))
                  )}
                  <div className="border-t border-border pt-4 flex justify-between font-medium">
                    <span>Total</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
