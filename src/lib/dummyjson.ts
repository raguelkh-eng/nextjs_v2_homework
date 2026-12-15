import type { Product } from "@/data/products";

type DummyJsonProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  images: string[];
  description?: string;
};

type DummyJsonResponse = {
  products: DummyJsonProduct[];
};

export async function fetchProductsServer(): Promise<Product[]> {
  const baseUrl = process.env.DUMMY_BASE_URL;
  if (!baseUrl) {
    throw new Error("DUMMY_BASE_URL is not defined");
  }
  const res = await fetch(`${baseUrl}/products`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  const data: DummyJsonResponse = await res.json();
  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    price: p.price,
    images: p.images,
    description: p.description,
  }));
}

export async function fetchProductsClient(): Promise<Product[]> {
  const baseUrl = process.env.NEXT_PUBLIC_DUMMY_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_DUMMY_BASE_URL is not defined");
  }
  const res = await fetch(`${baseUrl}/products`);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  const data: DummyJsonResponse = await res.json();
  return data.products.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    price: p.price,
    images: p.images,
    description: p.description,
  }));
}
