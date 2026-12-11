/* eslint-disable react-refresh/only-export-components -- La rúbrica exige CartSlice.jsx; este archivo contiene Redux, no componentes. */
import { createSlice } from '@reduxjs/toolkit';
// Una única fuente de verdad para cantidades, botones y totales.
export const CartSlice = createSlice({
  name: 'cart', initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      const product = action.payload;
      if (!product?.id || !product.name || !Number.isFinite(product.cost) || product.cost < 0) return;
      const existingItem = state.items.find(item => item.id === product.id);
      if (existingItem) existingItem.quantity += 1;
      else state.items.push({ id: product.id, name: product.name, image: product.image, cost: product.cost, quantity: 1 });
    },
    removeItem: (state, action) => { state.items = state.items.filter(item => item.id !== action.payload); },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (!Number.isSafeInteger(quantity) || quantity < 0) return;
      if (quantity === 0) { state.items = state.items.filter(item => item.id !== id); return; }
      const item = state.items.find(item => item.id === id);
      if (item) item.quantity = quantity;
    },
  },
});
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;
export const selectCartQuantity = state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
// Suma de centavos enteros para evitar errores de coma flotante.
export const selectCartTotal = state => state.cart.items.reduce((sum, item) => sum + Math.round(item.cost * 100) * item.quantity, 0) / 100;
export default CartSlice.reducer;
