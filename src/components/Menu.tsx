import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, X, CreditCard, CheckCircle2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet";

const menuCategories = ["Starters", "Main Course", "Steaks", "Desserts", "Drinks"];

const menuItems = {
  Starters: [
    { name: "Truffle Fries", price: 12, description: "Parmesan, parsley, truffle oil" },
    { name: "Crispy Calamari", price: 16, description: "Spicy marinara, lemon aioli" },
    { name: "Buffalo Wings", price: 14, description: "Blue cheese dip, celery sticks" },
    { name: "Shrimp Cocktail", price: 18, description: "Classic cocktail sauce, lemon" },
    { name: "Burrata Salad", price: 15, description: "Heirloom tomatoes, balsamic glaze, basil" },
    { name: "Wagyu Sliders", price: 20, description: "Three mini burgers, caramelized onions" },
  ],
  "Main Course": [
    { name: "Pan Seared Salmon", price: 32, description: "Asparagus, lemon butter sauce" },
    { name: "Lobster Mac & Cheese", price: 28, description: "Three cheese blend, fresh lobster" },
    { name: "Roasted Half Chicken", price: 26, description: "Herb butter, mashed potatoes" },
    { name: "Vegetarian Pasta", price: 22, description: "Seasonal veggies, pesto sauce" },
    { name: "Duck Confit", price: 34, description: "Slow-cooked duck leg, cherry reduction" },
    { name: "Wild Mushroom Risotto", price: 24, description: "Arborio rice, forest mushrooms, parmesan" },
  ],
  Steaks: [
    { name: "Filet Mignon 8oz", price: 48, description: "Center cut, incredibly tender" },
    { name: "New York Strip 12oz", price: 42, description: "Bold flavor, firm texture" },
    { name: "Porterhouse 24oz", price: 65, description: "The best of both worlds" },
    { name: "Tomahawk for Two", price: 120, description: "Long bone-in ribeye, 40oz" },
    { name: "Ribeye 16oz", price: 52, description: "Highly marbled, rich flavor" },
    { name: "Wagyu A5 Striploin", price: 150, description: "4oz of the world's finest beef" },
  ],
  Desserts: [
    { name: "NY Cheesecake", price: 12, description: "Berry compote, graham cracker crust" },
    { name: "Chocolate Lava Cake", price: 14, description: "Vanilla bean gelato, sea salt" },
    { name: "Apple Pie", price: 10, description: "Warm cinnamon, vanilla ice cream" },
    { name: "Tiramisu", price: 12, description: "Espresso soaked ladyfingers" },
    { name: "Crème Brûlée", price: 11, description: "Vanilla bean custard, burnt sugar" },
    { name: "Sorbet Trio", price: 9, description: "Seasonal fruit sorbets" },
  ],
  Drinks: [
    { name: "Old Fashioned", price: 16, description: "Bourbon, bitters, orange peel" },
    { name: "Manhattan", price: 18, description: "Rye whiskey, sweet vermouth" },
    { name: "Signature Martini", price: 16, description: "Gin or Vodka, dry vermouth" },
    { name: "Craft Beer Selection", price: 8, description: "Local NY breweries" },
    { name: "Espresso Martini", price: 17, description: "Vodka, espresso, coffee liqueur" },
    { name: "Vintage Wine Glass", price: 22, description: "Sommelier's daily selection" },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Main Course");
  const [cart, setCart] = useState<{ name: string; price: number; quantity: number }[]>([]);
  const [isCheckoutComplete, setIsCheckoutComplete] = useState(false);

  const addToCart = (item: { name: string; price: number }) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setCart(prev => prev.filter(i => i.name !== name));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckoutComplete(true);
    setCart([]);
  };

  return (
    <section id="menu" className="section-padding bg-rich-black">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-16">
          <div className="text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold font-medium tracking-widest uppercase"
            >
              Discover Our Flavors
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mt-4"
            >
              Our Full <span className="gold-text-gradient">Menu</span>
            </motion.h2>
          </div>

          <Sheet>
            <SheetTrigger 
              render={(props) => (
                <Button 
                  {...props}
                  className="bg-gold hover:bg-gold-dark text-rich-black font-bold rounded-full px-6 relative"
                >
                  <ShoppingCart className="mr-2 w-5 h-5" />
                  CART ({cart.length})
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-white text-rich-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-gold">
                      {cart.reduce((s, i) => s + i.quantity, 0)}
                    </span>
                  )}
                </Button>
              )}
            />
            <SheetContent className="bg-charcoal border-white/10 text-white sm:max-w-md">
              <SheetHeader>
                <SheetTitle className="text-gold text-2xl flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6" />
                  Your Order
                </SheetTitle>
              </SheetHeader>

              {isCheckoutComplete ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <CheckCircle2 className="w-20 h-20 text-gold mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Payment Successful!</h3>
                  <p className="text-white/60 mb-8">
                    Your order has been received and is being prepared. We'll notify you when it's ready!
                  </p>
                  <Button 
                    onClick={() => setIsCheckoutComplete(false)}
                    className="bg-gold hover:bg-gold-dark text-rich-black font-bold w-full"
                  >
                    ORDER MORE
                  </Button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <p className="text-white/40 italic mb-4">Your cart is empty</p>
                  <SheetClose render={(props) => <Button {...props} variant="outline" className="border-gold text-gold">BROWSE MENU</Button>} />
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto py-6 space-y-6">
                    {cart.map((item) => (
                      <div key={item.name} className="flex justify-between items-center border-b border-white/5 pb-4">
                        <div>
                          <h4 className="font-bold">{item.name}</h4>
                          <p className="text-white/40 text-xs">Qty: {item.quantity} x ${item.price}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-gold">${item.price * item.quantity}</span>
                          <button onClick={() => removeFromCart(item.name)} className="text-white/30 hover:text-destructive">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-6 space-y-6">
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span>Total</span>
                      <span className="text-gold">${total}</span>
                    </div>

                    <form onSubmit={handleCheckout} className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40">Card Information</label>
                        <div className="relative">
                          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                          <input 
                            required
                            placeholder="Card Number"
                            className="w-full bg-rich-black border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold/50"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <input required placeholder="MM/YY" className="bg-rich-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                          <input required placeholder="CVC" className="bg-rich-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                        </div>
                      </div>
                      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-rich-black font-bold py-6 text-lg">
                        PAY ${total}
                      </Button>
                    </form>
                  </div>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2 rounded-full border transition-all duration-300 text-sm font-bold tracking-wider uppercase",
                activeCategory === category
                  ? "bg-gold border-gold text-rich-black"
                  : "bg-transparent border-white/20 text-white/60 hover:border-gold/50 hover:text-gold"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8"
          >
            {menuItems[activeCategory as keyof typeof menuItems].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex justify-between items-start border-b border-white/5 pb-4 group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold group-hover:text-gold transition-colors">
                      {item.name}
                    </h3>
                    <button 
                      onClick={() => addToCart(item)}
                      className="opacity-0 group-hover:opacity-100 bg-gold/10 text-gold text-[10px] px-2 py-0.5 rounded border border-gold/20 hover:bg-gold hover:text-rich-black transition-all"
                    >
                      ADD TO CART
                    </button>
                  </div>
                  <p className="text-white/50 text-sm mt-1">
                    {item.description}
                  </p>
                </div>
                <span className="text-gold font-bold ml-4">
                  ${item.price}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Chef's Tasting Menu Section */}
        <div className="mt-32 bg-charcoal rounded-[40px] p-12 md:p-20 border border-gold/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="text-gold font-medium tracking-widest uppercase">The Ultimate Experience</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 mb-8">Chef's <span className="gold-text-gradient">Tasting</span> Menu</h2>
            <p className="text-white/60 text-lg mb-12">
              A curated 7-course journey through our most innovative dishes, featuring seasonal rarities and exclusive imports.
            </p>
            <div className="space-y-6 mb-12 text-left max-w-md mx-auto">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/80">7-Course Tasting</span>
                <span className="text-gold font-bold">$185 per person</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/80">Wine Pairing (Standard)</span>
                <span className="text-gold font-bold">+$95 per person</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/80">Wine Pairing (Premium)</span>
                <span className="text-gold font-bold">+$150 per person</span>
              </div>
            </div>
            <Button className="bg-gold hover:bg-gold-dark text-rich-black font-bold px-12 py-8 text-xl rounded-2xl">
              BOOK THE EXPERIENCE
            </Button>
          </div>
        </div>

        {/* Wine Pairing Section */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
            <img 
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000" 
              alt="Wine cellar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="text-gold font-medium tracking-widest uppercase">The Cellar</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Exquisite <span className="gold-text-gradient">Wine</span> Selection</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Our cellar houses over 5,000 bottles from the world's most prestigious vineyards. From rare Bordeaux vintages to emerging New World gems, our sommelier will find the perfect match for your meal.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-6 bg-charcoal border border-white/5 rounded-2xl">
                <h4 className="text-gold font-bold mb-2">Old World Classics</h4>
                <p className="text-white/40 text-sm">France, Italy, and Spain's finest estates.</p>
              </div>
              <div className="p-6 bg-charcoal border border-white/5 rounded-2xl">
                <h4 className="text-gold font-bold mb-2">New World Gems</h4>
                <p className="text-white/40 text-sm">Exceptional finds from Napa, Oregon, and beyond.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-white/40 text-sm italic">
            * Please inform your server of any allergies or dietary restrictions.
          </p>
        </div>
      </div>
    </section>
  );
}
