import { useState } from "react";
import { useRoute, Link } from "wouter";
import { useGetProduct, getGetProductQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Truck, RotateCcw } from "lucide-react";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id || "";
  
  const { data: product, isLoading, error } = useGetProduct(productId, {
    query: {
      enabled: !!productId,
      queryKey: getGetProductQueryKey(productId)
    }
  });

  const { addToCart } = useCart();
  const { toast } = useToast();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState<string>("");

  // Initialize selections when product loads
  if (product && !selectedSize && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
  if (product && !selectedColor && product.colors.length > 0) setSelectedColor(product.colors[0]);
  if (product && !mainImage) setMainImage(product.images?.[0] || "/jeans-1.png");

  const handleAddToCart = () => {
    if (!product) return;
    
    if (!selectedSize || !selectedColor) {
      toast({
        title: "Please select options",
        description: "You must select a size and color before adding to cart.",
        variant: "destructive"
      });
      return;
    }

    addToCart(product, quantity, selectedSize, selectedColor);
    
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your bag.`,
      action: <Link href="/cart"><Button variant="outline" size="sm" className="rounded-none">View Cart</Button></Link>
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-[3/4] w-full rounded-none" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-32 w-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-1/4" />
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-10 w-12 rounded-none" />)}
              </div>
            </div>
            <Skeleton className="h-14 w-full rounded-none mt-8" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <p className="text-muted-foreground mb-8">The product you are looking for does not exist or has been removed.</p>
        <Button asChild rounded-none>
          <Link href="/catalog">Return to Catalog</Link>
        </Button>
      </div>
    );
  }

  const fallbackImages = ["/jeans-1.png", "/jeans-2.png", "/jeans-3.png"];
  const displayImages = product.images?.length ? product.images : fallbackImages;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <Link href="/catalog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-muted border border-border">
            <img 
              src={mainImage || displayImages[0]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          {displayImages.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {displayImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`aspect-square overflow-hidden bg-muted border ${mainImage === img ? 'border-primary ring-1 ring-primary' : 'border-transparent hover:border-border'}`}
                >
                  <img src={img} alt={`${product.name} ${i+1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{product.category}</span>
            <span className="font-mono text-xs text-muted-foreground px-2 py-1 bg-muted">ID: {product.id}</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-mono font-medium">${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="text-lg font-mono text-muted-foreground line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
            {product.oldPrice && (
              <Badge variant="destructive" className="rounded-none ml-2">Sale</Badge>
            )}
            {product.inStock ? (
              <Badge variant="outline" className="rounded-none border-green-500 text-green-600 dark:text-green-400">In Stock</Badge>
            ) : (
              <Badge variant="outline" className="rounded-none border-destructive text-destructive">Out of Stock</Badge>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-6 mb-8 flex-grow">
            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-sm uppercase tracking-wider">Color</span>
                  <span className="text-sm text-muted-foreground capitalize">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`relative w-10 h-10 rounded-full border-2 ${selectedColor === color ? 'border-primary' : 'border-transparent ring-1 ring-border hover:ring-primary/50'}`}
                      style={{ 
                        backgroundColor: color === 'black' ? '#111' : 
                                         color === 'blue' ? '#2563eb' : 
                                         color === 'indigo' ? '#312e81' : 
                                         color === 'white' ? '#f8fafc' : 
                                         color === 'grey' ? '#64748b' : color 
                      }}
                      title={color}
                    >
                      {selectedColor === color && (
                        <Check className={`absolute inset-0 m-auto h-4 w-4 ${['white', 'light', 'grey'].includes(color) ? 'text-black' : 'text-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-sm uppercase tracking-wider">Size</span>
                  <button className="text-xs text-muted-foreground underline underline-offset-4 hover:text-primary">Size Guide</button>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 border text-sm font-mono flex items-center justify-center transition-all ${
                        selectedSize === size 
                          ? 'border-primary bg-primary text-primary-foreground' 
                          : 'border-border bg-background hover:border-primary/50 text-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <span className="font-semibold text-sm uppercase tracking-wider block mb-2">Quantity</span>
              <div className="flex items-center w-32 border border-border">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-12 w-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex-1 h-12 flex items-center justify-center font-mono font-medium border-x border-border">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-12 w-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <Button 
              size="lg" 
              className="w-full h-14 rounded-none text-base font-semibold uppercase tracking-wider" 
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-start gap-3">
                <Truck className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold">Free Shipping</h4>
                  <p className="text-xs text-muted-foreground">On orders over $150</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold">30-Day Returns</h4>
                  <p className="text-xs text-muted-foreground">No questions asked</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
