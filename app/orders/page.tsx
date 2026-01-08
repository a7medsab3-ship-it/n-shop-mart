'use client';

import { useEffect, useState } from 'react';
import { getUserOrders } from '@/services/orderService';
import { useAuth } from '@/context/AuthContext';
import { Order } from '@/types';
import Loader from '@/components/Loader';
import Image from 'next/image';
import { jwtDecode } from 'jwt-decode';

export default function OrdersPage() {
    const { token } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (token) {
                try {
                    const decoded: any = jwtDecode(token);
                    const userId = decoded.id; // Usually 'id' or '_id' in payload. RouteMisr uses 'id'.
                    const res = await getUserOrders(userId);
                    setOrders(res);
                } catch (error) {
                    console.error("Failed to fetch orders", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchOrders();
    }, [token]);

    if (loading) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8">My Orders</h1>

            <div className="flex flex-col gap-6">
                {orders.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">You have no past orders.</div>
                ) : (
                    orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50 p-4 border-b border-gray-200 flex flex-wrap justify-between items-center text-sm gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-gray-500">Order Placed</span>
                                    <span className="font-medium text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-gray-500">Total</span>
                                    <span className="font-medium text-primary">${order.totalOrderPrice}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-gray-500">Status</span>
                                    <span className={`font-bold ${order.isDelivered ? 'text-green-600' : 'text-orange-500'}`}>
                                        {order.isDelivered ? 'Delivered' : 'Processing'}
                                    </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-gray-500">Payment</span>
                                    <span className="font-medium">{order.paymentMethodType}</span>
                                </div>
                                <div className="text-gray-400">
                                    ID: #{order.id}
                                </div>
                            </div>

                            <div className="p-4 grid gap-4">
                                {order.cartItems.map((item) => (
                                    <div key={item._id} className="flex gap-4 items-center">
                                        <div className="relative w-16 h-16 flex-shrink-0 border border-gray-200 rounded-md overflow-hidden">
                                            <Image src={item.product.imageCover} alt={item.product.title} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-gray-900 font-medium line-clamp-1">{item.product.title}</h4>
                                            <p className="text-gray-500 text-sm">Qty: {item.count}</p>
                                        </div>
                                        <div className="font-medium text-gray-900">
                                            ${item.price}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
