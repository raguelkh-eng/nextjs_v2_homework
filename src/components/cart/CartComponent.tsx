"use client";

import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "@/app/cart/cartSlice";

export default function CartComponent() {
  const dispatch = useDispatch();
  const { items, totalAmount, totalQuantity } = useSelector(
    (state: any) => state.cart,
  );

  return (
    <div>
      <h2>Shopping Cart ({totalQuantity})</h2>

      {items.map((item: any) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>Quantity: {item.quantity}</p>
          <p>Amount: ${item.amount}</p>
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ${totalAmount}</h3>
    </div>
  );
}
