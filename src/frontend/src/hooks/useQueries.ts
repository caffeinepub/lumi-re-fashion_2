import { Category, type Product, type Review } from "@/backend";
import { useActor } from "@/hooks/useActor";
import { useQuery } from "@tanstack/react-query";

export function useNewArrivals() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["newArrivals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNewArrivals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBestSellers() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["bestSellers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBestSellers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductsByCategory(category: Category | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === null) {
        // fetch all by getting all categories in parallel
        const categories = [
          Category.dresses,
          Category.tops,
          Category.hoodies,
          Category.streetwear,
          Category.casual,
        ];
        const results = await Promise.all(
          categories.map((c) => actor.getProductsByCategory(c)),
        );
        return results.flat();
      }
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["featured"],
    queryFn: async () => {
      if (!actor) return [];
      const categories = [
        Category.dresses,
        Category.tops,
        Category.hoodies,
        Category.streetwear,
        Category.casual,
      ];
      const results = await Promise.all(
        categories.map((c) => actor.getProductsByCategory(c)),
      );
      return results.flat().filter((p) => p.isFeatured);
    },
    enabled: !!actor && !isFetching,
  });
}

export { Category };
