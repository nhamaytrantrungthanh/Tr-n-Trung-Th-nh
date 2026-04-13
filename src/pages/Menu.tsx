import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-rich-black text-white">
      <Navbar />
      <main className="pt-20">
        <Menu />
      </main>
      <Footer />
    </div>
  );
}
