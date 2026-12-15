import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ItemType = {
  id: number;
  title: string;
  category: string;
  price: number;
  images: string[];
  quantity: number;
  amount: number;
};

const initialState = {
  items: [] as ItemType[],
  totalAmount: 0,
  totalQuantity: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // addToCart
    addToCart: (
      state,
      action: PayloadAction<Omit<ItemType, "quantity" | "amount">>,
    ) => {
      const newItem = state.items.find((p) => p.id === action.payload.id);

      if (newItem) {
        newItem.quantity++;
        newItem.amount += action.payload.price;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
          amount: action.payload.price,
        });
      }

      state.totalQuantity++;
      state.totalAmount += action.payload.price;
    },

    // removeFromCart
    removeFromCart: (state, action: PayloadAction<number>) => {
      const item = state.items.find((p) => p.id === action.payload);

      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalAmount -= item.amount;
        state.items = state.items.filter((p) => p.id !== action.payload);
      }
    },

    // incrementQuantity
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find((p) => p.id === action.payload);

      if (item) {
        item.quantity += 1;
        item.amount += item.price;
        state.totalQuantity += 1;
        state.totalAmount += item.price;
      }
    },

    // decrementQuantity
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find((p) => p.id === action.payload);

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          item.amount -= item.price;
          state.totalQuantity -= 1;
          state.totalAmount -= item.price;
        } else {
          state.totalQuantity -= item.quantity;
          state.totalAmount -= item.amount;
          state.items = state.items.filter((p) => p.id !== action.payload);
        }
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;
