import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const navigate = useNavigate();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // Small delay to prioritize initial page render
    const timer = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-rich-black">
        <div className="absolute inset-0 w-full h-full scale-110">
          {/* Static Placeholder Image */}
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-40' : 'opacity-60'}`}
            referrerPolicy="no-referrer"
          />
          
          {isVideoLoaded && (
            <iframe
              src="https://www.youtube.com/embed/rV3bs1C-4Po?autoplay=1&mute=1&loop=1&playlist=rV3bs1C-4Po,xY2yo4uO2F8,DRwuHuA6CRk&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1"
              title="Hero Video Background"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] pointer-events-none opacity-40"
              allow="autoplay; encrypted-media"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-rich-black/70 via-rich-black/50 to-rich-black" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">
            Experience the Finest
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            Authentic <span className="gold-text-gradient italic">American</span> Flavors in the Heart of New York
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            From sizzling steaks to our legendary BBQ ribs, we bring the soul of American cuisine to your table with a modern twist.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-gold hover:bg-gold-dark text-rich-black font-bold px-8 py-7 text-lg rounded-full group"
              onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              RESERVE A TABLE
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-gold text-gold hover:bg-gold hover:text-rich-black font-bold px-8 py-7 text-lg rounded-full"
              onClick={() => navigate('/menu')}
            >
              VIEW MENU
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements for visual interest */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-px h-20 bg-gradient-to-b from-gold to-transparent mx-auto" />
        <span className="text-[10px] uppercase tracking-[0.2em] mt-2 block">Scroll</span>
      </motion.div>
    </section>
  );
}
