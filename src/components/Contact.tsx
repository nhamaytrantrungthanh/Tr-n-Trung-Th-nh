import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-charcoal">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-widest uppercase">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">
              Contact <span className="gold-text-gradient">Us</span>
            </h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-white/60">28 Liberty St, 60th floor, New York, NY 10005, USA</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                  <p className="text-white/60">+1 (212) 555-0123</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-white/60">hello@newyorktaste.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-rich-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-rich-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-rich-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden h-[450px] lg:h-full min-h-[450px] border border-white/10"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.416871064454!2d-74.01370772421929!3d40.70883867139416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25bc797d635a1%3A0x60b055910436a0a4!2sManhatta!5e0!3m2!1svi!2s!4v1775977024192!5m2!1svi!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="contrast-110 brightness-90 opacity-90 hover:opacity-100 transition-opacity duration-500"
            ></iframe>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <span className="text-gold font-medium tracking-widest uppercase">Common Questions</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Frequently Asked <span className="gold-text-gradient">Questions</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { q: "Do you have a dress code?", a: "We recommend smart casual attire. We kindly ask guests to refrain from wearing beachwear or gym attire." },
              { q: "Is there valet parking?", a: "Yes, we offer complimentary valet parking for all our dinner guests." },
              { q: "Do you accommodate allergies?", a: "Absolutely. Please inform your server of any dietary restrictions, and our chef will be happy to accommodate you." },
              { q: "Can I book for large groups?", a: "For groups larger than 8, please contact our events team directly via the form above or by phone." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-rich-black border border-white/5 rounded-2xl">
                <h4 className="text-gold font-bold mb-4">{item.q}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-32 bg-gold rounded-[40px] p-12 md:p-20 text-rich-black relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Join The <span className="italic">Elite</span> Circle</h2>
              <p className="text-rich-black/70 text-lg">Subscribe to receive exclusive invitations to tasting events and seasonal menu previews.</p>
            </div>
            <form 
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                if (email) {
                  alert(`Thank you for subscribing with ${email}!`);
                  form.reset();
                }
              }}
            >
              <input 
                name="email"
                type="email" 
                required
                placeholder="Your email address" 
                className="flex-1 bg-white/20 border border-rich-black/10 rounded-2xl px-6 py-4 placeholder:text-rich-black/40 focus:outline-none focus:bg-white/30 transition-all"
              />
              <Button type="submit" className="bg-rich-black text-white hover:bg-rich-black/90 px-8 py-4 rounded-2xl font-bold">
                SUBSCRIBE
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
