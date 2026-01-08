'use client';

import { useEffect, useState } from 'react';
import { getCategories, getProducts } from '@/services/productService';
import { Category, Product } from '@/types';
import Loader from '@/components/Loader';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import HomeHero from '@/components/HomeHero';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(prodRes.data.slice(0, 10)); // Top 10 featured
        setCategories(catRes.data);
      } catch (error) {
        console.error('Error fetching home data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="flex flex-col gap-12">
      <HomeHero />
      {/* Hero / Main Slider */}
      <section className="container-custom mt-4">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4">
          {/* Swiper Main Banner */}
          <div className="w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden relative">
            <Swiper
              spaceBetween={0}
              centeredSlides={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={false}
              modules={[Autoplay, Pagination, Navigation]}
              className="h-full w-full"
            >
              {/* Mock Images - in real app, these would be from API or assets */}
              <SwiperSlide>
                <div className="relative w-full h-full bg-gray-200">
                  <Image src="https://ecommerce.routemisr.com/Route-Academy-categories/1681512840636.png" alt="Banner 1" fill className="object-cover" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="relative w-full h-full bg-gray-200">
                  <Image src="https://ecommerce.routemisr.com/Route-Academy-categories/1681512819876.png" alt="Banner 2" fill className="object-cover" />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
          {/* Side Banners */}
          <div className="hidden md:flex flex-col gap-4 h-[400px]">
            <div className="relative h-1/2 w-full rounded-xl overflow-hidden">
              <Image src="https://ecommerce.routemisr.com/Route-Academy-categories/1681512809188.png" alt="Side 1" fill className="object-cover" />
            </div>
            <div className="relative h-1/2 w-full rounded-xl overflow-hidden">
              <Image src="https://ecommerce.routemisr.com/Route-Academy-categories/1681512829288.png" alt="Side 2" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Slider */}
      <section className="container-custom">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Shop by Category</h2>
        <Swiper
          slidesPerView={2}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
          className="w-full"
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat._id}>
              <Link href={`/categories/${cat._id}`} className="group flex flex-col items-center gap-3">
                <div className="w-full aspect-square relative rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all">
                  <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                </div>
                <h3 className="text-sm font-medium text-gray-700 group-hover:text-primary transition-colors text-center">{cat.name}</h3>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Featured Products */}
      <section className="container-custom mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-primary font-medium hover:underline">View All</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id || product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
