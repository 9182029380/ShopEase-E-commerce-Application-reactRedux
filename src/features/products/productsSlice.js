import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// DummyJSON is a public demo API. No API key is required.
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=30");
      if (!response.ok) throw new Error("Unable to load products");
      const data = await response.json();
      return data.products;
    } catch (error) {
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch products";
      });
  },
});

export default productsSlice.reducer;