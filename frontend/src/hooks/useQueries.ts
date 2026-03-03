import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "@/hooks/useActor";
import type { Product } from "@/backend";

const PRODUCTS_KEY = ["products"];

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: PRODUCTS_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: [...PRODUCTS_KEY, "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getAllProducts();
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      category: string;
      description: string;
      price: number;
      unit: string;
      stockQuantity: bigint;
      imageFilename: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.addProduct(
        data.name,
        data.category,
        data.description,
        data.price,
        data.unit,
        data.stockQuantity,
        data.imageFilename
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY });
    },
  });
}

export function useEditProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      name: string;
      category: string;
      description: string;
      price: number;
      unit: string;
      stockQuantity: bigint;
      imageFilename: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.editProduct(
        data.id,
        data.name,
        data.category,
        data.description,
        data.price,
        data.unit,
        data.stockQuantity,
        data.imageFilename
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY });
    },
  });
}

export function useRemoveProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.removeProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY });
    },
  });
}
