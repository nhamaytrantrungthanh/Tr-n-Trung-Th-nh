import { UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-rich-black border-t border-white/5 pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <UtensilsCrossed className="text-gold w-8 h-8" />
              <span className="text-2xl font-serif font-bold tracking-tighter gold-text-gradient">
                NEW YORK TASTE
              </span>
            </div>
            <p className="text-white/50 leading-relaxed mb-8">
              Experience the soul of American cuisine in a sophisticated atmosphere. We bring the best of New York's culinary heritage to your plate.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-gold transition-colors">Our Menu</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#reservation" className="hover:text-gold transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gold">Opening Hours</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>11:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 - 00:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>10:00 - 22:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-gold">Newsletter</h4>
            <p className="text-white/60 mb-4 text-sm">Subscribe to get special offers and event updates.</p>
            <form 
              className="flex gap-2" 
              onSubmit={(e) => { 
                e.preventDefault(); 
                const form = e.currentTarget;
                const email = (form.elements[0] as HTMLInputElement).value;
                if (email) {
                  alert('Thank you for joining our newsletter!'); 
                  form.reset();
                }
              }}
            >
              <input 
                type="email" 
                placeholder="Your Email" 
                required
                className="bg-charcoal border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-gold/50"
              />
              <Button 
                type="submit"
                className="bg-gold text-rich-black font-bold px-4 py-2 rounded-lg text-sm hover:bg-gold-dark transition-colors"
              >
                JOIN
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 New York Taste Restaurant. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
