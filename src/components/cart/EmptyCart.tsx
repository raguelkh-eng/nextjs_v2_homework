"use client";

import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
        <svg
          className="w-10 h-10 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 10h10.8l2 4H3a2 2 0 01-2-2v0zm10-4h3a2 2 0 012 2v.8M7 20H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2 2m4 12H3a2 2 0 01-2-2v-6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2z"
          />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        Your cart is empty
      </h2>
      <p className="text-gray-500 mb-8">
        Looks like you haven't added any items yet.
      </p>
      <Link
        href="/counter"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 7l9-3m9 3l-9 3m-9 3v6.2c0 .552.225 1.055.588 1.435l3.33 2.22c.21.14.49.14.7 0l3.33-2.22a1.05 1.05 0 00.588-1.435V17m0-6l9-3M3 7l9 3m-9 3v6.2c0 .552.225 1.055.588 1.435l3.33 2.22c.21.14.49.14.7 0l3.33-2.22a1.05 1.05 0 00.588-1.435V17m0-6l9-3"
          />
        </svg>
        Start Shopping
      </Link>
    </div>
  );
}
