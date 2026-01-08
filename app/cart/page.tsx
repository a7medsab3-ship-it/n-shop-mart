'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { FaTrash, FaMinus, FaPlus, FaArrowRight } from 'react-icons/fa';
import Loader from '@/components/Loader';

export default function CartPage() {
    const { cart, numOfCartItems, removeItem, updateCount, clearCart, isLoading } = useCart();

    if (numOfCartItems === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
                <Image src="https://ecommerce.routemisr.com/assets/images/empty-cart.svg" width={300} height={300} alt="Empty Cart" className="opacity-50" />
                <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
                <p className="text-gray-500">Looks like you haven't added anything to your cart yet.</p>
                <Link href="/products" className="btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 flex flex-col gap-4">
                    {cart?.products.map((item) => (
                        <div key={item._id} className="flex flex-col md:flex-row items-center gap-6 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                            <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                                <Image src={item.product.imageCover} alt={item.product.title} fill className="object-cover rounded-lg" />
                            </div>

                            <div className="flex-1 w-full text-center md:text-left">
                                <h3 className="font-semibold text-lg text-gray-900 mb-1">{item.product.title}</h3>
                                <p className="text-gray-500 text-sm mb-2">{item.product.category.name}</p>
                                <p className="font-bold text-primary text-xl">${item.price}</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3 border border-gray-300 rounded-lg px-2 py-1">
                                    <button
                                        disabled={isLoading || item.count <= 1}
                                        onClick={() => updateCount(item.product.id || item.product._id, item.count - 1)}
                                        className="p-1 text-gray-500 hover:text-primary disabled:opacity-30"
                                    >
                                        <FaMinus size={14} />
                                    </button>
                                    <span className="font-bold w-4 text-center">{item.count}</span>
                                    <button
                                        disabled={isLoading}
                                        onClick={() => updateCount(item.product.id || item.product._id, item.count + 1)}
                                        className="p-1 text-gray-500 hover:text-primary disabled:opacity-30"
                                    >
                                        <FaPlus size={14} />
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeItem(item.product.id || item.product._id)}
                                    className="p-2 text-gray-400 hover:text-danger hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <FaTrash size={18} />
                                </button>
                            </div>
                        </div>
                    ))}

                    <button onClick={clearCart} className="self-end text-danger hover:underline text-sm font-medium mt-2">
                        Clear Shopping Cart
                    </button>
                </div>

                {/* Summary */}
                <div className="w-full lg:w-96">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        <div className="flex justify-between items-center mb-4 text-gray-600">
                            <span>Subtotal ({numOfCartItems} items)</span>
                            <span className="font-semibold text-gray-900">${cart?.totalCartPrice}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6 text-gray-600">
                            <span>Shipping</span>
                            <span className="text-green-600 font-medium">Free</span>
                        </div>
                        <div className="border-t border-gray-100 pt-4 mb-6">
                            <div className="flex justify-between items-center text-lg font-bold">
                                <span>Total</span>
                                <span className="text-primary">${cart?.totalCartPrice}</span>
                            </div>
                        </div>

                        <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                            Proceed to Checkout <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
