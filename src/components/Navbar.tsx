import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, UtensilsCrossed, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/", isPage: true },
  { name: "About", href: "/about", isPage: true },
  { name: "Menu", href: "/menu", isPage: true },
  { name: "Gallery", href: "/gallery", isPage: true },
  { name: "Luxury Bar", href: "/luxury-bar", isPage: true },
  { name: "Contact", href: "/contact", isPage: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, isPage?: boolean) => {
    setIsMobileMenuOpen(false);
    if (!isPage && href.startsWith("/#")) {
      const id = href.split("#")[1];
      if (location.pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12",
        isScrolled || location.pathname !== "/" ? "bg-rich-black/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <UtensilsCrossed className="text-gold w-8 h-8" />
            <span className="text-2xl font-serif font-bold tracking-tighter gold-text-gradient">
              NEW YORK TASTE
            </span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.isPage ? (
                <Link
                  to={link.href}
                  className={cn(
                    "text-sm font-medium hover:text-gold transition-colors flex items-center gap-1",
                    location.pathname === link.href ? "text-gold" : "text-white"
                  )}
                >
                  {link.name === "Luxury Bar" && <Wine className="w-4 h-4" />}
                  {link.name}
                </Link>
              ) : (
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-medium hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              )}
            </motion.div>
          ))}
          <Button 
            className="bg-gold hover:bg-gold-dark text-rich-black font-bold rounded-full px-6"
            onClick={() => {
              if (location.pathname === "/") {
                document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.href = "/#reservation";
              }
            }}
          >
            RESERVE A TABLE
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-charcoal absolute top-full left-0 right-0 border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                link.isPage ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-lg font-medium hover:text-gold transition-colors",
                      location.pathname === link.href ? "text-gold" : "text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-lg font-medium hover:text-gold transition-colors"
                  >
                    {link.name}
                  </a>
                )
              ))}
              <Button 
                className="bg-gold hover:bg-gold-dark text-rich-black font-bold w-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (location.pathname === "/") {
                    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = "/#reservation";
                  }
                }}
              >
                RESERVE A TABLE
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
