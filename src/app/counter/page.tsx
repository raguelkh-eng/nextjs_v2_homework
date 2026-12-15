"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductCard from "@/components/counter/ProductCard";
import { fetchProductsClient } from "@/lib/dummyjson";
import { useAppSelector } from "@/redux/hook";

export default function CounterPage() {
  const cartTotalQuantity = useAppSelector((state) => state.cart.totalQuantity);
  const [products, setProducts] = useState<import("@/data/products").Product[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success";
  } | null>(null);

  useEffect(() => {
    fetchProductsClient()
      .then(setProducts)
      .catch(() => {
        setError("Failed to load products. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAddSuccess = () => {
    setToast({ message: "Added to cart!", type: "success" });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Shop
              </span>
            </div>
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-label="Cart"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4h3.027c.892 0 1.336-.692.707-1.707L17 13z"
                />
              </svg>
              {cartTotalQuantity > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {cartTotalQuantity}
                </span>
              )}
              <span className="ml-2 hidden sm:inline">Cart</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed top-24 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-300">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {toast.message}
        </div>
      )}

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="mt-2 text-gray-600">
            Browse our collection and add items to your cart.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                fetchProductsClient()
                  .then(setProducts)
                  .catch(() =>
                    setError(
                      "Failed to load products. Please try again later.",
                    ),
                  )
                  .finally(() => setLoading(false));
              }}
              className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddSuccess={handleAddSuccess}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
