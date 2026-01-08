'use client';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { forgotPassword, verifyResetCode, resetPassword } from '@/services/authService';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Loader from '@/components/Loader';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [step, setStep] = useState(1); // 1: Email, 2: Code, 3: New Password
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');

    // Step 1: Email
    const emailFormik = useFormik({
        initialValues: { email: '' },
        validationSchema: Yup.object({ email: Yup.string().email('Invalid email').required('Required') }),
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const res = await forgotPassword(values.email);
                if (res.statusMsg === 'success') {
                    toast.success(res.message);
                    setEmail(values.email);
                    setStep(2);
                }
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Failed');
            } finally {
                setLoading(false);
            }
        }
    });

    // Step 2: Verify Code
    const codeFormik = useFormik({
        initialValues: { resetCode: '' },
        validationSchema: Yup.object({ resetCode: Yup.string().required('Required') }),
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const res = await verifyResetCode(values.resetCode);
                if (res.status === 'Success') {
                    toast.success('Code verified');
                    setStep(3);
                }
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Invalid Code');
            } finally {
                setLoading(false);
            }
        }
    });

    // Step 3: Reset Password
    const passwordFormik = useFormik({
        initialValues: { email: email, newPassword: '' },
        enableReinitialize: true,
        validationSchema: Yup.object({ newPassword: Yup.string().min(6).required('Required') }),
        onSubmit: async (values) => {
            setLoading(true);
            try {
                // API expects email + newPassword usually
                const res = await resetPassword(values);
                if (res.token) {
                    toast.success('Password reset successfully');
                    router.push('/login');
                }
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Failed to reset');
            } finally {
                setLoading(false);
            }
        }
    });

    return (
        <div className="min-h-[60vh] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h1 className="text-2xl font-bold text-center mb-6">Reset Password</h1>

                {step === 1 && (
                    <form onSubmit={emailFormik.handleSubmit} className="flex flex-col gap-4">
                        <p className="text-sm text-gray-500 text-center mb-2">Enter your email to receive a verification code.</p>
                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            className="input-field"
                            onChange={emailFormik.handleChange}
                            value={emailFormik.values.email}
                        />
                        {emailFormik.errors.email && <div className="text-red-500 text-xs">{emailFormik.errors.email}</div>}
                        <button type="submit" disabled={loading} className="btn-primary py-3 font-semibold">
                            {loading ? <Loader /> : 'Send Code'}
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={codeFormik.handleSubmit} className="flex flex-col gap-4">
                        <p className="text-sm text-gray-500 text-center mb-2">Enter the code sent to {email}</p>
                        <input
                            name="resetCode"
                            type="text"
                            placeholder="Code"
                            className="input-field text-center tracking-widest text-lg"
                            onChange={codeFormik.handleChange}
                            value={codeFormik.values.resetCode}
                        />
                        {codeFormik.errors.resetCode && <div className="text-red-500 text-xs">{codeFormik.errors.resetCode}</div>}
                        <button type="submit" disabled={loading} className="btn-primary py-3 font-semibold">
                            {loading ? <Loader /> : 'Verify Code'}
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={passwordFormik.handleSubmit} className="flex flex-col gap-4">
                        <p className="text-sm text-gray-500 text-center mb-2">Enter your new password.</p>
                        <input
                            name="newPassword"
                            type="password"
                            placeholder="New Password"
                            className="input-field"
                            onChange={passwordFormik.handleChange}
                            value={passwordFormik.values.newPassword}
                        />
                        {passwordFormik.errors.newPassword && <div className="text-red-500 text-xs">{passwordFormik.errors.newPassword}</div>}
                        <button type="submit" disabled={loading} className="btn-primary py-3 font-semibold">
                            {loading ? <Loader /> : 'Reset Password'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
