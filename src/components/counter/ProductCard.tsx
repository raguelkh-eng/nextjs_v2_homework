"use client";

import Image from "next/image";
import { useState } from "react";
import { addToCart } from "@/app/cart/cartSlice";
import type { Product } from "@/data/products";
import { useAppDispatch } from "@/redux/hook";

interface ProductCardProps {
  product: Product;
  onAddSuccess?: () => void;
}

export default function ProductCard({
  product,
  onAddSuccess,
}: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        category: product.category,
        price: product.price,
        images: product.images,
      }),
    );
    setAdded(true);
    onAddSuccess?.();
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          priority
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-sm">
          {product.category}
        </div>
        {added && (
          <div className="absolute inset-0 flex items-center justify-center bg-green-500/90">
            <span className="text-white font-semibold text-sm">Added!</span>
          </div>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-baseline gap-2">
          <h3 className="text-lg font-semibold text-gray-900">
            {product.title}
          </h3>
          <span className="font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1 mb-4">{product.description}</p>
        <div className="mt-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity === 1}
            className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center font-medium text-gray-900">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={added}
            className="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold disabled:opacity-60 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
          >
            {added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
