import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { supabase, type Product } from '../lib/supabase';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  onAddToCart: (productId: string) => void;
}

export default function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('featured', true)
      .limit(8)
      .then(({ data }) => {
        if (data) setProducts(data as Product[]);
      });
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-primary-600 font-semibold text-sm uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Handpicked
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">Featured Products</h2>
            <p className="text-neutral-500 mt-3 max-w-lg">Our most popular items, carefully selected for quality and style</p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
