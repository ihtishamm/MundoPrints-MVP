import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  title: string;
  price: string;
  emoji: string;
  gradient: string;
}

interface ProductGridProps {
  title: string;
  products: Product[];
}

const ProductGrid = ({ title, products }: ProductGridProps) => {
  return (
    <section className="py-12">
      <div className="container px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          <Button variant="link" className="text-primary hover:text-primary/80">
            View All →
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-card hover:shadow-elegant transition-all duration-200 cursor-pointer"
            >
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <div
                    className={`w-full h-full bg-gradient-to-br ${product.gradient} flex items-center justify-center text-6xl transition-transform duration-200 group-hover:scale-105`}
                  >
                    {product.emoji}
                  </div>
                  <button
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                    aria-label="Add to favorites"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-medium text-sm line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-lg font-bold text-primary">
                    {product.price}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
