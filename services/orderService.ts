import api from './api';
import { Order } from '../types';

export const createCashOrder = async (cartId: string, shippingAddress: any) => {
    const { data } = await api.post(`/orders/${cartId}`, { shippingAddress });
    return data;
};

export const createCheckoutSession = async (cartId: string, shippingAddress: any) => {
    // url is required in query params for redirect
    const url = window.location.origin;
    const { data } = await api.post(`/orders/checkout-session/${cartId}?url=${url}`, { shippingAddress });
    return data;
};

export const getUserOrders = async (userId: string) => {
    const { data } = await api.get<Order[]>(`/orders/user/${userId}`);
    return data;
};
