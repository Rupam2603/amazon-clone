import API from './index';
export const createOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/mine');
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const getAllOrders = () => API.get('/orders');
export const payOrder = (id, data) => API.put(`/orders/${id}/pay`, data);
