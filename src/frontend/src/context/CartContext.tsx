import type { Item } from "@/backend";
import { useActor } from "@/hooks/useActor";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

interface CartContextValue {
  cartCount: number;
  cartItems: Item[];
  totalAmount: bigint;
  addToCart: (productId: bigint, quantity: bigint) => Promise<void>;
  removeFromCart: (productId: bigint) => Promise<void>;
  updateQuantity: (productId: bigint, quantity: bigint) => Promise<void>;
  refreshCart: () => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { actor } = useActor();
  const [cartItems, setCartItems] = useState<Item[]>([]);
  const [totalAmount, setTotalAmount] = useState<bigint>(0n);
  const [isLoading, setIsLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!actor) return;
    try {
      const cart = await actor.getCart();
      setCartItems(cart.items);
      setTotalAmount(cart.totalAmount);
    } catch (e) {
      console.error("Failed to refresh cart", e);
    }
  }, [actor]);

  const addToCart = useCallback(
    async (productId: bigint, quantity: bigint) => {
      if (!actor) return;
      setIsLoading(true);
      try {
        await actor.addToCart(productId, quantity);
        await refreshCart();
      } finally {
        setIsLoading(false);
      }
    },
    [actor, refreshCart],
  );

  const removeFromCart = useCallback(
    async (productId: bigint) => {
      if (!actor) return;
      setIsLoading(true);
      try {
        await actor.removeFromCart(productId);
        await refreshCart();
      } finally {
        setIsLoading(false);
      }
    },
    [actor, refreshCart],
  );

  const updateQuantity = useCallback(
    async (productId: bigint, quantity: bigint) => {
      if (!actor) return;
      setIsLoading(true);
      try {
        await actor.updateCartQuantity(productId, quantity);
        await refreshCart();
      } finally {
        setIsLoading(false);
      }
    },
    [actor, refreshCart],
  );

  return (
    <CartContext.Provider
      value={{
        cartCount: cartItems.length,
        cartItems,
        totalAmount,
        addToCart,
        removeFromCart,
        updateQuantity,
        refreshCart,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
