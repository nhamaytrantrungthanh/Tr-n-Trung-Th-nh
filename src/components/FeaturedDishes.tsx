import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const dishes = [
  {
    id: "signature-bbq-ribs",
    name: "Signature BBQ Ribs",
    description: "Slow-smoked for 12 hours with our secret hickory rub and honey bourbon glaze.",
    price: "$28",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    category: "Featured"
  },
  {
    id: "dry-aged-ribeye",
    name: "Dry-Aged Ribeye",
    description: "30-day aged prime beef, flame-grilled to perfection with roasted garlic butter.",
    price: "$45",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=800",
    category: "Premium"
  },
  {
    id: "the-empire-burger",
    name: "The Empire Burger",
    description: "Double wagyu patties, truffle aioli, caramelized onions, and aged cheddar.",
    price: "$22",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    category: "Classic"
  },
  {
    id: "southern-fried-chicken",
    name: "Southern Fried Chicken",
    description: "Buttermilk brined, crispy golden crust, served with hot honey and slaw.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
    category: "Soul Food"
  },
  {
    id: "pan-seared-scallops",
    name: "Pan-Seared Scallops",
    description: "Jumbo Hokkaido scallops, cauliflower purée, crispy pancetta, and lemon oil.",
    price: "$36",
    image: "https://images.unsplash.com/photo-1532639193859-b5d98304da25?auto=format&fit=crop&q=80&w=800",
    category: "Seafood"
  },
  {
    id: "truffle-mushroom-risotto",
    name: "Truffle Risotto",
    description: "Creamy Arborio rice, wild forest mushrooms, fresh black truffle shavings.",
    price: "$32",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800",
    category: "Vegetarian"
  },
  {
    id: "lamb-chops",
    name: "Herb-Crusted Lamb",
    description: "New Zealand lamb chops, mint pea purée, roasted root vegetables.",
    price: "$42",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    category: "Premium"
  },
  {
    id: "lobster-tail",
    name: "Grilled Lobster Tail",
    description: "Butter-poached Atlantic lobster, garlic herb butter, grilled lemon.",
    price: "$55",
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&q=80&w=800",
    category: "Luxury"
  }
];

export default function FeaturedDishes() {
  return (
    <section id="featured" className="section-padding bg-charcoal">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase"
          >
            Chef's Selection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Featured <span className="gold-text-gradient">Dishes</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={`/dish/${dish.id}`}>
                <Card className="bg-rich-black border-white/5 overflow-hidden group hover:border-gold/30 transition-all duration-500 cursor-pointer h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-gold text-rich-black px-3 py-1 text-xs font-bold rounded-full">
                      {dish.price}
                    </div>
                    <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-rich-black/80 text-gold text-xs font-bold px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        VIEW DETAILS
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <span className="text-gold/60 text-[10px] uppercase tracking-widest mb-2 block">
                      {dish.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-gold transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
