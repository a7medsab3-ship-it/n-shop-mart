'use client';

import { Suspense, useEffect, useState } from 'react'; // Added Suspense
import { getBrands } from '@/services/productService';
import { Brand } from '@/types';
import Loader from '@/components/Loader';
import Link from 'next/link';
import Image from 'next/image';

function BrandsContent() { // Extracted content component
    const [brands, setBrands] = useState<Brand[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const res = await getBrands();
                setBrands(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchBrands();
    }, []);

    if (loading) return <Loader fullScreen />;

    return (
        <div className="container-custom py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 border-b pb-4">Our Brands</h1>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {brands.map((brand) => (
                    <Link key={brand._id} href={`/products?brand=${brand._id}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 p-4 flex flex-col items-center justify-center">
                        <div className="relative w-full aspect-square bg-white rounded-lg overflow-hidden mb-4">
                            <Image src={brand.image} alt={brand.name} fill className="object-contain p-2" />
                        </div>
                        <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors text-center">{brand.name}</h3>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default function BrandsPage() {
    return (
        <Suspense fallback={<Loader fullScreen />}>
            <BrandsContent />
        </Suspense>
    );
}
