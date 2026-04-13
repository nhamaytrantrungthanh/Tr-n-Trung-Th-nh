import { motion } from "motion/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-rich-black text-white">
      <Navbar />
      <main className="pt-20">
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
