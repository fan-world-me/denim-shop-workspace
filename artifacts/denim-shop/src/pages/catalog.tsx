import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useListProducts, useGetProductStats, ListProductsSortBy, getListProductsQueryKey } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

export default function Catalog() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<ListProductsSortBy>(ListProductsSortBy.newest);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [debouncedPriceRange, setDebouncedPriceRange] = useState<[number, number]>([0, 500]);

  // Handle slider debouncing
  useMemo(() => {
    const timer = setTimeout(() => setDebouncedPriceRange(priceRange), 500);
    return () => clearTimeout(timer);
  }, [priceRange]);

  const { data: stats } = useGetProductStats();
  
  const queryParams = {
    search: debouncedSearch || undefined,
    category: category === "all" ? undefined : category,
    tags: selectedTags.length > 0 ? selectedTags.join(",") : undefined,
    sortBy: sort,
    minPrice: debouncedPriceRange[0],
    maxPrice: debouncedPriceRange[1]
  };

  const { data: products, isLoading } = useListProducts(queryParams, {
    query: {
      enabled: true,
      queryKey: getListProductsQueryKey(queryParams)
    }
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory(undefined);
    setSelectedTags([]);
    setSort(ListProductsSortBy.newest);
    if (stats) {
      setPriceRange([stats.priceRange.min, stats.priceRange.max]);
    }
  };

  // Set initial price range when stats load
  useMemo(() => {
    if (stats && priceRange[1] === 500) {
      setPriceRange([stats.priceRange.min, stats.priceRange.max]);
    }
  }, [stats]);

  const Sidebar = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-lg">Filters</h3>
        {(selectedTags.length > 0 || category || search) && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2 text-xs">
            Clear All
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-sm">Categories</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="cat-all" 
              checked={!category}
              onCheckedChange={() => setCategory(undefined)}
            />
            <Label htmlFor="cat-all" className="cursor-pointer">All Products ({stats?.total || 0})</Label>
          </div>
          {stats?.categories.map((cat) => (
            <div key={cat.name} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${cat.name}`} 
                checked={category === cat.name}
                onCheckedChange={(checked) => setCategory(checked ? cat.name : undefined)}
              />
              <Label htmlFor={`cat-${cat.name}`} className="cursor-pointer capitalize">
                {cat.name} ({cat.count})
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="font-semibold text-sm">Price Range</h4>
          <span className="text-xs text-muted-foreground">${priceRange[0]} - ${priceRange[1]}</span>
        </div>
        <Slider
          defaultValue={[0, 500]}
          min={stats?.priceRange.min || 0}
          max={stats?.priceRange.max || 500}
          step={5}
          value={priceRange}
          onValueChange={(val: number[]) => setPriceRange(val as [number, number])}
          className="mt-6"
        />
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-sm">Tags</h4>
        <div className="flex flex-wrap gap-2">
          {stats?.tags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className="cursor-pointer rounded-none capitalize"
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold tracking-tight mb-4 uppercase">The Catalog</h1>
        <p className="text-muted-foreground max-w-2xl">
          Browse our complete collection of premium denim. Use the filters to find your perfect fit.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0 sticky top-24">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <div className="flex-1 w-full">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-muted/50 p-4 border border-border">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 rounded-none border-border/50 bg-background"
              />
              {search && (
                <button 
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden flex-1 rounded-none border-border/50">
                    <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto">
                  <SheetHeader className="mb-6">
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>Refine your product search</SheetDescription>
                  </SheetHeader>
                  <Sidebar />
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={(v) => setSort(v as ListProductsSortBy)}>
                <SelectTrigger className="w-full sm:w-[180px] rounded-none border-border/50 bg-background">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ListProductsSortBy.newest}>Newest Arrivals</SelectItem>
                  <SelectItem value={ListProductsSortBy.popular}>Most Popular</SelectItem>
                  <SelectItem value={ListProductsSortBy.price_asc}>Price: Low to High</SelectItem>
                  <SelectItem value={ListProductsSortBy.price_desc}>Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters Display */}
          {(selectedTags.length > 0 || category || search) && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-sm text-muted-foreground mr-2">Active filters:</span>
              {category && (
                <Badge variant="secondary" className="rounded-none capitalize flex items-center gap-1">
                  Cat: {category}
                  <X className="h-3 w-3 cursor-pointer ml-1" onClick={() => setCategory(undefined)} />
                </Badge>
              )}
              {selectedTags.map(tag => (
                <Badge key={tag} variant="secondary" className="rounded-none capitalize flex items-center gap-1">
                  Tag: {tag}
                  <X className="h-3 w-3 cursor-pointer ml-1" onClick={() => toggleTag(tag)} />
                </Badge>
              ))}
              {search && (
                <Badge variant="secondary" className="rounded-none flex items-center gap-1">
                  Search: "{search}"
                  <X className="h-3 w-3 cursor-pointer ml-1" onClick={() => setSearch("")} />
                </Badge>
              )}
              <Button variant="link" size="sm" onClick={clearFilters} className="h-6 px-2 text-xs">
                Clear All
              </Button>
            </div>
          )}

          {/* Product Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[350px] w-full rounded-none" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-border/50 bg-muted/20">
              <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                We couldn't find any products matching your current filters. Try adjusting your search or clearing some filters.
              </p>
              <Button onClick={clearFilters} rounded-none>Clear Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Temporary Badge override for local usage until we import from UI
import { Badge as UIBadge } from "@/components/ui/badge";
const Badge = ({ children, variant, className, onClick }: any) => {
  return <UIBadge variant={variant} className={className} onClick={onClick}>{children}</UIBadge>;
};
