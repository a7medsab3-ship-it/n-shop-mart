import api from './api';
import { Address } from '../types';

export const getAddresses = async () => {
    const { data } = await api.get<{ data: Address[] }>('/addresses');
    return data;
};

export const addAddress = async (address: Address) => {
    const { data } = await api.post('/addresses', address);
    return data;
};

export const removeAddress = async (addressId: string) => {
    const { data } = await api.delete(`/addresses/${addressId}`);
    return data;
};
