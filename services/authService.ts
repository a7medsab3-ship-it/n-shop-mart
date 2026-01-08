import api from './api';
import { AuthResponse, User } from '../types';

export const login = async (values: any) => {
    const { data } = await api.post<AuthResponse>('/auth/signin', values);
    return data;
};

export const register = async (values: any) => {
    const { data } = await api.post<AuthResponse>('/auth/signup', values);
    return data;
};

export const forgotPassword = async (email: string) => {
    const { data } = await api.post('/auth/forgotPasswords', { email });
    return data;
};

export const verifyResetCode = async (resetCode: string) => {
    const { data } = await api.post('/auth/verifyResetCode', { resetCode });
    return data;
};

export const resetPassword = async (values: any) => {
    const { data } = await api.put('/auth/resetPassword', values);
    return data;
};

export const changePassword = async (values: any) => {
    const { data } = await api.put('/users/changeMyPassword', values);
    return data;
}
