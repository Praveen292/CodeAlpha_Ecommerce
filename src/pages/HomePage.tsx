import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from '../components/FeaturedProducts';
import PromoBanner from '../components/PromoBanner';
import Testimonials from '../components/Testimonials';
import StatsBanner from '../components/StatsBanner';

interface HomePageProps {
  onAddToCart: (productId: string) => void;
}

export default function HomePage({ onAddToCart }: HomePageProps) {
  return (
    <div>
      <Hero />
      <CategorySection />
      <FeaturedProducts onAddToCart={onAddToCart} />
      <PromoBanner />
      <StatsBanner />
      <Testimonials />
    </div>
  );
}
