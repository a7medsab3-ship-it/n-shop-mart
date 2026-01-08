'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getCart, addToCart as apiAddToCart, removeCartItem, updateCartItemCount, clearCart as apiClearCart } from '../services/cartService';
import { CartData } from '../types';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface CartContextType {
    cart: CartData | null;
    numOfCartItems: number;
    isLoading: boolean;
    addToCart: (productId: string) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    updateCount: (productId: string, count: number) => Promise<void>;
    clearCart: () => Promise<void>;
    refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartData | null>(null);
    const [numOfCartItems, setNumOfCartItems] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { token } = useAuth(); // Only fetch cart if authenticated

    const refreshCart = async () => {
        if (!token) {
            setCart(null);
            setNumOfCartItems(0);
            return;
        }
        try {
            // setIsLoading(true); // Don't trigger global loading on background refresh
            const data = await getCart();
            if (data && data.data) {
                setCart(data.data);
                setNumOfCartItems(data.numOfCartItems);
            }
        } catch (error) {
            console.log('Error fetching cart', error);
            // If error (e.g. 404 empty cart), generate empty state
            setCart(null);
            setNumOfCartItems(0);
        } finally {
            // setIsLoading(false);
        }
    };

    useEffect(() => {
        refreshCart();
    }, [token]);

    const addToCart = async (productId: string) => {
        setIsLoading(true);
        try {
            const res = await apiAddToCart(productId);
            toast.success(res.message || 'Product added to cart');
            await refreshCart(); // Refresh to get updated object
        } catch (error) {
            toast.error('Failed to add product to cart');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const removeItem = async (productId: string) => {
        setIsLoading(true);
        try {
            const res = await removeCartItem(productId);
            // API returns updated cart in response usually, but we can just resync or use the response
            if (res && res.data) {
                setCart(res.data);
                setNumOfCartItems(res.numOfCartItems);
                toast.success('Item removed');
            }
        } catch (error) {
            toast.error('Failed to remove item');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateCount = async (productId: string, count: number) => {
        if (count < 1) return;
        setIsLoading(true);
        try {
            const res = await updateCartItemCount(productId, count);
            if (res && res.data) {
                setCart(res.data);
                setNumOfCartItems(res.numOfCartItems);
                toast.success('Cart updated');
            }
        } catch (error) {
            toast.error('Failed to update count');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const clearCart = async () => {
        setIsLoading(true);
        try {
            await apiClearCart();
            setCart(null);
            setNumOfCartItems(0);
            toast.success('Cart cleared');
        } catch (error) {
            toast.error('Failed to clear cart');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                numOfCartItems,
                isLoading,
                addToCart,
                removeItem,
                updateCount,
                clearCart,
                refreshCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
