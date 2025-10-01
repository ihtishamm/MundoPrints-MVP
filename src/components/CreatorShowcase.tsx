import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const creators = [
  { id: 1, name: "Studio Bloom", designs: "240+ designs", emoji: "🌸", gradient: "from-pink-300 to-rose-300" },
  { id: 2, name: "Modern Minimal", designs: "180+ designs", emoji: "✨", gradient: "from-blue-300 to-indigo-300" },
  { id: 3, name: "Wild & Free", designs: "320+ designs", emoji: "🦋", gradient: "from-purple-300 to-pink-300" },
  { id: 4, name: "Coffee Lovers Co", designs: "150+ designs", emoji: "☕", gradient: "from-amber-300 to-orange-300" },
];

const CreatorShowcase = () => {
  return (
    <section className="py-12 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Featured Creators</h2>
          <p className="text-muted-foreground">Discover unique designs from talented artists</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {creators.map((creator) => (
            <Card key={creator.id} className="group cursor-pointer border-0 shadow-card hover:shadow-elegant transition-all duration-200">
              <CardContent className="p-0">
                <div className={`aspect-square bg-gradient-to-br ${creator.gradient} flex items-center justify-center text-7xl transition-transform duration-200 group-hover:scale-105`}>
                  {creator.emoji}
                </div>
                <div className="p-4 text-center space-y-1">
                  <h3 className="font-semibold">{creator.name}</h3>
                  <p className="text-sm text-muted-foreground">{creator.designs}</p>
                  <Button variant="link" className="text-primary p-0 h-auto">
                    View Shop →
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CreatorShowcase;
