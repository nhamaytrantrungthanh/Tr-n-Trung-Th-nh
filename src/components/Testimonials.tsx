import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Food Critic",
    content: "The BBQ ribs are simply out of this world. The smoky flavor and the tenderness of the meat are unmatched in New York.",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Local Resident",
    content: "A hidden gem in the city. The atmosphere is sophisticated yet welcoming, and the service is impeccable every single time.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Travel Blogger",
    content: "If you're looking for authentic American flavors with a premium touch, New York Taste is the place to be. Highly recommended!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-charcoal relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase"
          >
            Guest Reviews
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            What They <span className="gold-text-gradient">Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-8 text-gold/20 w-12 h-12" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-white/80 italic mb-6 leading-relaxed">
                "{review.content}"
              </p>
              <div>
                <h4 className="font-bold text-lg">{review.name}</h4>
                <span className="text-gold/60 text-xs uppercase tracking-widest">{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
