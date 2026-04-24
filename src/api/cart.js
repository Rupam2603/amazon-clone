import API from './index';
export const getCart = () => API.get('/cart');
export const addToCart = (productId, quantity) => API.post('/cart', { productId, quantity });
export const updateCartItem = (itemId, quantity) => API.put(`/cart/${itemId}`, { quantity });
export const removeFromCart = (itemId) => API.delete(`/cart/${itemId}`);
export const clearCart = () => API.delete('/cart');
