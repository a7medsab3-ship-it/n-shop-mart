import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import Cookies from 'js-cookie'; // wrapper or direct use

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to inject the token
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token'); // or localStorage
        if (token) {
            config.headers['token'] = token; // API expects 'token' header? or Authorization: Bearer? 
            // Postman docs usually specify. Based on 'token' in response, and common routemisr examples, it's often keys 'token'.
            // I'll check if I need to verify header name. usually it's `token` in this specific API.
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
