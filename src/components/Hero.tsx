import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="block">Fancy taste finds</span>
              <span className="block bg-hero-gradient bg-clip-text text-transparent">
                Celebrate special moments
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Discover custom products with curated designs for every celebration and milestone.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-elegant group">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">
                Create Your Design
              </Button>
            </div>
          </div>

          {/* Product Showcase */}
          <div className="relative grid grid-cols-2 gap-4 animate-scale-in">
            <div className="space-y-4">
              <div className="aspect-square rounded-xl bg-secondary/50 backdrop-blur-sm border overflow-hidden group">
                <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center text-6xl">
                  🎨
                </div>
              </div>
              <div className="aspect-[4/5] rounded-xl bg-secondary/50 backdrop-blur-sm border overflow-hidden group">
                <div className="w-full h-full bg-gradient-to-br from-blue-200 to-cyan-200 flex items-center justify-center text-6xl">
                  🎁
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-[4/5] rounded-xl bg-secondary/50 backdrop-blur-sm border overflow-hidden group">
                <div className="w-full h-full bg-gradient-to-br from-orange-200 to-yellow-200 flex items-center justify-center text-6xl">
                  👕
                </div>
              </div>
              <div className="aspect-square rounded-xl bg-secondary/50 backdrop-blur-sm border overflow-hidden group">
                <div className="w-full h-full bg-gradient-to-br from-green-200 to-emerald-200 flex items-center justify-center text-6xl">
                  ☕
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
