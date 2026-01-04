import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Star, Plus, Minus, ShoppingCart, Heart,
  ChevronLeft, ChevronRight, Shield, Award,
  CheckCircle, ChevronDown, ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { formatPrice, calculateDiscount } from '@/utils/currency';
import ProductCard from '@/components/ProductCard';
import { supabase } from '@/integrations/supabase/client';
import { scrollToTopInstant } from '@/utils/scrollToTop';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    features: false,
    specifications: false,
    details: false,
  });

  const { addToCart } = useStore();

  useEffect(() => {
    scrollToTopInstant();
    if (slug) fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      let { data, error } = await supabase
        .from('products')
        .select(`*, categories(name)`)
        .eq('sku', slug)
        .single();

      if (error && error.code === 'PGRST116') {
        ({ data, error } = await supabase
          .from('products')
          .select(`*, categories(name)`)
          .eq('id', slug)
          .single());
      }

      if (error) throw error;
      setProduct(data);

      if (data?.category_id) {
        const { data: related } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', data.category_id)
          .neq('id', data.id)
          .limit(8);

        setRelatedProducts(related || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        image: product.images?.[0],
        slug: product.sku || product.id,
      });
    }
  };

  const discountPercentage = product?.original_price
    ? calculateDiscount(product.original_price, product.price)
    : 0;

  const toggleSection = (section: 'features' | 'specifications' | 'details') => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  if (loading) {
    return <div className="min-h-screen bg-white" />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1300px] mx-auto px-4 py-10">

        {/* Breadcrumb */}
        <div className="text-sm mb-8 text-gray-500">
          <Link to="/" className="hover:text-black">Home</Link> /{' '}
          <Link to="/products" className="hover:text-black">Shop</Link> /{' '}
          <span className="text-black">{product.name}</span>
        </div>

        {/* MAIN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* IMAGE */}
          <div>
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.images?.[currentImageIndex]}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images?.length > 1 && (
              <div className="flex gap-2 mt-4">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-16 h-16 rounded-md overflow-hidden border ${
                      idx === currentImageIndex ? 'border-black' : 'border-transparent'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* INFO */}
          <div className="space-y-6">
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <button onClick={() => setIsFavorite(!isFavorite)}>
                <Heart className={`w-6 h-6 ${isFavorite ? 'fill-black' : ''}`} />
              </button>
            </div>

            {/* BADGES */}
            <div className="flex gap-2">
              <Badge variant="outline">{product.categories?.name}</Badge>
              {product.is_bestseller && (
                <Badge className="bg-black text-white">Bestseller</Badge>
              )}
            </div>

            {/* PRICE */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.original_price && (
                <>
                  <span className="line-through text-gray-400">
                    {formatPrice(product.original_price)}
                  </span>
                  <Badge variant="destructive">{discountPercentage}% OFF</Badge>
                </>
              )}
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* QUANTITY */}
            <div className="flex items-center gap-4">
              <div className="flex border rounded-md">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-3">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                className="bg-black text-white hover:bg-gray-900"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>

            {/* TRUST */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-3 border p-4 rounded-lg">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Authentic Quality</span>
              </div>
              <div className="flex items-center gap-3 border p-4 rounded-lg">
                <Award className="w-5 h-5" />
                <span className="text-sm">Premium Streetwear</span>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
