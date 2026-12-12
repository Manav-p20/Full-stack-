import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchproducts,
  createproduct,
  updateproducts,
  deleteproduct,
} from "../../services/Productservice";
import { getErrorMessage } from "../../api/client";

export const getproducts = createAsyncThunk(
  "products/get",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchproducts();
    } catch (e) {
      return rejectWithValue(getErrorMessage(e));
    }
  },
);
export const addproduct = createAsyncThunk(
  "products/add",
  async (product, { rejectWithValue }) => {
    try {
      return await createproduct(product);
    } catch (e) {
      return rejectWithValue(getErrorMessage(e));
    }
  },
);
export const updateproduct = createAsyncThunk(
  "products/update",
  async (product, { rejectWithValue }) => {
    try {
      return await updateproducts(product);
    } catch (e) {
      return rejectWithValue(getErrorMessage(e));
    }
  },
);
export const removeproduct = createAsyncThunk(
  "products/remove",
  async (id, { rejectWithValue }) => {
    try {
      await deleteproduct(id);
      return id;
    } catch (e) {
      return rejectWithValue(getErrorMessage(e));
    }
  },
);

const slice = createSlice({
  name: "products",
  initialState: { products: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(getproducts.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(getproducts.fulfilled, (s, a) => {
        s.loading = false;
        s.products = a.payload;
      })
      .addCase(getproducts.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(addproduct.fulfilled, (s, a) => {
        s.products.unshift(a.payload);
      })
      .addCase(updateproduct.fulfilled, (s, a) => {
        s.products = s.products.map((p) =>
          p.id === a.payload.id ? a.payload : p,
        );
      })
      .addCase(removeproduct.fulfilled, (s, a) => {
        s.products = s.products.filter((p) => p.id !== a.payload);
      }),
});
export default slice.reducer;
