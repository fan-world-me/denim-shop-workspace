import { Product } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // Use generic image if no images available, but we fall back to a public image we generated
  const displayImage = product.images?.[0] || "/jeans-1.png";
  
  return (
    <Card className="group overflow-hidden rounded-none border-border/50 hover:border-primary/50 transition-colors h-full flex flex-col bg-card">
      <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-muted">
        <img 
          src={displayImage} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        {product.oldPrice && (
          <Badge className="absolute top-2 right-2 rounded-none bg-destructive text-destructive-foreground">
            SALE
          </Badge>
        )}
        {product.featured && !product.oldPrice && (
          <Badge className="absolute top-2 right-2 rounded-none bg-primary text-primary-foreground">
            FEATURED
          </Badge>
        )}
      </Link>
      <CardContent className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <div className="text-xs text-muted-foreground mb-1 flex justify-between">
            <span>{product.category}</span>
            <span className="font-mono">{product.id.slice(0, 6)}</span>
          </div>
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="font-display font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <span className="font-mono font-medium">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="font-mono text-xs text-muted-foreground line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
