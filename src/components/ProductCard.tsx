import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import type { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  index?: number;
  onAddToCart?: (productId: string) => void;
}

export default function ProductCard({ product, index = 0, onAddToCart }: ProductCardProps) {
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100">
        {/* Image */}
        <Link to={`/product/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-neutral-50">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-accent-500 text-white text-xs font-bold rounded-full">
              -{discount}%
            </span>
          )}
          {product.featured && !discount && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-primary-500 text-white text-xs font-bold rounded-full">
              Featured
            </span>
          )}
          <button className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white shadow-md">
            <Heart className="w-4 h-4 text-neutral-600" />
          </button>
        </Link>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-neutral-700">{product.rating}</span>
            <span className="text-xs text-neutral-400">({product.review_count})</span>
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-semibold text-neutral-900 text-sm leading-tight mb-1 group-hover:text-primary-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-neutral-500 mb-3 line-clamp-1">{product.categories?.name || 'General'}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-neutral-900">${product.price.toFixed(2)}</span>
              {product.original_price && (
                <span className="text-sm text-neutral-400 line-through">${product.original_price.toFixed(2)}</span>
              )}
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(product.id);
              }}
              className="w-10 h-10 bg-neutral-900 text-white rounded-xl flex items-center justify-center hover:bg-primary-600 transition-colors active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
