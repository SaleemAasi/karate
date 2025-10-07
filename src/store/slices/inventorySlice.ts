import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getInventory, addInventory, updateInventory, deleteInventory } from "@/services/inventoryService";

export const fetchInventory = createAsyncThunk("inventory/fetch", async () => {
  return await getInventory();
});

export const createItem = createAsyncThunk("inventory/add", async (item: any) => {
  return await addInventory(item);
});

export const editItem = createAsyncThunk("inventory/update", async ({ id, item }: any) => {
  return await updateInventory(id, item);
});

export const removeItem = createAsyncThunk("inventory/delete", async (id: string) => {
  await deleteInventory(id);
  return id;
});

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    items: [] as any[],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(createItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i._id !== action.payload);
      });
  },
});

export default inventorySlice.reducer;
