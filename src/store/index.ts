'use client';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';  // 👈 import it
import inventoryReducer from "./slices/inventorySlice";
import purchasesReducer from './slices/purchaseSlice';
import saleReducer from "./slices/saleSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer, 
    inventory: inventoryReducer,
        purchases: purchasesReducer,
            sales: saleReducer,

  },
});

// Types for use throughout the app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
