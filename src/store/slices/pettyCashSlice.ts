import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getPettyCash,
  addPettyCash,
  updatePettyCash,
  deletePettyCash,
} from "@/services/pettyCashService";

export const fetchPettyCash = createAsyncThunk("pettyCash/fetch", async () => {
  return await getPettyCash();
});

export const createPettyCash = createAsyncThunk(
  "pettyCash/add",
  async (data: any) => {
    return await addPettyCash(data);
  }
);

export const editPettyCash = createAsyncThunk(
  "pettyCash/update",
  async ({ id, data }: any) => {
    return await updatePettyCash(id, data);
  }
);

export const removePettyCash = createAsyncThunk(
  "pettyCash/delete",
  async (id: string) => {
    await deletePettyCash(id);
    return id;
  }
);

const pettyCashSlice = createSlice({
  name: "pettyCash",
  initialState: {
    list: [] as any[],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPettyCash.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPettyCash.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(createPettyCash.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(removePettyCash.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item._id !== action.payload);
      });
  },
});

export default pettyCashSlice.reducer;
