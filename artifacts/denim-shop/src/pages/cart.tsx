import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalItems, totalPrice, clearCart } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    toast({
      title: "Order Placed Successfully",
      description: "Thank you for shopping with DenimHouse. Your order is being processed.",
    });
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-lg">
        <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-display font-bold tracking-tight mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added any premium denim to your cart yet.
        </p>
        <Button asChild size="lg" className="rounded-none w-full sm:w-auto h-14 px-8 text-base">
          <Link href="/catalog">Discover the Collection</Link>
        </Button>
      </div>
    );
  }

  const shipping = totalPrice > 150 ? 0 : 15;
  const tax = totalPrice * 0.08; // 8% dummy tax
  const finalTotal = totalPrice + shipping + tax;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-8 uppercase">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>

          {items.map((item) => (
            <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-6 border-b border-border items-center">
              <div className="col-span-1 sm:col-span-6 flex gap-4">
                <Link href={`/product/${item.product.id}`} className="shrink-0 w-24 h-32 bg-muted border border-border block overflow-hidden group">
                  <img 
                    src={item.product.images?.[0] || "/jeans-1.png"} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="flex flex-col justify-center">
                  <span className="text-xs text-muted-foreground uppercase mb-1">{item.product.category}</span>
                  <Link href={`/product/${item.product.id}`} className="font-display font-medium hover:text-primary transition-colors line-clamp-2 mb-2">
                    {item.product.name}
                  </Link>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Color: <span className="capitalize text-foreground font-medium">{item.selectedColor}</span></p>
                    <p>Size: <span className="text-foreground font-mono font-medium">{item.selectedSize}</span></p>
                    <p className="sm:hidden mt-2 font-mono font-medium text-foreground">${item.product.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-1 sm:col-span-3 flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-4">
                <span className="sm:hidden text-sm font-medium text-muted-foreground">Quantity:</span>
                <div className="flex items-center border border-border h-10 w-28 bg-background">
                  <button 
                    onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                    className="h-full w-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <div className="flex-1 h-full flex items-center justify-center font-mono text-sm border-x border-border">
                    {item.quantity}
                  </div>
                  <button 
                    onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    className="h-full w-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  className="text-muted-foreground hover:text-destructive transition-colors p-2 sm:p-0 flex items-center gap-1 text-xs uppercase"
                >
                  <Trash2 className="h-3 w-3" /> <span className="sm:hidden">Remove</span>
                </button>
              </div>

              <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-end items-center sm:text-right">
                <span className="sm:hidden text-sm font-medium text-muted-foreground">Total:</span>
                <span className="font-mono font-medium text-lg">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-muted/30 border border-border p-6 md:p-8 sticky top-24">
            <h2 className="font-display font-bold text-xl uppercase mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                <span className="font-mono">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-mono">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Tax</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <Separator className="mb-4" />
            
            <div className="flex justify-between items-center mb-8">
              <span className="font-bold text-lg">Total</span>
              <span className="font-mono font-bold text-2xl">${finalTotal.toFixed(2)}</span>
            </div>
            
            <Button 
              size="lg" 
              className="w-full h-14 rounded-none text-base font-semibold uppercase tracking-wider"
              onClick={handleCheckout}
            >
              Checkout <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <div className="mt-6 text-center text-xs text-muted-foreground space-y-2">
              <p>Free shipping on orders over $150.</p>
              <p>Secure checkout powered by Stripe.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
