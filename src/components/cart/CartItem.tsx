"use client";

import Image from "next/image";
import { useState } from "react";
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "@/app/cart/cartSlice";
import type { Product } from "@/data/products";
import { useAppDispatch } from "@/redux/hook";

interface CartItemProps {
  item: Product & { quantity: number; amount: number };
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();
  const [isRemoving, setIsRemoving] = useState(false);

  const handleIncrease = () => {
    dispatch(incrementQuantity(item.id));
  };

  const handleDecrease = () => {
    dispatch(decrementQuantity(item.id));
  };

  const handleRemove = () => {
    setIsRemoving(true);
    dispatch(removeFromCart(item.id));
    setTimeout(() => setIsRemoving(false), 300);
  };

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 ${
        isRemoving ? "opacity-50 scale-95" : ""
      }`}
    >
      <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden border border-gray-100">
        <Image
          src={item.images[0]}
          alt={item.title}
          fill
          className="object-cover object-center"
          sizes="64px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold text-gray-900 leading-tight">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500">{item.category}</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDecrease}
            disabled={item.quantity <= 1}
            className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-gray-900">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={handleIncrease}
            className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <span className="font-bold text-gray-900">
          ${item.amount.toFixed(2)}
        </span>
        <button
          type="button"
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
          aria-label="Remove item"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
