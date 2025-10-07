import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getSales, addSale, updateSale, deleteSale } from "@/services/saleService";

export const fetchSales = createAsyncThunk("sales/fetchSales", async () => {
  return await getSales();
});

export const createSale = createAsyncThunk("sales/createSale", async (data: any) => {
  return await addSale(data);
});

export const editSale = createAsyncThunk("sales/editSale", async ({ id, data }: any) => {
  return await updateSale(id, data);
});

export const removeSale = createAsyncThunk("sales/removeSale", async (id: string) => {
  await deleteSale(id);
  return id;
});

const saleSlice = createSlice({
  name: "sales",
  initialState: { sales: [] as any[], loading: false, error: null as any },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSales.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSales.fulfilled, (state, action) => {
        state.loading = false;
        state.sales = action.payload;
      })
      .addCase(createSale.fulfilled, (state, action) => {
        state.sales.push(action.payload);
      })
      .addCase(editSale.fulfilled, (state, action) => {
        state.sales = state.sales.map((s) =>
          s._id === action.payload._id ? action.payload : s
        );
      })
      .addCase(removeSale.fulfilled, (state, action) => {
        state.sales = state.sales.filter((s) => s._id !== action.payload);
      });
  },
});

export default saleSlice.reducer;
