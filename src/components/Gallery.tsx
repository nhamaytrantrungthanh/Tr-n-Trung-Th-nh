import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800",
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-rich-black">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-medium tracking-widest uppercase"
          >
            Visual Experience
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Our <span className="gold-text-gradient">Gallery</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-rich-black/80 flex items-center justify-center text-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Behind the Scenes Section */}
        <div className="mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium tracking-widest uppercase">The Process</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Behind the <span className="gold-text-gradient">Scenes</span></h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Witness the precision and passion that goes into every plate. Our kitchen is a stage where culinary excellence is performed daily by our dedicated team.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600" alt="Kitchen 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=600" alt="Kitchen 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[40px] overflow-hidden aspect-[4/5] border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
                alt="Atmosphere" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10">
                <h3 className="text-3xl font-serif font-bold text-white mb-2">The Atmosphere</h3>
                <p className="text-white/60">Sophisticated comfort in every corner.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Event Hosting Section */}
        <div className="mt-32 text-center bg-charcoal rounded-[40px] p-12 md:p-20 border border-white/5">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Host Your <span className="gold-text-gradient">Events</span> With Us</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
            From intimate private dinners to grand corporate celebrations, our space is the perfect backdrop for your most important moments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600" alt="Private Dining" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-gold font-bold">Private Dining</h4>
            </div>
            <div className="space-y-4">
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600" alt="Corporate Events" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-gold font-bold">Corporate Events</h4>
            </div>
            <div className="space-y-4">
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600" alt="Weddings" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-gold font-bold">Weddings</h4>
            </div>
          </div>
          <Button 
            className="bg-gold hover:bg-gold-dark text-rich-black font-bold px-12 py-6 rounded-full"
            onClick={() => alert('For event inquiries, please call our events team at +1 (212) 555-0123 or email events@newyorktaste.com')}
          >
            ENQUIRE NOW
          </Button>
        </div>
      </div>
    </section>
  );
}
