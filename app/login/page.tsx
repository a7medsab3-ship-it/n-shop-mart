'use client';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '@/context/AuthContext';
import { login } from '@/services/authService';
import Link from 'next/link';
import Loader from '@/components/Loader';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useState } from 'react';

const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().required('Required'),
});

export default function LoginPage() {
    const { loginUser } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: LoginSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const res = await login(values);
                if (res.message === 'success') {
                    loginUser(res.token);
                    toast.success('Login successful');
                    router.push('/');
                }
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Login failed');
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">Welcome Back</h2>
                <p className="text-center text-gray-500 mb-8">Sign in to your account to continue</p>

                <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="e.g., ahmed@example.com"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.email}
                            className={`input-field ${formik.touched.email && formik.errors.email ? 'border-red-500' : ''}`}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <div className="text-red-500 text-xs mt-1">{formik.errors.email}</div>
                        )}
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <Link href="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
                        </div>
                        <input
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.password}
                            className={`input-field ${formik.touched.password && formik.errors.password ? 'border-red-500' : ''}`}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <div className="text-red-500 text-xs mt-1">{formik.errors.password}</div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3 text-lg font-semibold mt-2"
                    >
                        {loading ? <Loader /> : 'Login'}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-500">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-primary font-medium hover:underline">
                        Register now
                    </Link>
                </p>
            </div>
        </div>
    );
}
