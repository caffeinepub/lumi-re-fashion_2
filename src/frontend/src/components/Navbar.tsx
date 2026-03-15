import { Button } from "@/components/ui/button";
import { useLocalCart } from "@/context/LocalCartContext";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { itemCount } = useLocalCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home", ocid: "nav.home_link" },
    { to: "/shop", label: "Shop", ocid: "nav.shop_link" },
    { to: "/men", label: "Men", ocid: "nav.men_link" },
    { to: "/women", label: "Women", ocid: "nav.women_link" },
    { to: "/about", label: "About", ocid: "nav.about_link" },
    { to: "/contact", label: "Contact", ocid: "nav.contact_link" },
  ];

  const logoColor = isScrolled ? "text-foreground" : "text-white";
  const linkColor = isScrolled
    ? "text-foreground/60 hover:text-foreground"
    : "text-white/70 hover:text-white";
  const iconColor = isScrolled ? "text-foreground" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/97 backdrop-blur-md border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          to="/"
          className={`font-display text-2xl lg:text-3xl tracking-[0.3em] font-light italic transition-colors duration-300 ${logoColor}`}
        >
          Lumière
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={link.ocid}
              className={`font-body text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 ${linkColor}`}
              activeProps={{
                className: `font-body text-[11px] tracking-[0.2em] uppercase ${
                  isScrolled ? "text-foreground" : "text-white"
                }`,
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-5">
          <Link to="/cart" data-ocid="nav.cart_link" className="relative">
            <ShoppingBag
              className={`h-[18px] w-[18px] transition-colors ${iconColor}`}
            />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 flex items-center justify-center text-[8px] font-medium bg-foreground text-background rounded-full">
                {itemCount}
              </span>
            )}
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className={`lg:hidden h-8 w-8 ${iconColor} hover:bg-transparent`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? (
              <X className="h-[18px] w-[18px]" />
            ) : (
              <Menu className="h-[18px] w-[18px]" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="lg:hidden bg-background border-t border-border px-6 pt-6 pb-8 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid={link.ocid}
              className="font-body text-[11px] tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground py-3 border-b border-border/50 last:border-0"
              onClick={() => setIsMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
