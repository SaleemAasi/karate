'use client';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import inventoryReducer from './slices/inventorySlice';
import purchasesReducer from './slices/purchaseSlice';
import saleReducer from './slices/saleSlice';
import pettyCashReducer from './slices/pettyCashSlice'; // 👈 added

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    inventory: inventoryReducer,
    purchases: purchasesReducer,
    sales: saleReducer,
    pettyCash: pettyCashReducer, // 👈 added
  },
});

// Types for use throughout the app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
