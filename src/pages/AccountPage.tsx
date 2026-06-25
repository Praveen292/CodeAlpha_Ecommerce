import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ArrowRight } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="min-h-screen pt-24 bg-neutral-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-4"
      >
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-12 h-12 text-neutral-400" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900 mb-2">My Account</h2>
        <p className="text-neutral-500 mb-8 max-w-sm mx-auto">Sign in to view your orders, manage addresses, and track shipments.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-3 bg-neutral-900 text-white font-semibold rounded-2xl hover:bg-primary-600 transition-colors"
        >
          Continue Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
