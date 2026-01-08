'use client';

import { Suspense, useEffect, useState } from 'react'; // Added Suspense
import { getCategories } from '@/services/productService';
import { Category } from '@/types';
import Loader from '@/components/Loader';
import Link from 'next/link';
import Image from 'next/image';

function CategoriesContent() { // Extracted content component
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await getCategories();
                setCategories(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 border-b pb-4">Browse Categories</h1>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {categories.map((cat) => (
                    <Link key={cat._id} href={`/products?category=${cat._id}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100">
                        <div className="relative w-full aspect-[4/3] bg-gray-50">
                            <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-4 text-center">
                            <h3 className="font-bold text-gray-800 text-lg group-hover:text-primary transition-colors">{cat.name}</h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default function CategoriesPage() {
    return (
        <Suspense fallback={<Loader fullScreen />}>
            <CategoriesContent />
        </Suspense>
    );
}
