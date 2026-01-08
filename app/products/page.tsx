'use client';

import { useEffect, useState } from 'react';
import { getProducts } from '@/services/productService';
import { Product } from '@/types';
import Loader from '@/components/Loader';
import ProductCard from '@/components/ProductCard';
import { FaSearch } from 'react-icons/fa';

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await getProducts();
                // Note: Real pagination API implementation requires handling 'page' param.
                // For this demo, we fetch the default page (usually 40 items) and client-side filter.
                setProducts(res.data);
                setFilteredProducts(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        const filtered = products.filter(p =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.category.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredProducts(filtered);
    }, [search, products]);

    if (loading) return <Loader fullScreen />;

    return (
        <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
                <div className="relative w-full md:w-96">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="text-center py-20 text-gray-500">No products found.</div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id || product._id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
