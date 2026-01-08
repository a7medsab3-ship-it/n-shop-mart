import Link from 'next/link';
import Image from 'next/image';
import { FaStar, FaHeart, FaCartPlus } from 'react-icons/fa';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import clsx from 'clsx';
import { useState } from 'react';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const [isHovered, setIsHovered] = useState(false);

    const isWishlisted = isInWishlist(product.id || product._id);

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isWishlisted) {
            removeFromWishlist(product.id || product._id);
        } else {
            addToWishlist(product.id || product._id);
        }
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        addToCart(product.id || product._id);
    };

    return (
        <div
            className="card group relative flex flex-col h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={`/products/${product.id || product._id}`} className="flex-1">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100 rounded-t-xl">
                    <Image
                        src={product.imageCover}
                        alt={product.title}
                        fill
                        className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Badges or Overlays could go here */}
                    {product.priceAfterDiscount && (
                        <span className="absolute top-2 left-2 bg-danger text-white text-xs font-bold px-2 py-1 rounded">
                            Sale
                        </span>
                    )}
                </div>

                <div className="p-4 flex flex-col gap-2">
                    <div className="text-xs text-primary font-medium uppercase tracking-wide">
                        {product.category?.name}
                    </div>
                    <h3 className="text-gray-900 font-semibold line-clamp-1 group-hover:text-primary transition-colors" title={product.title}>
                        {product.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-auto">
                        <div className="flex items-center gap-1 text-yellow-500 text-sm">
                            <FaStar />
                            <span className="text-gray-600 font-medium">{product.ratingsAverage}</span>
                        </div>
                        <span className="text-gray-400 text-sm">({product.ratingsQuantity} reviews)</span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                        <div className="flex flex-col">
                            {product.priceAfterDiscount ? (
                                <>
                                    <span className="text-lg font-bold text-gray-900">${product.priceAfterDiscount}</span>
                                    <span className="text-sm text-gray-500 line-through">${product.price}</span>
                                </>
                            ) : (
                                <span className="text-lg font-bold text-gray-900">${product.price}</span>
                            )}
                        </div>
                    </div>
                </div>
            </Link>

            {/* Floating Actions */}
            <div className={clsx(
                "absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300",
                isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
            )}>
                <button
                    onClick={handleWishlistClick}
                    className={clsx(
                        "p-2 rounded-full shadow-md transition-colors",
                        isWishlisted ? "bg-danger text-white hover:bg-red-600" : "bg-white text-gray-400 hover:text-danger hover:bg-red-50"
                    )}
                >
                    <FaHeart />
                </button>
            </div>

            <div className={clsx(
                "absolute bottom-20 right-4 transition-all duration-300",
                isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}>
                <button
                    onClick={handleAddToCart}
                    className="p-3 bg-primary text-white rounded-full shadow-lg hover:bg-green-600 transition-colors"
                    title="Add to Cart"
                >
                    <FaCartPlus size={18} />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
