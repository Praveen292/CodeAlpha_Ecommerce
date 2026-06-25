import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw, ChevronRight, Heart } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

interface ProductDetailPageProps {
  onAddToCart: (productId: string, quantity: number) => void;
}

export default function ProductDetailPage({ onAddToCart }: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setQuantity(1);
    supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('slug', slug)
      .single()
      .then(({ data, error }) => {
        if (!error && data) {
          setProduct(data as Product);
          // Fetch related products from same category
          if (data.category_id) {
            supabase
              .from('products')
              .select('*, categories(name, slug)')
              .eq('category_id', data.category_id)
              .neq('id', data.id)
              .limit(4)
              .then(({ data: rel }) => {
                if (rel) setRelated(rel as Product[]);
              });
          }
        }
        setLoading(false);
      });
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    onAddToCart(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Product Not Found</h2>
          <Link to="/shop" className="text-primary-600 hover:underline">Browse all products</Link>
        </div>
      </div>
    );
  }

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-neutral-500">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-primary-600">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-900">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-neutral-50">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 px-4 py-1.5 bg-accent-500 text-white text-sm font-bold rounded-full">
                  -{discount}% OFF
                </span>
              )}
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white">
                <Heart className="w-5 h-5 text-neutral-600" />
              </button>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full">
                {product.categories?.name || 'General'}
              </span>
              {product.in_stock ? (
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">
                  In Stock
                </span>
              ) : (
                <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full">
                  Out of Stock
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'}`}
                  />
                ))}
              </div>
              <span className="text-neutral-600 text-sm">{product.rating} ({product.review_count} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl font-bold text-neutral-900">${product.price.toFixed(2)}</span>
              {product.original_price && (
                <>
                  <span className="text-xl text-neutral-400 line-through">${product.original_price.toFixed(2)}</span>
                  <span className="px-2 py-1 bg-accent-50 text-accent-700 text-sm font-bold rounded-lg">
                    Save ${(product.original_price - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <p className="text-neutral-600 leading-relaxed mb-8">{product.description}</p>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-neutral-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock || added}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-8 rounded-2xl font-bold text-white transition-all active:scale-95 ${
                  added
                    ? 'bg-emerald-500'
                    : product.in_stock
                    ? 'bg-neutral-900 hover:bg-primary-600'
                    : 'bg-neutral-300 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {added ? 'Added to Cart!' : product.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-neutral-100">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-neutral-600">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-neutral-600">2-Year Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-neutral-600">30-Day Returns</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="bg-neutral-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onAddToCart={(id) => onAddToCart(id, 1)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
