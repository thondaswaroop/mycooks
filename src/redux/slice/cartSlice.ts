// src/redux/slice/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RootState } from '../store';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  img: string;
  quantity: number;
  notes?: string;
  supportsWeekly?: boolean;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

// Persist helper
const saveToStorage = async (cart: CartItem[]) => {
  try {
    await AsyncStorage.setItem('cart', JSON.stringify(cart));
  } catch (err) {
    console.log('Error saving cart:', err);
  }
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    loadCart: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
        existing.notes = action.payload.notes || existing.notes;
      } else {
        state.items.push(action.payload);
      }
      saveToStorage(state.items);
    },
    updateQuantity: (state, action: PayloadAction<{ id: number; change: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, item.quantity + action.payload.change);
        saveToStorage(state.items);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      saveToStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveToStorage([]);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart, loadCart } =
  cartSlice.actions;

export const selectCart = (state: RootState) => state.cart.items;
export default cartSlice.reducer;
