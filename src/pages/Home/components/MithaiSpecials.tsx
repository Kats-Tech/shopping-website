/** UPDATED TRENDING NOW — GEN Z STREETWEAR **/
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Plus, Flame } from "lucide-react";
import QuickViewModal from "../../../components/QuickViewModal";
import { supabase } from "@/integrations/supabase/client";
import { useStore } from "@/store/useStore";

const SIZES = ["S", "M", "L", "XL"];

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  stock_quantity?: number;
  slug: string;
  isBestSeller: boolean;
}

const TrendingNow = () => {
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleResize = () => {
    if (window.innerWidth < 640) setItemsPerView(1);
    else if (window.innerWidth < 768) setItemsPerView(2);
    else if (window.innerWidth < 1024) setItemsPerView(3);
    else setItemsPerView(4);
  };

  const fetchProducts = async () => {
    try {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(12);

      setProducts(
        (data || []).map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          originalPrice: p.original_price,
          image: p.images?.[0] || "/placeholder.svg",
          images: p.images,
          stock_quantity: p.stock_quantity,
          slug: p.sku || p.id,
          isBestSeller: p.is_bestseller,
        }))
      );
    } finally {
      setLoading(false);
    }
  };

  const next = () => {
    if (currentIndex < products.length - itemsPerView)
      setCurrentIndex(currentIndex + 1);
  };

  const prev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  if (!loading && products.length === 0) return null;

  return (
    <section className="py-20 bg-[#F6F6F6]">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Trending Now 🔥
          </h2>
          <p className="mt-2 text-black/60">
            Fresh drops. Limited stock. No restocks.
          </p>
        </div>

        {/* CONTROLS */}
        {products.length > itemsPerView && (
          <div className="flex justify-between mb-6">
            <button onClick={prev} disabled={currentIndex === 0}>
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              disabled={currentIndex >= products.length - itemsPerView}
            >
              <ChevronRight />
            </button>
          </div>
        )}

        {/* CAROUSEL */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {products.map((product) => (
              <div key={product.id} className="px-2 w-full sm:w-1/2 lg:w-1/4 flex-shrink-0">
                <div
                  onClick={() => navigate(`/product/${product.slug}`)}
                  className="bg-white rounded-2xl border shadow hover:shadow-xl p-4 cursor-pointer relative"
                >
                  {/* IMAGE */}
                  <div className="relative h-60 rounded-xl overflow-hidden mb-4">
                    <img
                      src={
                        hoveredId === product.id
                          ? product.images?.[1] || product.image
                          : product.image
                      }
                      onMouseEnter={() => setHoveredId(product.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="w-full h-full object-cover transition"
                    />

                    {/* LIMITED STOCK */}
                    {product.stock_quantity !== undefined &&
                      product.stock_quantity <= 10 && (
                        <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-xs rounded-full animate-pulse">
                          Limited Stock
                        </span>
                      )}
                  </div>

                  {/* NAME */}
                  <h3 className="font-semibold line-clamp-2 mb-2">
                    {product.name}
                  </h3>

                  {/* PRICE */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm line-through text-black/40">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* SIZE CHIPS */}
                  <div className="flex gap-2 mb-4">
                    {SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSize((prev) => ({
                            ...prev,
                            [product.id]: size,
                          }));
                        }}
                        className={`px-3 py-1 text-xs rounded-full border ${
                          selectedSize[product.id] === size
                            ? "bg-black text-white"
                            : "bg-white hover:bg-black hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickViewProduct(product);
                      }}
                      className="flex-1 bg-black text-white py-2 rounded-lg text-sm"
                    >
                      Quick View
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart({
                          ...product,
                          size: selectedSize[product.id],
                        });
                      }}
                      className="p-2 bg-black text-white rounded-lg"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate("/products")}
            className="px-10 py-4 bg-black text-white rounded-full font-semibold tracking-wide"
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

export default TrendingNow;
