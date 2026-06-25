import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Package } from 'lucide-react';
import type { CartItem } from '../lib/supabase';

interface CartPageProps {
  cartItems: CartItem[];
  cartTotal: number;
  onUpdateQuantity: (cartItemId: string, quantity: number) => void;
  onRemove: (cartItemId: string) => void;
  onClear: () => void;
}

export default function CartPage({ cartItems, cartTotal, onUpdateQuantity, onRemove, onClear }: CartPageProps) {
  const navigate = useNavigate();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemove = (id: string) => {
    setRemovingId(id);
    setTimeout(() => {
      onRemove(id);
      setRemovingId(null);
    }, 300);
  };

  const shipping = cartTotal > 100 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 bg-neutral-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Your Cart is Empty</h2>
          <p className="text-neutral-500 mb-8 max-w-sm mx-auto">Looks like you have not added anything to your cart yet. Explore our products and find something you love.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 bg-neutral-900 text-white font-semibold rounded-2xl hover:bg-primary-600 transition-colors"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-neutral-900 mb-8"
        >
          Shopping Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
        </motion.h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-neutral-50 border-b border-neutral-200 text-sm font-medium text-neutral-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
                <div className="col-span-1" />
              </div>

              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-4 px-6 py-5 border-b border-neutral-100 items-center ${removingId === item.id ? 'opacity-50' : ''}`}
                  >
                    <div className="col-span-6 flex gap-4">
                      <Link to={`/product/${item.products?.slug}`} className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-50 shrink-0">
                        <img src={item.products?.image_url} alt={item.products?.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <Link to={`/product/${item.products?.slug}`} className="font-semibold text-neutral-900 hover:text-primary-600 transition-colors line-clamp-2">
                          {item.products?.name}
                        </Link>
                        <span className="text-sm text-neutral-500 mt-1">${item.products?.price.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="col-span-3 flex justify-center">
                      <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-neutral-50 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-2 text-right font-semibold text-neutral-900">
                      ${((item.products?.price || 0) * item.quantity).toFixed(2)}
                    </div>

                    <div className="col-span-1 flex justify-end">
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between mt-4">
              <Link to="/shop" className="text-primary-600 font-medium hover:underline text-sm">
                Continue Shopping
              </Link>
              <button
                onClick={onClear}
                className="text-red-500 font-medium hover:text-red-600 text-sm"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-96 shrink-0"
          >
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-neutral-900 mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Tax (8%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
              </div>

              {shipping > 0 && (
                <div className="flex items-center gap-2 p-3 bg-primary-50 rounded-xl mb-6">
                  <Package className="w-4 h-4 text-primary-600" />
                  <span className="text-xs text-primary-700">
                    Add ${(100 - cartTotal).toFixed(2)} more for free shipping!
                  </span>
                </div>
              )}

              <div className="border-t border-neutral-200 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-bold text-neutral-900">Total</span>
                  <span className="font-bold text-xl text-neutral-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-neutral-900 text-white font-bold rounded-2xl hover:bg-primary-600 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
