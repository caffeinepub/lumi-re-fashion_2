import type { LocalProduct } from "@/lib/staticData";
import { formatLocalPrice } from "@/lib/staticData";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

export interface LocalCartItem {
  product: LocalProduct;
  quantity: number;
}

interface LocalCartContextValue {
  items: LocalCartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: LocalProduct) => void;
  removeItem: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  clearCart: () => void;
  formatPrice: (cents: number) => string;
}

const LocalCartContext = createContext<LocalCartContextValue | null>(null);

export function LocalCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LocalCartItem[]>([]);

  const addItem = useCallback((product: LocalProduct) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: number, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
    } else {
      setItems((prev) =>
        prev.map((i) =>
          i.product.id === productId ? { ...i, quantity: qty } : i,
        ),
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );

  return (
    <LocalCartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        formatPrice: formatLocalPrice,
      }}
    >
      {children}
    </LocalCartContext.Provider>
  );
}

export function useLocalCart() {
  const ctx = useContext(LocalCartContext);
  if (!ctx)
    throw new Error("useLocalCart must be used within LocalCartProvider");
  return ctx;
}
