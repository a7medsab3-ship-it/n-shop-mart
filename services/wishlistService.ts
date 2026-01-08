import api from './api';
import { WishlistResponse } from '../types';

export const getWishlist = async () => {
    const { data } = await api.get<WishlistResponse>('/wishlist');
    return data;
};

export const addToWishlist = async (productId: string) => {
    const { data } = await api.post<WishlistResponse>('/wishlist', { productId });
    return data;
};

export const removeFromWishlist = async (productId: string) => {
    const { data } = await api.delete<WishlistResponse>(`/wishlist/${productId}`);
    return data;
};
