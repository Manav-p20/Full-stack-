import api from '../api/client';
export const fetchproducts = async () => (await api.get('/products')).data;
export const fetchproduct = async (id) => (await api.get(`/products/${id}`)).data;
export const createproduct = async (product) => (await api.post('/products', product)).data;
export const updateproducts = async (product) => (await api.put(`/products/${product.id}`, product)).data;
export const deleteproduct = async (id) => (await api.delete(`/products/${id}`)).data;
