import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <section id="about" className="section-padding bg-charcoal relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-bold text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        SINCE 1998
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border-8 border-rich-black shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury New York City"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating accent image */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 w-64 h-64 rounded-2xl overflow-hidden border-8 border-rich-black shadow-2xl hidden md:block"
            >
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600"
                alt="Restaurant atmosphere"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-widest uppercase">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
              Crafting <span className="gold-text-gradient">Memorable</span> Culinary Journeys
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                Founded in the heart of Manhattan, New York Taste began with a simple vision: to celebrate the rich diversity of American flavors while pushing the boundaries of traditional cuisine.
              </p>
              <p>
                Our executive chef, Michael Rossi, brings over 20 years of experience from Michelin-starred kitchens to create a menu that is both nostalgic and innovative. We source only the finest ingredients from local farmers and premium suppliers across the country.
              </p>
              <p>
                Whether you're here for a romantic dinner, a business lunch, or a celebration with friends, we promise an atmosphere of sophisticated comfort and service that makes every guest feel like family.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-8">
              <div>
                <span className="text-3xl font-serif font-bold text-gold block">25+</span>
                <span className="text-xs uppercase tracking-widest text-white/40">Years of Excellence</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="text-3xl font-serif font-bold text-gold block">150k+</span>
                <span className="text-xs uppercase tracking-widest text-white/40">Happy Guests</span>
              </div>
            </div>
            <Button 
              className="mt-12 bg-transparent border border-gold text-gold hover:bg-gold hover:text-rich-black font-bold px-8 py-6 rounded-full"
              onClick={() => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })}
            >
              LEARN MORE ABOUT US
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Our Philosophy Section */}
      <div className="container-custom mt-32">
        <div className="bg-rich-black rounded-[40px] p-12 md:p-20 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold font-medium tracking-widest uppercase">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">From <span className="gold-text-gradient">Farm</span> to Table</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                We believe that great food starts with great ingredients. That's why we work directly with local farmers, fishermen, and artisans who share our commitment to quality and sustainability.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="text-gold font-bold">100% Organic</h4>
                  <p className="text-white/40 text-sm">Sourced from certified local organic farms.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-gold font-bold">Sustainable</h4>
                  <p className="text-white/40 text-sm">Committed to zero-waste kitchen practices.</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1464960726342-68b146586ad2?auto=format&fit=crop&q=80&w=1000" 
                alt="Strawberry picking - Farm to Table" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* History Timeline Section */}
      <div className="container-custom mt-32">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-widest uppercase">Our Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">A Legacy of <span className="gold-text-gradient">Taste</span></h2>
        </div>
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-12">
            {[
              { year: "1998", title: "The Beginning", desc: "Opened our first small bistro in the Upper East Side with just 10 tables." },
              { year: "2005", title: "First Michelin Star", desc: "Recognized for our innovative approach to American-Mediterranean fusion." },
              { year: "2012", title: "Expansion", desc: "Moved to our current flagship location with an expanded cellar and private vault." },
              { year: "2023", title: "Silver Jubilee", desc: "Celebrating 25 years of culinary excellence in the heart of Manhattan." }
            ].map((item, i) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 text-center md:text-left">
                  <div className={`p-8 bg-rich-black border border-white/5 rounded-2xl hover:border-gold/30 transition-all duration-500 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                    <span className="text-gold font-serif text-3xl font-bold mb-2 block">{item.year}</span>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="relative z-10 w-4 h-4 rounded-full bg-gold shadow-[0_0_15px_rgba(212,175,55,0.5)] hidden md:block" />
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Meet the Team Section */}
      <div className="container-custom mt-32">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-widest uppercase">The Artisans</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Meet Our <span className="gold-text-gradient">Culinary</span> Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Michael Rossi", role: "Executive Chef", image: "https://images.unsplash.com/photo-1577214282282-e477b7039a1f?auto=format&fit=crop&q=80&w=800" },
            { name: "Elena Martinez", role: "Pastry Chef", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" },
            { name: "David Chen", role: "Master Sommelier", image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&q=80&w=600" }
          ].map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent opacity-60" />
              </div>
              <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{member.name}</h3>
              <p className="text-gold/60 uppercase tracking-widest text-xs mt-2">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Awards Section */}
      <div className="container-custom mt-32 mb-20">
        <div className="border-t border-white/10 pt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex flex-col items-center gap-4">
              <img src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=200" alt="Award 1" className="w-20 h-20 object-contain rounded-full" referrerPolicy="no-referrer" />
              <span className="text-[10px] uppercase tracking-widest text-center">Michelin Star 2023</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <img src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=200" alt="Award 2" className="w-20 h-20 object-contain rounded-full" referrerPolicy="no-referrer" />
              <span className="text-[10px] uppercase tracking-widest text-center">James Beard Winner</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <img src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=200" alt="Award 3" className="w-20 h-20 object-contain rounded-full" referrerPolicy="no-referrer" />
              <span className="text-[10px] uppercase tracking-widest text-center">Wine Spectator Grand</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <img src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=200" alt="Award 4" className="w-20 h-20 object-contain rounded-full" referrerPolicy="no-referrer" />
              <span className="text-[10px] uppercase tracking-widest text-center">Forbes 5-Star 2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
