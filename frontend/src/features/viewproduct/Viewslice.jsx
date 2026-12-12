import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchproduct } from '../../services/Productservice';
import { getErrorMessage } from '../../api/client';
export const Showproduct = createAsyncThunk('product/show', async (id, { rejectWithValue }) => { try { return await fetchproduct(id); } catch (e) { return rejectWithValue(getErrorMessage(e)); } });
const slice = createSlice({ name: 'showproducts', initialState: { productspage: null, loading: false, error: null }, reducers: {}, extraReducers: b => b
 .addCase(Showproduct.pending, s => { s.loading = true; s.error = null; })
 .addCase(Showproduct.fulfilled, (s,a) => { s.loading = false; s.productspage = a.payload; })
 .addCase(Showproduct.rejected, (s,a) => { s.loading = false; s.error = a.payload; }) });
export default slice.reducer;
