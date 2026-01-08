import api from './api';
import { CartResponse } from '../types';

export const getCart = async () => {
    const { data } = await api.get<CartResponse>('/cart');
    return data;
};

export const addToCart = async (productId: string) => {
    const { data } = await api.post<CartResponse>('/cart', { productId });
    return data;
};

export const updateCartItemCount = async (productId: string, count: number) => {
    const { data } = await api.put<CartResponse>(`/cart/${productId}`, { count });
    return data;
};

export const removeCartItem = async (productId: string) => {
    const { data } = await api.delete<CartResponse>(`/cart/${productId}`);
    return data;
};

export const clearCart = async () => {
    const { data } = await api.delete('/cart');
    return data;
};
