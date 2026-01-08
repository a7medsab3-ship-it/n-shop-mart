'use client';

import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ProductCard';
import Loader from '@/components/Loader';
import Link from 'next/link';
import { FaHeartBroken } from 'react-icons/fa';

export default function WishlistPage() {
    const { wishlist, isLoading } = useWishlist();

    if (isLoading) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">My Wishlist</h1>

            {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <FaHeartBroken size={64} className="text-gray-300" />
                    <h2 className="text-xl font-bold text-gray-700">Your wishlist is empty</h2>
                    <Link href="/products" className="btn-primary">Browse Products</Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {wishlist.map((product) => (
                        <ProductCard key={product.id || product._id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
