'use client';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '@/context/AuthContext';
import { register } from '@/services/authService';
import Link from 'next/link';
import Loader from '@/components/Loader';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useState } from 'react';

const RegisterSchema = Yup.object().shape({
    name: Yup.string().min(3, 'Too Short!').max(30, 'Too Long!').required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(6, 'Password too short').required('Required'),
    rePassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Required'),
    phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number').required('Required'),
});

export default function RegisterPage() {
    const { loginUser } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: '',
        },
        validationSchema: RegisterSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const res = await register(values);
                if (res.message === 'success') {
                    // If register returns token, login immediately. Otherwise redirect to login.
                    // API analysis says signup returns user and token.
                    loginUser(res.token);
                    toast.success('Account created successfully');
                    router.push('/');
                }
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Registration failed');
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">Create Account</h2>
                <p className="text-center text-gray-500 mb-8">Join us for the best shopping experience</p>

                <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            name="name"
                            type="text"
                            placeholder="e.g., John Doe"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.name}
                            className={`input-field ${formik.touched.name && formik.errors.name ? 'border-red-500' : ''}`}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <div className="text-red-500 text-xs mt-1">{formik.errors.name}</div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Details</label>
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
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                            name="phone"
                            type="tel"
                            placeholder="e.g., 01012345678"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.phone}
                            className={`input-field ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : ''}`}
                        />
                        {formik.touched.phone && formik.errors.phone && (
                            <div className="text-red-500 text-xs mt-1">{formik.errors.phone}</div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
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
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Re-Password</label>
                            <input
                                name="rePassword"
                                type="password"
                                placeholder="••••••••"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.rePassword}
                                className={`input-field ${formik.touched.rePassword && formik.errors.rePassword ? 'border-red-500' : ''}`}
                            />
                            {formik.touched.rePassword && formik.errors.rePassword && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.rePassword}</div>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3 text-lg font-semibold mt-4"
                    >
                        {loading ? <Loader /> : 'Register'}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link href="/login" className="text-primary font-medium hover:underline">
                        Login here
                    </Link>
                </p>
            </div>
        </div>
    );
}
