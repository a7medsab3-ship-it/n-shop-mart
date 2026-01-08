'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { FaShoppingCart, FaHeart, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logoutUser, isAuthenticated } = useAuth();
    const { numOfCartItems } = useCart();
    const { wishlist } = useWishlist();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Categories', href: '/categories' },
        { name: 'Brands', href: '/brands' },
    ];

    const authLinks = [
        { name: 'Orders', href: '/orders' },
        { name: 'Address', href: '/address' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="container-custom flex justify-between items-center h-16">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <span className="bg-primary text-white p-1 rounded-lg">N</span> Shop Mart
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-gray-600"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    {isAuthenticated && authLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-gray-600"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Icons & Auth */}
                <div className="hidden md:flex items-center gap-4">
                    {isAuthenticated ? (
                        <>
                            <Link href="/wishlist" className="relative p-2 text-gray-600 hover:text-danger transition-colors">
                                <FaHeart size={20} />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-danger text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Link>
                            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-primary transition-colors">
                                <FaShoppingCart size={20} />
                                {numOfCartItems > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                                        {numOfCartItems}
                                    </span>
                                )}
                            </Link>
                            <div className="flex items-center gap-2 ml-2">
                                <span className="text-sm font-medium text-gray-700">Hi, {user?.name?.split(' ')[0]}</span>
                                <button
                                    onClick={logoutUser}
                                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <FaSignOutAlt size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/login" className="btn-secondary text-sm">Login</Link>
                            <Link href="/register" className="btn-primary text-sm">Register</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={clsx(
                                        "text-base font-medium transition-colors hover:text-primary",
                                        pathname === link.href ? "text-primary" : "text-gray-600"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {isAuthenticated && authLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={clsx(
                                        "text-base font-medium transition-colors hover:text-primary",
                                        pathname === link.href ? "text-primary" : "text-gray-600"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-px bg-gray-100 my-2" />
                            {isAuthenticated ? (
                                <>
                                    <Link href="/wishlist" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-gray-600">
                                        <FaHeart /> Wishlist
                                        {wishlist.length > 0 && <span className="bg-danger text-white text-xs px-1.5 rounded-full">{wishlist.length}</span>}
                                    </Link>
                                    <Link href="/cart" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-gray-600">
                                        <FaShoppingCart /> Cart
                                        {numOfCartItems > 0 && <span className="bg-primary text-white text-xs px-1.5 rounded-full">{numOfCartItems}</span>}
                                    </Link>
                                    <button onClick={() => { logoutUser(); setIsOpen(false); }} className="flex items-center gap-2 text-red-500 font-medium mt-2">
                                        <FaSignOutAlt /> Logout
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col gap-2">
                                    <Link href="/login" onClick={() => setIsOpen(false)} className="btn-secondary w-full text-center">Login</Link>
                                    <Link href="/register" onClick={() => setIsOpen(false)} className="btn-primary w-full text-center">Register</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
