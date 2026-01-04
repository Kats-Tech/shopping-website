import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Star, Eye, Heart } from "lucide-react";
import { useStore } from "../store/useStore";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string[];
  weight?: string;
  pieces?: string;
  rating?: number;
  stock_quantity?: number;
  isBestSeller?: boolean;
  features?: string[];
  [key: string]: any;
}

interface ProductCardProps {
  product: Product;
  onViewDetail?: () => void;
  onQuickView?: (product?: Product) => void;
}

const ease = [0.16, 1, 0.3, 1];

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetail,
  onQuickView,
}) => {
  const addToCart = useStore((state) => state.addToCart);

  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const primaryImage =
    product.images?.[0] || product.image || "/placeholder.svg";
  const hoverImage =
    product.images && product.images.length > 1
      ? product.images[1]
      : primaryImage;

  const displayImage = isHovered ? hoverImage : primaryImage;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const isOutOfStock =
    product.stock_quantity !== undefined && product.stock_quantity <= 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ ...product, image: primaryImage });
  };

  return (
    <motion.div
      className="
        group cursor-pointer bg-white overflow-hidden
        border border-black/10
        transition-all duration-300
        hover:border-black
      "
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease }}
      onClick={onViewDetail}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      layout
    >
      {/* IMAGE */}
      <div className="relative bg-[#f5f5f5] overflow-hidden">
        <motion.img
          src={displayImage}
          alt={product.name}
          className="w-full h-[320px] object-cover"
          animate={{ scale: isHovered ? 1.06 : 1 }}
          transition={{ duration: 0.5, ease }}
        />

        {/* DISCOUNT TAG */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-black text-white px-2 py-1 text-[11px] font-bold tracking-wider uppercase">
            {discount}% OFF
          </div>
        )}

        {/* WISHLIST */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className={`
            absolute top-3 right-3 p-2 rounded-full
            transition
            ${
              isLiked
                ? "bg-black text-white"
                : "bg-white text-black hover:bg-black hover:text-white"
            }
          `}
        >
          <Heart
            className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`}
          />
        </button>

        {/* QUICK VIEW */}
        {onQuickView && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="
              absolute bottom-4 left-1/2 -translate-x-1/2
              opacity-0 group-hover:opacity-100
              bg-white text-black text-xs font-semibold
              px-4 py-2 uppercase tracking-widest
              border border-black
            "
            whileHover={{ scale: 1.05 }}
          >
            <Eye className="inline w-4 h-4 mr-2" />
            Quick View
          </motion.button>
        )}

        {/* OUT OF STOCK */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
            <span className="bg-black text-white px-4 py-2 text-xs uppercase tracking-widest">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* INFO */}
      <div className="p-4 space-y-2 text-left">
        <h3
          className="
            text-sm font-semibold uppercase tracking-wide
            line-clamp-2
            group-hover:underline
          "
        >
          {product.name}
        </h3>

        {/* RATING */}
        {product.rating && (
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "text-black fill-black"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-[11px] text-gray-500 ml-1">
              {product.rating}
            </span>
          </div>
        )}

        {/* PRICE */}
        <div className="flex items-center space-x-2">
          <span className="text-base font-bold text-black">
            ₹{product.price}
          </span>

          {product.originalPrice && (
            <span className="text-sm line-through text-gray-400">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="
            mt-3 w-full flex items-center justify-center space-x-2
            border border-black
            py-2 text-xs font-semibold uppercase tracking-widest
            transition
            hover:bg-black hover:text-white
            disabled:opacity-40
          "
        >
          <Plus className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
