import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="font-display font-bold text-2xl tracking-tighter mb-4 inline-block">
              DENIM<span className="text-primary">HOUSE</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mt-2 max-w-xs">
              Premium quality denim for the fashion-conscious. Crafted with intention, built to last.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Shop</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/catalog" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="/catalog?category=jeans" className="hover:text-primary transition-colors">Jeans</Link></li>
              <li><Link href="/catalog?category=jackets" className="hover:text-primary transition-colors">Jackets</Link></li>
              <li><Link href="/catalog?category=shirts" className="hover:text-primary transition-colors">Shirts</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Store Locator</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Careers</span></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Customer Service</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><span className="hover:text-primary transition-colors cursor-pointer">FAQ</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Shipping & Returns</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Size Guide</span></li>
              <li><span className="hover:text-primary transition-colors cursor-pointer">Track Order</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} DenimHouse. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
