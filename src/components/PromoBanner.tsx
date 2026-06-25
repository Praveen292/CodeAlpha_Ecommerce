import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-16 bg-neutral-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 text-accent-400 font-semibold text-sm uppercase tracking-wider mb-3">
              <Zap className="w-4 h-4" />
              Flash Sale
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              Up to 50% Off
            </h2>
            <p className="text-neutral-400 text-lg max-w-md">
              Limited time offer on selected premium products. Grab your favorites before they are gone.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-neutral-900 font-bold rounded-2xl hover:bg-neutral-100 transition-colors shadow-xl whitespace-nowrap"
          >
            Shop the Sale
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
