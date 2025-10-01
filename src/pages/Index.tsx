import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryCircles from "@/components/CategoryCircles";
import ProductGrid from "@/components/ProductGrid";
import PromoBanner from "@/components/PromoBanner";
import CreatorShowcase from "@/components/CreatorShowcase";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import HomeProductsGrid from "@/components/HomeProductsGrid";

const topSellingProducts = [
  {
    id: 1,
    title: "Custom Typography T-Shirt",
    price: "$24.99",
    emoji: "👕",
    gradient: "from-purple-200 to-pink-200",
  },
  {
    id: 2,
    title: "Personalized Coffee Mug",
    price: "$18.99",
    emoji: "☕",
    gradient: "from-blue-200 to-cyan-200",
  },
  {
    id: 3,
    title: "Celebration Greeting Card",
    price: "$5.99",
    emoji: "🎉",
    gradient: "from-orange-200 to-yellow-200",
  },
  {
    id: 4,
    title: "Custom Phone Case",
    price: "$22.99",
    emoji: "📱",
    gradient: "from-green-200 to-emerald-200",
  },
  {
    id: 5,
    title: "Personalized Tote Bag",
    price: "$19.99",
    emoji: "👜",
    gradient: "from-pink-200 to-rose-200",
  },
  {
    id: 6,
    title: "Custom Wall Art Print",
    price: "$29.99",
    emoji: "🖼️",
    gradient: "from-indigo-200 to-purple-200",
  },
  {
    id: 7,
    title: "Designer Sticker Pack",
    price: "$8.99",
    emoji: "✨",
    gradient: "from-yellow-200 to-amber-200",
  },
  {
    id: 8,
    title: "Personalized Notebook",
    price: "$14.99",
    emoji: "📔",
    gradient: "from-teal-200 to-cyan-200",
  },
];

const newArrivals = [
  {
    id: 9,
    title: "Seasonal Wrapping Paper",
    price: "$12.99",
    emoji: "🎁",
    gradient: "from-red-200 to-pink-200",
  },
  {
    id: 10,
    title: "Holiday Ornaments Set",
    price: "$34.99",
    emoji: "🎄",
    gradient: "from-green-200 to-emerald-200",
  },
  {
    id: 11,
    title: "Custom Pet Portrait",
    price: "$49.99",
    emoji: "🐾",
    gradient: "from-purple-200 to-violet-200",
  },
  {
    id: 12,
    title: "Motivational Poster",
    price: "$19.99",
    emoji: "💪",
    gradient: "from-orange-200 to-red-200",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero />
        <CategoryCircles />

        <ProductGrid
          title="Welcome to MundoPrints!"
          products={topSellingProducts}
        />

        <PromoBanner
          title="Plan it with friends. Make it yours with MundoPrints."
          description="Join our creator community and bring your designs to life on quality products with no upfront costs."
          ctaText="Start Creating for Free"
          variant="primary"
        />

        <HomeProductsGrid title="New on MundoPrints" products={newArrivals} />

        <PromoBanner
          title="Unlimited Free Shipping on All Orders!"
          description="Get your custom products delivered with no shipping fees. Limited time offer for all customers."
          ctaText="Start Shopping Today"
          variant="accent"
        />

        <CreatorShowcase />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
