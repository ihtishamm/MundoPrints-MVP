import { ShoppingCart, Search, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      {/* Top Promotional Banner */}
      <div className="bg-[hsl(var(--primary))] text-primary-foreground">
        <div className="container flex h-10 items-center justify-between px-4 text-sm">
          <div className="flex items-center gap-4">
            <a href="#" className="font-medium hover:underline">
              EVENTS
            </a>
            <a href="#" className="font-medium hover:underline">
              PLUS
            </a>
          </div>
          <div className="hidden md:flex items-center gap-2 font-medium">
            <span>
              Get FREE Shipping & More with MundoPrints Plus Membership *
            </span>
          </div>
          <a
            href="#"
            className="flex items-center gap-1 font-medium hover:underline"
          >
            <span>Learn More</span>
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b">
        <div className="container flex h-16 items-center justify-between gap-4 px-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="MundoPrints logo" className="h-8 w-8" />
            <span className="text-2xl font-bold text-primary">MundoPrints</span>
          </a>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative w-full">
              <Input
                placeholder="Search for products or designs"
                className="pl-4 pr-12 h-11 bg-secondary border-0 rounded-full"
              />
              <Button
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full"
              >
                <Search className="h-4 w-4" />
                <span className="sr-only">Search</span>
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="ghost" className="hidden lg:flex">
              Sell on MundoPrints
            </Button>
            <Button className="hidden md:flex">Sign in</Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-semibold">
                0
              </span>
              <span className="sr-only">Shopping cart</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
