import api from './api';
import { Product, Category, Brand } from '../types';

export const getProducts = async (params?: any) => {
    const { data } = await api.get<{ data: Product[], metadata: any }>('/products', { params });
    return data;
};

export const getProduct = async (id: string) => {
    const { data } = await api.get<{ data: Product }>(`/products/${id}`);
    return data;
};

export const getCategories = async () => {
    const { data } = await api.get<{ data: Category[] }>('/categories');
    return data;
};

export const getCategory = async (id: string) => {
    const { data } = await api.get<{ data: Category }>(`/categories/${id}`);
    return data;
};

export const getBrands = async () => {
    const { data } = await api.get<{ data: Brand[] }>('/brands');
    return data;
};

export const getBrand = async (id: string) => {
    const { data } = await api.get<{ data: Brand }>(`/brands/${id}`);
    return data;
};
