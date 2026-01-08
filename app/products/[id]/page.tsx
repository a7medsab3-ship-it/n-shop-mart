'use client';

import { useEffect, useState } from 'react';
import { getProduct } from '@/services/productService';
import { Product } from '@/types';
import Loader from '@/components/Loader';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { FaStar, FaHeart, FaCartPlus, FaShareAlt } from 'react-icons/fa';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useParams } from 'next/navigation';

export default function ProductDetailsPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState('');
    const { addToCart, isLoading: cartLoading } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                // @ts-ignore
                const res = await getProduct(id);
                setProduct(res.data);
                setActiveImage(res.data.imageCover);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <Loader fullScreen />;
    if (!product) return <div className="text-center py-20">Product not found</div>;

    const isWishlisted = isInWishlist(product.id || product._id);

    return (
        <div className="container-custom py-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 lg:p-12">
                    {/* Images Section */}
                    <div className="flex flex-col gap-4">
                        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                            <Image src={activeImage} alt={product.title} fill className="object-contain" />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {product.images?.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary' : 'border-transparent'}`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col gap-6">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <span className="bg-green-100 text-primary px-2 py-0.5 rounded text-xs font-bold uppercase">{product.category.name}</span>
                                <span className="text-gray-300">•</span>
                                <span>{product.brand.name}</span>
                            </div>

                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <FaStar />
                                    <span className="font-bold text-gray-900">{product.ratingsAverage}</span>
                                </div>
                                <span className="text-gray-400 text-sm">({product.ratingsQuantity} Verified Ratings)</span>
                            </div>

                            <div className="text-3xl font-bold text-primary mb-1">
                                ${product.price}
                            </div>
                            {product.priceAfterDiscount && (
                                <span className="text-gray-400 line-through text-lg">${product.priceAfterDiscount}</span>
                            )}
                        </div>

                        <div className="h-px bg-gray-100" />

                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {product.description}
                            </p>
                        </div>

                        <div className="flex flex-col gap-4 mt-auto">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => addToCart(product.id || product._id)}
                                    disabled={cartLoading}
                                    className="flex-1 btn-primary py-3 text-lg font-bold flex items-center justify-center gap-2"
                                >
                                    {cartLoading ? <Loader /> : <><FaCartPlus /> Add to Cart</>}
                                </button>
                                <button
                                    onClick={() => isWishlisted ? removeFromWishlist(product.id || product._id) : addToWishlist(product.id || product._id)}
                                    className={`p-3 rounded-lg border transition-colors flex items-center justify-center ${isWishlisted ? 'bg-red-50 border-red-200 text-danger' : 'border-gray-200 text-gray-400 hover:border-danger hover:text-danger'}`}
                                >
                                    <FaHeart size={24} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
