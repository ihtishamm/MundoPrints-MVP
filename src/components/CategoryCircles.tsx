import { Shirt, Coffee, Flower, Gift, Heart, Sparkles } from "lucide-react";

const categories = [
  { icon: Shirt, label: "T-Shirts", color: "from-purple-400 to-pink-400" },
  { icon: Coffee, label: "Mugs & Drinkware", color: "from-blue-400 to-cyan-400" },
  { icon: Flower, label: "Stickers", color: "from-orange-400 to-yellow-400" },
  { icon: Gift, label: "Gifts", color: "from-green-400 to-emerald-400" },
  { icon: Heart, label: "Cards", color: "from-red-400 to-pink-400" },
  { icon: Sparkles, label: "Accessories", color: "from-indigo-400 to-purple-400" },
];

const CategoryCircles = () => {
  return (
    <section className="py-12 border-b">
      <div className="container px-4">
        <div className="flex overflow-x-auto gap-8 pb-4 scrollbar-hide snap-x snap-mandatory">
          {categories.map((category, index) => (
            <button
              key={index}
              className="flex-shrink-0 flex flex-col items-center gap-3 group snap-start"
              aria-label={`Shop ${category.label}`}
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center shadow-card transition-all duration-200 group-hover:scale-110 group-hover:shadow-elegant`}>
                <category.icon className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                {category.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCircles;
