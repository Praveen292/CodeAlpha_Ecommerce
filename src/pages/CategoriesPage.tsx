import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { supabase, type Category, type Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

interface CategoriesPageProps {
  onAddToCart: (productId: string) => void;
}

export default function CategoriesPage({ onAddToCart }: CategoriesPageProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  useEffect(() => {
    if (!selectedCategory) {
      setProducts([]);
      return;
    }
    setLoading(true);
    supabase
      .from('products')
      .select('*, categories(name, slug)')
      .eq('category_id', selectedCategory)
      .then(({ data }) => {
        if (data) setProducts(data as Product[]);
        setLoading(false);
      });
  }, [selectedCategory]);

  return (
    <div className="min-h-screen pt-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-neutral-900">Categories</h1>
          <p className="text-neutral-500 mt-2">Explore our curated collections</p>
        </motion.div>

        {!selectedCategory ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedCategory(cat.id)}
                className="group relative h-80 rounded-3xl overflow-hidden text-left"
              >
                <img
                  src={cat.image_url || ''}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                  <div className="flex items-center gap-2 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                    <span className="font-medium">Browse Collection</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={() => setSelectedCategory(null)}
              className="mb-6 text-primary-600 font-medium hover:underline"
            >
              &larr; Back to Categories
            </button>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              {categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl h-80 animate-pulse bg-neutral-200" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <p className="text-neutral-500">No products in this category yet.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} onAddToCart={onAddToCart} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
