'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getWishlist, addToWishlist as apiAddToWishlist, removeFromWishlist as apiRemoveFromWishlist } from '../services/wishlistService';
import { Product } from '../types';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface WishlistContextType {
    wishlist: Product[];
    isLoading: boolean;
    addToWishlist: (productId: string) => Promise<void>;
    removeFromWishlist: (productId: string) => Promise<void>;
    isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
    const [wishlist, setWishlist] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { token } = useAuth();

    const refreshWishlist = async () => {
        if (!token) {
            setWishlist([]);
            return;
        }
        try {
            const data = await getWishlist();
            if (data && data.data) {
                setWishlist(data.data);
            }
        } catch (error) {
            console.log('Error fetching wishlist', error);
            setWishlist([]);
        }
    };

    useEffect(() => {
        refreshWishlist();
    }, [token]);

    const addToWishlist = async (productId: string) => {
        setIsLoading(true);
        try {
            const res = await apiAddToWishlist(productId);
            toast.success(res.message || 'Added to wishlist');
            await refreshWishlist();
        } catch (error) {
            toast.error('Failed to add to wishlist');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const removeFromWishlist = async (productId: string) => {
        setIsLoading(true);
        try {
            const res = await apiRemoveFromWishlist(productId);
            toast.success(res.message || 'Removed from wishlist');
            await refreshWishlist();
        } catch (error) {
            toast.error('Failed to remove from wishlist');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const isInWishlist = (productId: string) => {
        return wishlist.some((p) => p.id === productId || p._id === productId);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                isLoading,
                addToWishlist,
                removeFromWishlist,
                isInWishlist
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
