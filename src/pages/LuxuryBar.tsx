import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { GlassWater, Star, Award, ShieldCheck, ArrowRight, Info, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const luxuryDrinks = [
  {
    id: "hennessy-ellipse",
    name: "Hennessy Ellipse",
    description: "A rare blend of seven generations of master blenders' expertise. A cognac of exceptional harmony and depth.",
    price: "$520 / 1oz",
    image: "https://images.unsplash.com/photo-1569158062127-99a23514a717?auto=format&fit=crop&q=80&w=800",
    category: "Cognac"
  },
  {
    id: "macallan-30",
    name: "Macallan 30 Year Old",
    description: "Exquisitely aged in sherry-seasoned oak casks from Jerez, Spain. A legendary single malt with rich dried fruit notes.",
    price: "$420 / 2oz",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    category: "Whisky"
  },
  {
    id: "krug-clos-ambonnay",
    name: "Krug Clos d'Ambonnay",
    description: "An extremely rare champagne from a single tiny plot of Pinot Noir. Pure, intense, and unforgettable.",
    price: "$2,500 / Bottle",
    image: "https://images.unsplash.com/photo-1596633605700-1efc9b49e277?auto=format&fit=crop&q=80&w=800",
    category: "Champagne"
  },
  {
    id: "michters-celebration",
    name: "Michter's Celebration",
    description: "A rare blend of the finest aged Kentucky straight bourbon and rye whiskeys. A true masterpiece of American distilling.",
    price: "$650 / 2oz",
    image: "https://images.unsplash.com/photo-1516535794938-6063878f08cc?auto=format&fit=crop&q=80&w=800",
    category: "Whiskey"
  },
  {
    id: "yamazaki-25",
    name: "Yamazaki 25 Year Old",
    description: "Deeply complex with notes of dried fruit and sandalwood. Aged in rare sherry casks for a quarter century.",
    price: "$380 / 2oz",
    image: "https://images.unsplash.com/photo-1527281405159-35d5b9a1650c?auto=format&fit=crop&q=80&w=800",
    category: "Japanese Whisky"
  },
  {
    id: "screaming-eagle-2018",
    name: "Screaming Eagle 2018",
    description: "The ultimate cult wine from Napa Valley. Exceptional purity of fruit and incredible aging potential.",
    price: "$3,500 / Bottle",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800",
    category: "Wine"
  },
  {
    id: "tequila-ley-925",
    name: "Tequila Ley .925",
    description: "Ultra-premium tequila presented in a stunning decanter. Aged for years to achieve perfect smoothness.",
    price: "$850 / 2oz",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800",
    category: "Tequila"
  },
  {
    id: "beluga-epicure",
    name: "Beluga Epicure",
    description: "A collaboration with Lalique. This vodka is the epitome of purity, presented in a handcrafted crystal decanter.",
    price: "$220 / 2oz",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800",
    category: "Vodka"
  }
];

export default function LuxuryBar() {
  const navigate = useNavigate();
  const heroVideos = ["ILoCdIijMtY", "nh17RGkVtxE", "z0BCiFSTQyE"];
  const [activeVideo, setActiveVideo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVideo((prev) => (prev + 1) % heroVideos.length);
    }, 20000); // Cycle every 20 seconds for a seamless feel
    return () => clearInterval(interval);
  }, [heroVideos.length]);

  return (
    <div className="min-h-screen bg-rich-black text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroVideos.map((videoId, index) => (
            <motion.div 
              key={videoId}
              initial={{ opacity: 0 }}
              animate={{ opacity: activeVideo === index ? 1 : 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&start=10`}
                className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-105"
                allow="autoplay; encrypted-media"
                title={`Luxury Bar Hero Video ${index + 1}`}
              />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-rich-black/60 via-transparent to-rich-black z-10" />
          
          {/* Video Switcher Indicators */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-4">
            {heroVideos.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveVideo(index)}
                className={`group relative py-4 px-2`}
                aria-label={`Switch to video ${index + 1}`}
              >
                <div className="h-1 bg-white/10 w-12 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gold"
                    initial={{ width: "0%" }}
                    animate={{ width: activeVideo === index ? "100%" : "0%" }}
                    transition={{ 
                      duration: activeVideo === index ? 20 : 0.5, 
                      ease: "linear" 
                    }}
                  />
                </div>
                <span className={`absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold transition-opacity duration-500 ${
                  activeVideo === index ? "opacity-100 text-gold" : "opacity-0"
                }`}>
                  0{index + 1}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="container-custom relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-medium tracking-[0.3em] uppercase mb-6 block"
          >
            The Reserve
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif font-bold mb-8"
          >
            Luxury <span className="gold-text-gradient italic">Bar</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed"
          >
            An exclusive collection of the world's finest spirits, curated for the most discerning palates. Experience true class in every sip.
          </motion.p>
        </div>
      </section>

      {/* Collection Section */}
      <section className="section-padding bg-charcoal">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold mb-4">The <span className="text-gold">Elite</span> Collection</h2>
              <p className="text-white/50">Rare vintages and limited editions sourced from the most prestigious distilleries and vineyards globally.</p>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Awarded</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Certified</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {luxuryDrinks.map((drink, i) => (
              <motion.div
                key={drink.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-rich-black rounded-3xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                <Link to={`/drink/${drink.id}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
                    <div className="relative h-64 sm:h-auto overflow-hidden bg-charcoal/50 flex items-center justify-center p-6">
                      <img 
                        src={drink.image} 
                        alt={drink.name} 
                        className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <span className="text-gold text-[10px] uppercase tracking-[0.2em] mb-2 font-bold">{drink.category}</span>
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{drink.name}</h3>
                      <p className="text-white/50 text-sm mb-6 leading-relaxed">{drink.description}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xl font-serif font-bold text-gold">{drink.price}</span>
                        <Button 
                          variant="ghost" 
                          className="text-white/40 hover:text-gold p-0 group/btn"
                        >
                          Details <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Art of Mixology Section */}
      <section className="section-padding bg-rich-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium tracking-widest uppercase">The Craft</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">The Art of <span className="gold-text-gradient">Mixology</span></h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Our master mixologists are artists behind the bar. Every cocktail is a balanced masterpiece, using house-made bitters, artisanal syrups, and the freshest botanicals.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Hand-carved crystal clear ice</span>
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Rare vintage glassware</span>
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-gold rounded-full" />
                  <span>Bespoke cocktail creations</span>
                </li>
              </ul>
              <Button 
                className="bg-transparent border border-gold text-gold hover:bg-gold hover:text-rich-black font-bold px-8 py-6 rounded-full"
                onClick={() => navigate('/menu')}
              >
                VIEW COCKTAIL MENU
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden aspect-square lg:aspect-video"
            >
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
                alt="Mixology" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cigar Lounge Section */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1527281405159-35d5b9a1650c?auto=format&fit=crop&q=80&w=1920" 
            alt="Smoke texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container-custom relative z-10 text-center">
          <span className="text-gold font-medium tracking-widest uppercase">The Lounge</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 mb-8">The <span className="gold-text-gradient">Cigar</span> Experience</h2>
          <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            Step into our climate-controlled humidor featuring the world's most prestigious cigars. Pair your choice with a glass of our finest cognac in our leather-clad lounge.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="p-8 bg-rich-black/50 backdrop-blur-md border border-white/5 rounded-2xl">
              <h3 className="text-gold font-bold mb-2">Cohiba Behike</h3>
              <p className="text-white/40 text-sm">The most exclusive Cuban cigar line.</p>
            </div>
            <div className="p-8 bg-rich-black/50 backdrop-blur-md border border-white/5 rounded-2xl">
              <h3 className="text-gold font-bold mb-2">Davidoff Oro Blanco</h3>
              <p className="text-white/40 text-sm">A rare vintage masterpiece.</p>
            </div>
            <div className="p-8 bg-rich-black/50 backdrop-blur-md border border-white/5 rounded-2xl">
              <h3 className="text-gold font-bold mb-2">Arturo Fuente OpusX</h3>
              <p className="text-white/40 text-sm">The pinnacle of Dominican craftsmanship.</p>
            </div>
          </div>
          <Button 
            className="bg-gold hover:bg-gold-dark text-rich-black font-bold px-12 py-6 rounded-full"
            onClick={() => alert('Our Cigar Lounge is currently available for private bookings. Please contact us for details.')}
          >
            BOOK THE EXPERIENCE
          </Button>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding bg-rich-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="bg-charcoal/50 backdrop-blur-xl border border-white/5 rounded-[40px] p-12 md:p-20 text-center">
            <GlassWater className="w-16 h-16 text-gold mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Private <span className="gold-text-gradient">Tasting</span></h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
              Book a private session with our master sommelier to explore our rarest collections. Available for groups of up to 6 people in our exclusive vault.
            </p>
            <Button 
              className="bg-gold hover:bg-gold-dark text-rich-black font-bold px-12 py-8 text-xl rounded-2xl shadow-2xl shadow-gold/20"
              onClick={() => alert('Private tasting sessions can be reserved by calling +1 (212) 555-0123.')}
            >
              RESERVE A SESSION
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
