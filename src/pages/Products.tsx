import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import ProductFiltersComponent, { ProductFilters } from '../components/ProductFilters';
import { Input } from '@/components/ui/input';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { scrollToTopInstant } from '@/utils/scrollToTop';
import { Button } from '@/components/ui/button';

const Products = () => {
  const { selectedCategory, setSelectedCategory } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<ProductFilters>({
    categories: [],
    priceRange: [0, 10000],
    features: [],
    rating: 0,
    inStock: false,
    isBestseller: false,
    sortBy: 'name',
  });

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    scrollToTopInstant();
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setProducts([]);
    fetchProducts(1);
  }, [selectedCategory, searchTerm, filters]);

  const fetchProducts = async (pageNum = 1) => {
    pageNum === 1 ? setLoading(true) : setIsLoadingMore(true);

    try {
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .range((pageNum - 1) * 10, pageNum * 10 - 1);

      if (selectedCategory !== 'All') {
        const { data } = await supabase
          .from('categories')
          .select('id')
          .eq('name', selectedCategory)
          .single();

        if (data) query = query.eq('category_id', data.id);
      }

      if (searchTerm) query = query.ilike('name', `%${searchTerm}%`);
      if (filters.inStock) query = query.gt('stock_quantity', 0);
      if (filters.isBestseller) query = query.eq('is_bestseller', true);

      const { data, error } = await query;
      if (error) throw error;

      setProducts(prev => pageNum === 1 ? data || [] : [...prev, ...(data || [])]);
      setHasMore((data || []).length === 10);
      setTotalProducts(prev => pageNum === 1 ? (data?.length || 0) : prev);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setIsLoadingMore(false);
    }
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('name').eq('is_active', true);
    setCategories(['All', ...(data?.map(c => c.name) || [])]);
  };

  const loadMore = useCallback(() => {
    if (hasMore && !isLoadingMore) {
      const next = page + 1;
      setPage(next);
      fetchProducts(next);
    }
  }, [page, hasMore, isLoadingMore]);

  const lastProductRef = useCallback((node: HTMLDivElement) => {
    if (loading || isLoadingMore) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) loadMore();
    });
    if (node) observer.current.observe(node);
  }, [loading, isLoadingMore, hasMore, loadMore]);

  return (
    <div className="min-h-screen bg-white">
      {/* FILTER DRAWER */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowFilters(false)} />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white z-50 transition-transform ${
          showFilters ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between mb-6">
            <h3 className="text-lg font-bold uppercase">Filters</h3>
            <X onClick={() => setShowFilters(false)} className="cursor-pointer" />
          </div>
          <ProductFiltersComponent
            onFiltersChange={setFilters}
            categories={categories}
          />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 py-10">
        {/* SEARCH + CATEGORY */}
        <div className="space-y-6 mb-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 border uppercase text-xs tracking-widest transition
                  ${
                    selectedCategory === cat
                      ? 'bg-black text-white border-black'
                      : 'border-black/20 hover:border-black'
                  }`}
              >
                {cat}
              </button>
            ))}

            <Button onClick={() => setShowFilters(true)} variant="outline">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <div
              key={product.id}
              ref={idx === products.length - 1 ? lastProductRef : null}
            >
              <ProductCard
                product={{
                  ...product,
                  image: product.images?.[0] || '/placeholder.svg',
                  slug: product.sku || product.id,
                }}
                onViewDetail={() => navigate(`/product/${product.sku || product.id}`)}
              />
            </div>
          ))}
        </div>

        {/* LOADER */}
        {isLoadingMore && (
          <div className="flex justify-center py-10">
            <div className="h-10 w-10 border-2 border-black border-t-transparent animate-spin rounded-full" />
          </div>
        )}

        {/* EMPTY */}
        {!loading && products.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-bold uppercase mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="px-8 py-3 border border-black uppercase tracking-widest text-sm hover:bg-black hover:text-white"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
