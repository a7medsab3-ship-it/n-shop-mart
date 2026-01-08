'use client';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useCart } from '@/context/CartContext';
import { createCashOrder, createCheckoutSession } from '@/services/orderService';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '@/components/Loader';

const CheckoutSchema = Yup.object().shape({
    details: Yup.string().required('Address details are required'),
    phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Invalid phone number').required('Phone is required'),
    city: Yup.string().required('City is required'),
});

export default function CheckoutPage() {
    const { cart, refreshCart } = useCart();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

    const formik = useFormik({
        initialValues: {
            details: '',
            phone: '',
            city: '',
        },
        validationSchema: CheckoutSchema,
        onSubmit: async (values) => {
            if (!cart) return;
            setLoading(true);
            try {
                if (paymentMethod === 'cash') {
                    const res = await createCashOrder(cart._id, values);
                    if (res.status === 'success') {
                        toast.success('Order placed successfully!');
                        await refreshCart();
                        router.push('/allorders'); // or /orders
                    }
                } else {
                    const res = await createCheckoutSession(cart._id, values);
                    if (res.status === 'success' && res.session.url) {
                        window.location.href = res.session.url;
                    }
                }
            } catch (error) {
                console.error(error);
                toast.error('Failed to place order');
            } finally {
                setLoading(false);
            }
        },
    });

    if (!cart) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Checkout</h1>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Form */}
                <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-fit">
                    <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
                    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
                            <textarea
                                name="details"
                                rows={3}
                                placeholder="Street name, building, apartment..."
                                className={`input-field ${formik.touched.details && formik.errors.details ? 'border-red-500' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.details}
                            />
                            {formik.touched.details && formik.errors.details && <div className="text-red-500 text-xs mt-1">{formik.errors.details}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                            <input
                                name="city"
                                type="text"
                                placeholder="e.g. Cairo"
                                className={`input-field ${formik.touched.city && formik.errors.city ? 'border-red-500' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.city}
                            />
                            {formik.touched.city && formik.errors.city && <div className="text-red-500 text-xs mt-1">{formik.errors.city}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <input
                                name="phone"
                                type="tel"
                                placeholder="010xxxxxxxxx"
                                className={`input-field ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.phone}
                            />
                            {formik.touched.phone && formik.errors.phone && <div className="text-red-500 text-xs mt-1">{formik.errors.phone}</div>}
                        </div>

                        <div className="mt-4">
                            <h3 className="text-lg font-bold mb-3">Payment Method</h3>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer border p-4 rounded-lg flex-1 hover:border-primary peer-checked:border-primary">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cash"
                                        checked={paymentMethod === 'cash'}
                                        onChange={() => setPaymentMethod('cash')}
                                        className="text-primary focus:ring-primary"
                                    />
                                    <span>Cash on Delivery</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer border p-4 rounded-lg flex-1 hover:border-primary">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={() => setPaymentMethod('card')}
                                        className="text-primary focus:ring-primary"
                                    />
                                    <span>Online Payment</span>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-4 text-lg font-bold mt-6"
                        >
                            {loading ? <Loader /> : `Pay ${cart.totalCartPrice} EGP`}
                        </button>
                    </form>
                </div>

                {/* Cart Summary */}
                <div className="w-full md:w-80 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
                    <h3 className="font-bold text-gray-900 mb-4">Your Order</h3>
                    <div className="flex flex-col gap-3 mb-4 max-h-60 overflow-y-auto">
                        {cart.products.map(item => (
                            <div key={item._id} className="flex justify-between text-sm">
                                <span className="text-gray-600 line-clamp-1 w-2/3">{item.product.title}</span>
                                <span className="font-semibold">x{item.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-primary">{cart.totalCartPrice} EGP</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
