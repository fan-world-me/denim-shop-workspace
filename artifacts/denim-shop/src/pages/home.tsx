import { useGetFeaturedProducts } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star, Truck, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredProducts, isLoading } = useGetFeaturedProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-muted/30">
        <div className="absolute inset-0 bg-[url('/jeans-2.png')] bg-cover bg-center bg-no-repeat opacity-40 mix-blend-multiply dark:opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center mt-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-6 uppercase">
            Raw. <br className="md:hidden" /> Authentic. <br className="md:hidden" /> Denim.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-medium">
            Premium quality jeans crafted with intention. Built to wear in, not wear out.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="h-14 px-8 text-base rounded-none w-full sm:w-auto">
              <Link href="/catalog">Shop the Collection</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-14 px-8 text-base rounded-none w-full sm:w-auto">
              <Link href="/catalog?category=jackets">View Jackets</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-12 bg-primary text-primary-foreground border-y border-primary-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Truck className="h-8 w-8 mb-4 opacity-80" />
              <h3 className="font-display font-bold text-lg mb-2">Free Global Shipping</h3>
              <p className="text-primary-foreground/80 text-sm">On all orders over $150</p>
            </div>
            <div className="flex flex-col items-center">
              <Star className="h-8 w-8 mb-4 opacity-80" />
              <h3 className="font-display font-bold text-lg mb-2">Premium Selvedge</h3>
              <p className="text-primary-foreground/80 text-sm">Sourced from top Japanese mills</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="h-8 w-8 mb-4 opacity-80" />
              <h3 className="font-display font-bold text-lg mb-2">Lifetime Guarantee</h3>
              <p className="text-primary-foreground/80 text-sm">Free repairs on all our denim</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2">Featured Denim</h2>
              <p className="text-muted-foreground">Our most popular styles, curated for you.</p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex gap-2">
              <Link href="/catalog">View All <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[400px] w-full rounded-none" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="mt-8 flex justify-center md:hidden">
            <Button variant="outline" asChild className="w-full rounded-none">
              <Link href="/catalog">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-20 bg-muted/50 border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/catalog?category=jeans" className="group relative h-[600px] overflow-hidden bg-card block">
              <img src="/jeans-1.png" alt="Jeans" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-3xl font-display font-bold text-white mb-2 uppercase">The Jeans</h3>
                <p className="text-white/80 mb-4">Straight, skinny, slim, and relaxed fits.</p>
                <span className="inline-flex items-center text-white font-medium group-hover:underline underline-offset-4">
                  Shop Category <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </div>
            </Link>
            <div className="grid grid-rows-2 gap-8">
              <Link href="/catalog?category=jackets" className="group relative overflow-hidden bg-card block">
                <img src="/jeans-2.png" alt="Jackets" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-display font-bold text-white mb-1 uppercase">Jackets</h3>
                  <span className="inline-flex items-center text-white text-sm font-medium group-hover:underline underline-offset-4">
                    Shop Category <ArrowRight className="ml-2 h-3 w-3" />
                  </span>
                </div>
              </Link>
              <Link href="/catalog?tags=black" className="group relative overflow-hidden bg-card block">
                <img src="/jeans-3.png" alt="Black Denim" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-display font-bold text-white mb-1 uppercase">Black Denim</h3>
                  <span className="inline-flex items-center text-white text-sm font-medium group-hover:underline underline-offset-4">
                    Shop Collection <ArrowRight className="ml-2 h-3 w-3" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
