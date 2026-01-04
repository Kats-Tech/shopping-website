import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../../../components/ProductCard';
import QuickViewModal from '../../../components/QuickViewModal';
import { supabase } from '@/integrations/supabase/client';

const SIZES = ['S', 'M', 'L', 'XL'];

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string[];
  description?: string;
  stock_quantity?: number;
  slug: string;
  inStock: boolean;
  isBestSeller: boolean;
  [key: string]: any;
}

const NewArrivals = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchNewArrivals();
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleResize = () => {
    if (window.innerWidth < 640) setItemsPerView(1);
    else if (window.innerWidth < 768) setItemsPerView(2);
    else if (window.innerWidth < 1024) setItemsPerView(3);
    else setItemsPerView(4);
  };

  const fetchNewArrivals = async () => {
    try {
      const result = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('new_arrival', true)
        .order('created_at', { ascending: false })
        .limit(12);

      if (result.error) throw result.error;

      setProducts(
        (result.data || []).map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          originalPrice: p.original_price,
          image: p.images?.[0],
          images: p.images,
          description: p.description,
          stock_quantity: p.stock_quantity,
          slug: p.sku || p.id,
          inStock: p.stock_quantity > 0,
          isBestSeller: p.is_bestseller,
        }))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const next = () => {
    if (currentIndex < products.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!products.length && !loading) return null;

  return (
    <section className="py-24 bg-white border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-4">

        {/* HEADER */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest">
              New Drops
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Fresh styles just landed — limited pieces only
            </p>
          </div>

          {/* CONTROLS */}
          {products.length > itemsPerView && (
            <div className="flex space-x-2">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className="p-2 border border-black hover:bg-black hover:text-white transition disabled:opacity-30"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={next}
                disabled={currentIndex >= products.length - itemsPerView}
                className="p-2 border border-black hover:bg-black hover:text-white transition disabled:opacity-30"
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>

        {/* GRID */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="w-full sm:w-1/2 lg:w-1/4 px-2 flex-shrink-0"
              >
                <div className="relative">

                  {/* 🔥 LIMITED STOCK */}
                  {product.stock_quantity !== undefined &&
                    product.stock_quantity <= 10 && (
                      <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs px-3 py-1 rounded-full animate-pulse">
                        Limited Stock
                      </span>
                    )}

                  <ProductCard
                    product={product}
                    onQuickView={() => setQuickViewProduct(product)}
                    onViewDetail={() => navigate(`/product/${product.slug}`)}
                  />

                  {/* 👕 SIZE CHIPS */}
                  <div className="flex gap-2 justify-center mt-3">
                    {SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() =>
                          setSelectedSize((prev) => ({
                            ...prev,
                            [product.id]: size,
                          }))
                        }
                        className={`px-3 py-1 text-xs rounded-full border transition ${
                          selectedSize[product.id] === size
                            ? 'bg-black text-white'
                            : 'hover:bg-black hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <button
            onClick={() => navigate('/products')}
            className="
              px-12 py-4 border border-black
              uppercase tracking-widest text-sm font-semibold
              hover:bg-black hover:text-white transition
            "
          >
            Explore All Drops
          </button>
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={true}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
};

export default NewArrivals;
