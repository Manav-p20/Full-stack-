import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api, { getErrorMessage } from '../../api/client';
export const fetchDashboard = createAsyncThunk('dashboard/fetch', async (_, { rejectWithValue }) => {
  try { const [states, sales, products] = await Promise.all([api.get('/states'), api.get('/sales'), api.get('/products')]);
    return { stats: states.data, sales: sales.data, products: products.data };
  } catch (e) { return rejectWithValue(getErrorMessage(e)); }
});
const slice = createSlice({ name: 'dashboard', initialState: { stats: { totalusers: [], totalorder: [] }, sales: [], products: [], loading: false, error: null }, reducers: {}, extraReducers: (b) => b
 .addCase(fetchDashboard.pending, s => { s.loading = true; s.error = null; })
 .addCase(fetchDashboard.fulfilled, (s,a) => { s.loading = false; s.stats = a.payload.stats; s.sales = a.payload.sales; s.products = a.payload.products; })
 .addCase(fetchDashboard.rejected, (s,a) => { s.loading = false; s.error = a.payload; }) });
export default slice.reducer;
