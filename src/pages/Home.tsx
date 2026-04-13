import { motion } from "motion/react";
import { UtensilsCrossed } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDishes from "@/components/FeaturedDishes";
import Testimonials from "@/components/Testimonials";
import ReservationForm from "@/components/ReservationForm";
import Footer from "@/components/Footer";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-rich-black selection:bg-gold selection:text-rich-black">
      <Navbar />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <Button 
          className="bg-gold hover:bg-gold-dark text-rich-black font-bold rounded-full shadow-2xl px-6 py-6 h-auto group"
          onClick={() => navigate('/menu')}
        >
          <UtensilsCrossed className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
          ORDER ONLINE
        </Button>
      </motion.div>
      <main>
        <Hero />
        <FeaturedDishes />
        <Testimonials />
        <ReservationForm />
      </main>
      <Footer />
    </div>
  );
}
