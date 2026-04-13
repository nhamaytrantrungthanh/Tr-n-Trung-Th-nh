import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { UtensilsCrossed, ArrowLeft, Star, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dishes = [
  {
    id: "signature-bbq-ribs",
    name: "Signature BBQ Ribs",
    description: "Slow-smoked for 12 hours with our secret hickory rub and honey bourbon glaze. Served with a side of cornbread and applewood smoked beans.",
    price: "$28",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200",
    category: "Featured",
    prepTime: "25 mins",
    calories: "850 kcal",
    rating: 4.9,
    ingredients: ["Pork Ribs", "Hickory Smoke", "Bourbon Glaze", "Honey", "Secret Spice Rub"]
  },
  {
    id: "dry-aged-ribeye",
    name: "Dry-Aged Ribeye",
    description: "30-day aged prime beef, flame-grilled to perfection with roasted garlic butter. Our steaks are sourced from local farms and aged in-house.",
    price: "$45",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=1200",
    category: "Premium",
    prepTime: "30 mins",
    calories: "920 kcal",
    rating: 5.0,
    ingredients: ["Prime Beef", "Garlic Butter", "Sea Salt", "Black Pepper", "Fresh Thyme"]
  },
  {
    id: "the-empire-burger",
    name: "The Empire Burger",
    description: "Double wagyu patties, truffle aioli, caramelized onions, and aged cheddar on a toasted brioche bun. The ultimate New York burger experience.",
    price: "$22",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200",
    category: "Classic",
    prepTime: "15 mins",
    calories: "1100 kcal",
    rating: 4.8,
    ingredients: ["Wagyu Beef", "Truffle Aioli", "Caramelized Onions", "Aged Cheddar", "Brioche Bun"]
  },
  {
    id: "southern-fried-chicken",
    name: "Southern Fried Chicken",
    description: "Buttermilk brined for 24 hours, crispy golden crust, served with hot honey and slaw. A comforting classic with a gourmet twist.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1200",
    category: "Soul Food",
    prepTime: "20 mins",
    calories: "780 kcal",
    rating: 4.7,
    ingredients: ["Chicken", "Buttermilk", "Hot Honey", "Cabbage Slaw", "Secret Flour Blend"]
  }
];

export default function DishDetail() {
  const { id } = useParams();
  const dish = dishes.find(d => d.id === id);

  if (!dish) {
    return (
      <div className="min-h-screen bg-rich-black flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold mb-4">Dish Not Found</h1>
        <Link to="/">
          <Button className="bg-gold text-rich-black font-bold">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rich-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container-custom">
          <Link to="/" className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Menu
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/5"
            >
              <img 
                src={dish.image} 
                alt={dish.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-gold text-rich-black px-4 py-2 rounded-full font-bold shadow-lg">
                {dish.price}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <span className="text-gold font-medium tracking-widest uppercase text-sm">{dish.category}</span>
                <h1 className="text-4xl md:text-6xl font-bold mt-2 mb-4">{dish.name}</h1>
                <div className="flex items-center gap-6 text-white/60 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-white font-bold">{dish.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{dish.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{dish.calories}</span>
                  </div>
                </div>
              </div>

              <p className="text-white/70 text-lg leading-relaxed">
                {dish.description}
              </p>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <UtensilsCrossed className="w-5 h-5 text-gold" />
                  Key Ingredients
                </h3>
                <div className="flex flex-wrap gap-3">
                  {dish.ingredients.map(ingredient => (
                    <span key={ingredient} className="bg-charcoal border border-white/10 px-4 py-2 rounded-xl text-sm hover:border-gold/30 transition-colors">
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <Button className="flex-1 bg-gold hover:bg-gold-dark text-rich-black font-bold py-8 text-xl rounded-2xl shadow-xl shadow-gold/10">
                  ORDER NOW
                </Button>
                <Button variant="outline" className="flex-1 border-white/10 hover:border-gold/50 py-8 text-xl rounded-2xl">
                  ADD TO FAVORITES
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
