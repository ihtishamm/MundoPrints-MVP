import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface PromoBannerProps {
  title: string;
  description: string;
  ctaText: string;
  variant?: "primary" | "accent";
}

const PromoBanner = ({ title, description, ctaText, variant = "primary" }: PromoBannerProps) => {
  const gradientClass = variant === "primary" ? "bg-hero-gradient" : "bg-promo-gradient";
  
  return (
    <section className="py-12">
      <div className="container px-4">
        <div className={`${gradientClass} rounded-2xl p-8 md:p-12 text-white relative overflow-hidden`}>
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <span className="text-sm font-semibold uppercase tracking-wider">Special Offer</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
            <p className="text-lg mb-6 opacity-90">{description}</p>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 shadow-lg"
            >
              {ctaText}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
