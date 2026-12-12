import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api, { getErrorMessage } from '../../api/client';
export const fetchUsers = createAsyncThunk('users/fetch', async (_, { rejectWithValue }) => { try { return (await api.get('/users')).data; } catch (e) { return rejectWithValue(getErrorMessage(e)); } });
export const createUser = createAsyncThunk('users/create', async (user, { rejectWithValue }) => { try { return (await api.post('/users', user)).data; } catch (e) { return rejectWithValue(getErrorMessage(e)); } });
export const deleteUser = createAsyncThunk('users/delete', async (id, { rejectWithValue }) => { try { await api.delete(`/users/${id}`); return id; } catch (e) { return rejectWithValue(getErrorMessage(e)); } });
const slice = createSlice({ name: 'user', initialState: { totalusers: [], loading: false, error: null }, reducers: {}, extraReducers: (b) => b
 .addCase(fetchUsers.pending, (s) => { s.loading = true; s.error = null; })
 .addCase(fetchUsers.fulfilled, (s,a) => { s.loading = false; s.totalusers = a.payload; })
 .addCase(fetchUsers.rejected, (s,a) => { s.loading = false; s.error = a.payload; })
 .addCase(createUser.fulfilled, (s,a) => { s.totalusers.unshift(a.payload); })
 .addCase(deleteUser.fulfilled, (s,a) => { s.totalusers = s.totalusers.filter(u => u.id !== a.payload); }) });
export default slice.reducer;
