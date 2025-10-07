import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface Purchase {
  _id?: string;
  supplier: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
  paymentStatus: 'Paid' | 'Pending';
  deliveryStatus: 'Delivered' | 'Pending';
}

interface PurchaseState {
  list: Purchase[];
  loading: boolean;
}

const initialState: PurchaseState = {
  list: [],
  loading: false,
};

// Fetch all purchases
export const fetchPurchases = createAsyncThunk('purchases/fetch', async () => {
  const res = await fetch('/api/purchases');
  return await res.json();
});

// Add new purchase
export const addPurchase = createAsyncThunk('purchases/add', async (purchase: Omit<Purchase, '_id' | 'total'>) => {
  const res = await fetch('/api/purchases', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(purchase),
  });
  return await res.json();
});

// Delete purchase
export const deletePurchase = createAsyncThunk('purchases/delete', async (id: string) => {
  await fetch(`/api/purchases?id=${id}`, { method: 'DELETE' });
  return id;
});

const purchasesSlice = createSlice({
  name: 'purchases',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPurchases.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPurchases.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addPurchase.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deletePurchase.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item._id !== action.payload);
      });
  },
});

export default purchasesSlice.reducer;
