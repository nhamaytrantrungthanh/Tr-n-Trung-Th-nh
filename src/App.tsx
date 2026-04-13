/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import DishDetail from "@/pages/DishDetail";
import DrinkDetail from "@/pages/DrinkDetail";
import LuxuryBar from "@/pages/LuxuryBar";
import AboutPage from "@/pages/About";
import MenuPage from "@/pages/Menu";
import GalleryPage from "@/pages/Gallery";
import ContactPage from "@/pages/Contact";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/dish/:id" element={<DishDetail />} />
        <Route path="/drink/:id" element={<DrinkDetail />} />
        <Route path="/luxury-bar" element={<LuxuryBar />} />
      </Routes>
    </Router>
  );
}

