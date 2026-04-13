import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { GlassWater, ArrowLeft, Star, Award, ShieldCheck, Info, CheckCircle2, MessageSquare, Calendar, Share2, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const luxuryDrinks = [
  {
    id: "hennessy-ellipse",
    name: "Hennessy Ellipse",
    description: "A rare blend of seven generations of master blenders' expertise. A cognac of exceptional harmony and depth. It represents the pinnacle of Hennessy's craftsmanship.",
    price: "$520 / 1oz",
    image: "https://images.unsplash.com/photo-1569158062127-99a23514a717?auto=format&fit=crop&q=80&w=1200",
    category: "Cognac",
    origin: "Cognac, France",
    aging: "Extra Old (XO)",
    rating: 4.9,
    notes: [
      { name: "Oak", description: "Deep woody undertones from decades of aging in French oak barrels." },
      { name: "Dried Fruit", description: "Concentrated flavors of apricot and fig." },
      { name: "Spices", description: "Subtle hints of cinnamon and clove." },
      { name: "Floral", description: "Delicate notes of jasmine and honeysuckle." },
      { name: "Vanilla", description: "A smooth, creamy finish with sweet vanilla bean." }
    ],
    history: "Hennessy Ellipse is a tribute to the legacy of the Fillioux family, who have been master blenders for Hennessy for seven generations. This blend contains eaux-de-vie from each of those eras.",
    serving: "Best enjoyed neat in a tulip glass at room temperature to allow the complex aromas to unfold.",
    sommelierNote: "The Ellipse is a masterclass in balance. It has a power that is perfectly restrained by its elegance. A truly once-in-a-lifetime tasting experience."
  },
  {
    id: "macallan-30",
    name: "Macallan 30 Year Old",
    description: "Exquisitely aged in sherry-seasoned oak casks from Jerez, Spain. A legendary single malt with rich dried fruit notes and a long, smooth finish.",
    price: "$420 / 2oz",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200",
    category: "Whisky",
    origin: "Speyside, Scotland",
    aging: "30 Years",
    rating: 5.0,
    notes: [
      { name: "Sherry", description: "Rich, sweet influence from the Oloroso sherry casks." },
      { name: "Dried Fruit", description: "Notes of raisins, dates, and prunes." },
      { name: "Orange", description: "Zesty citrus notes that brighten the palate." },
      { name: "Wood Smoke", description: "A very subtle, elegant wisp of peat smoke." },
      { name: "Nutmeg", description: "Warm baking spices that linger on the finish." }
    ],
    history: "The Macallan 30 Year Old Sherry Oak is one of the most sought-after whiskies in the world. It is part of the iconic Sherry Oak range which features a series of single malt whiskies matured in hand-picked sherry seasoned oak casks.",
    serving: "Add a few drops of room-temperature spring water to open up the complex sherry and spice aromas.",
    sommelierNote: "This is the gold standard for sherry-matured scotch. The depth of color and flavor achieved over 30 years is simply unparalleled."
  },
  {
    id: "krug-clos-ambonnay",
    name: "Krug Clos d'Ambonnay",
    description: "An extremely rare champagne from a single tiny plot of Pinot Noir. Pure, intense, and unforgettable with incredible complexity.",
    price: "$2,500 / Bottle",
    image: "https://images.unsplash.com/photo-1596633605700-1efc9b49e277?auto=format&fit=crop&q=80&w=1200",
    category: "Champagne",
    origin: "Ambonnay, France",
    aging: "Vintage 2000",
    rating: 4.9,
    notes: [
      { name: "Brioche", description: "Rich, yeasty notes from extended lees aging." },
      { name: "Honey", description: "A natural sweetness that develops with bottle age." },
      { name: "Red Berries", description: "Bright raspberry and wild strawberry notes from the Pinot Noir." },
      { name: "Mineral", description: "A chalky, precise finish characteristic of the Ambonnay terroir." },
      { name: "Toasted Nuts", description: "Subtle hazelnut and almond undertones." }
    ],
    history: "Clos d'Ambonnay is a tiny 0.68-hectare walled vineyard in the heart of the village of Ambonnay. Krug only produces this champagne in the very best years, making it one of the rarest wines in the world.",
    serving: "Serve chilled at 9-12°C in a wide-rimmed glass to appreciate the full aromatic spectrum.",
    sommelierNote: "The power of Pinot Noir meets the precision of Krug. It is a wine of incredible tension and longevity. A true collector's dream."
  },
  {
    id: "michters-celebration",
    name: "Michter's Celebration",
    description: "A rare blend of the finest aged Kentucky straight bourbon and rye whiskeys. A true masterpiece of American distilling with deep complexity.",
    price: "$650 / 2oz",
    image: "https://images.unsplash.com/photo-1516535794938-6063878f08cc?auto=format&fit=crop&q=80&w=1200",
    category: "Whiskey",
    origin: "Kentucky, USA",
    aging: "Multi-Vintage Blend",
    rating: 4.8,
    notes: [
      { name: "Caramel", description: "Deep, burnt sugar sweetness from the charred oak." },
      { name: "Vanilla", description: "Smooth, creamy notes that soften the high proof." },
      { name: "Toffee", description: "Rich, buttery candy flavors." },
      { name: "Spice", description: "Bold rye spice with black pepper and cinnamon." },
      { name: "Oak", description: "A strong, structured backbone of seasoned wood." }
    ],
    history: "Michter's Celebration Sour Mash Whiskey was first released in 2013, marking the first time a US company released a whiskey for over $3,000. It is a blend of exceptionally aged barrels personally selected by the Master Distiller.",
    serving: "Enjoy neat or with a single large ice sphere to slowly chill without over-dilution.",
    sommelierNote: "This blend represents the absolute peak of American whiskey. The integration of the bourbon and rye components is seamless."
  },
  {
    id: "yamazaki-25",
    name: "Yamazaki 25 Year Old",
    description: "Deeply complex with notes of dried fruit and sandalwood. Aged in rare sherry casks for a quarter century, resulting in a profound depth.",
    price: "$380 / 2oz",
    image: "https://images.unsplash.com/photo-1527281405159-35d5b9a1650c?auto=format&fit=crop&q=80&w=1200",
    category: "Japanese Whisky",
    origin: "Osaka, Japan",
    aging: "25 Years",
    rating: 5.0,
    notes: [
      { name: "Sandalwood", description: "The signature 'Mizunara' oak influence, exotic and aromatic." },
      { name: "Dried Plum", description: "Rich, dark fruit notes from the sherry casks." },
      { name: "Marmalade", description: "A bittersweet orange peel character." },
      { name: "Coffee", description: "Deep, roasted notes that add complexity." },
      { name: "Chocolate", description: "A dark, velvety cocoa finish." }
    ],
    history: "Yamazaki 25 was created to celebrate the 100th anniversary of Suntory. It is matured exclusively in sherry casks, which is rare for Japanese whisky, giving it a unique and intense profile.",
    serving: "Savor slowly in a Glencairn glass. The aromas will change significantly over 30 minutes.",
    sommelierNote: "The Mizunara oak gives this whisky a spiritual quality. It is meditative, complex, and deeply rewarding."
  },
  {
    id: "screaming-eagle-2018",
    name: "Screaming Eagle 2018",
    description: "The ultimate cult wine from Napa Valley. Exceptional purity of fruit and incredible aging potential. A true collector's item.",
    price: "$3,500 / Bottle",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200",
    category: "Wine",
    origin: "Napa Valley, USA",
    aging: "Vintage 2018",
    rating: 4.9,
    notes: [
      { name: "Blackberry", description: "Pure, concentrated dark berry fruit." },
      { name: "Cassis", description: "The classic Cabernet Sauvignon marker, intense and deep." },
      { name: "Graphite", description: "A mineral, pencil-lead character that adds sophistication." },
      { name: "Floral", description: "Subtle notes of violet and rose petal." },
      { name: "Velvety Tannins", description: "Incredibly fine-grained structure that coats the palate." }
    ],
    history: "Screaming Eagle is perhaps the most famous 'cult' winery in California. With production limited to just a few hundred cases, it is almost impossible to find outside of the most exclusive auctions and restaurants.",
    serving: "Decant for at least 2 hours before serving to allow the wine to breathe and reach its full potential.",
    sommelierNote: "The 2018 vintage is a masterpiece of precision. It has the power of Napa but the elegance of a first-growth Bordeaux."
  },
  {
    id: "tequila-ley-925",
    name: "Tequila Ley .925",
    description: "Ultra-premium tequila presented in a stunning decanter. Aged for years to achieve perfect smoothness and a rich, complex flavor profile.",
    price: "$850 / 2oz",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=1200",
    category: "Tequila",
    origin: "Jalisco, Mexico",
    aging: "Extra Añejo",
    rating: 4.7,
    notes: [
      { name: "Agave", description: "Sweet, roasted blue agave heart." },
      { name: "Oak", description: "Warm wood notes from extended barrel aging." },
      { name: "Caramel", description: "Rich, buttery sweetness." },
      { name: "Pepper", description: "A subtle, spicy kick on the finish." },
      { name: "Citrus", description: "Bright lime and grapefruit undertones." }
    ],
    history: "Tequila Ley .925 holds the world record for the most expensive bottle of tequila ever sold. While the liquid inside is exceptional, it is the commitment to luxury in every aspect that defines the brand.",
    serving: "Sip slowly from a Riedel Tequila glass to appreciate the complex aromas usually reserved for fine cognacs.",
    sommelierNote: "This tequila challenges everything you think you know about the spirit. It has the complexity of a fine XO cognac."
  },
  {
    id: "beluga-epicure",
    name: "Beluga Epicure",
    description: "A collaboration with Lalique. This vodka is the epitome of purity, presented in a handcrafted crystal decanter. Exceptionally smooth.",
    price: "$220 / 2oz",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=1200",
    category: "Vodka",
    origin: "Siberia, Russia",
    aging: "Triple Distilled",
    rating: 4.8,
    notes: [
      { name: "Clean", description: "Incredibly pure, with no harsh edges." },
      { name: "Crisp", description: "A refreshing, sharp entry on the palate." },
      { name: "Subtle Grain", description: "Faint notes of high-quality malt spirit." },
      { name: "Mineral", description: "A cool, stony character from the Siberian water." },
      { name: "Silky", description: "A luxurious, mouth-coating texture." }
    ],
    history: "Beluga Epicure is the result of a collaboration between Beluga Noble Russian Vodka and the legendary French crystal manufacturer Lalique. It is produced using a unique recipe and a special malt spirit.",
    serving: "Serve ice-cold in a chilled crystal glass. Ideally paired with the finest Beluga caviar.",
    sommelierNote: "The texture is what sets this apart. It is like liquid silk. The purest expression of vodka I have ever encountered."
  }
];

export default function DrinkDetail() {
  const { id } = useParams();
  const drink = luxuryDrinks.find(d => d.id === id);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInquirySent, setIsInquirySent] = useState(false);

  if (!drink) {
    return (
      <div className="min-h-screen bg-rich-black flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold mb-4">Drink Not Found</h1>
        <Link to="/luxury-bar">
          <Button className="bg-gold text-rich-black font-bold">Back to Luxury Bar</Button>
        </Link>
      </div>
    );
  }

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsInquirySent(true);
    setTimeout(() => setIsInquirySent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-rich-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <Link to="/luxury-bar" className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Luxury Bar
            </Link>
            <div className="flex gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className={isFavorite ? "text-gold" : "text-white/40 hover:text-gold"}
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`w-6 h-6 ${isFavorite ? "fill-gold" : ""}`} />
              </Button>
              <Button variant="ghost" size="icon" className="text-white/40 hover:text-gold">
                <Share2 className="w-6 h-6" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="relative rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl border border-white/5 group bg-charcoal/50 flex items-center justify-center p-12">
                <img 
                  src={drink.image} 
                  alt={drink.name} 
                  className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-gold text-rich-black px-6 py-2 rounded-full font-bold shadow-lg text-xl">
                      {drink.price}
                    </div>
                    <div className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10">
                      Limited Availability
                    </div>
                  </div>
                </div>
              </div>

              {/* Sommelier's Note */}
              <div className="bg-charcoal/50 border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <MessageSquare className="w-12 h-12 text-gold" />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30">
                    <img 
                      src="https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&q=80&w=200" 
                      alt="Sommelier" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gold">David Chen</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Master Sommelier</p>
                  </div>
                </div>
                <p className="text-white/70 italic leading-relaxed">
                  "{drink.sommelierNote}"
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div>
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4 block"
                >
                  {drink.category}
                </motion.span>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">{drink.name}</h1>
                <div className="flex flex-wrap gap-6 text-white/60">
                  <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-white font-bold">{drink.rating}</span>
                    <span className="text-xs">/ 5.0</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                    <Award className="w-4 h-4 text-gold" />
                    <span className="text-white font-medium">{drink.origin}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    <span className="text-white font-medium">{drink.aging}</span>
                  </div>
                </div>
              </div>

              <p className="text-white/60 text-xl leading-relaxed font-light">
                {drink.description}
              </p>

              {/* Interactive Tasting Notes */}
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <GlassWater className="w-5 h-5 text-gold" />
                  The Tasting Experience
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {drink.notes.map((note) => (
                    <motion.div
                      key={note.name}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                        activeNote === note.name 
                        ? "bg-gold/10 border-gold shadow-[0_0_20px_rgba(212,175,55,0.1)]" 
                        : "bg-charcoal border-white/5 hover:border-gold/30"
                      }`}
                      onClick={() => setActiveNote(activeNote === note.name ? null : note.name)}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className={`font-bold text-lg ${activeNote === note.name ? "text-gold" : "text-white"}`}>
                          {note.name}
                        </h4>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                          activeNote === note.name ? "border-gold bg-gold text-rich-black" : "border-white/10 text-white/20"
                        }`}>
                          <Info className="w-3 h-3" />
                        </div>
                      </div>
                      <AnimatePresence>
                        {activeNote === note.name && (
                          <motion.p
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            className="text-white/60 text-sm leading-relaxed overflow-hidden"
                          >
                            {note.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Serving & History */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-gold font-bold uppercase tracking-widest text-xs">Serving Suggestion</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{drink.serving}</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-gold font-bold uppercase tracking-widest text-xs">Heritage</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{drink.history}</p>
                </div>
              </div>

              <div className="pt-10 flex flex-col sm:flex-row gap-6">
                <Dialog>
                  <DialogTrigger 
                    render={
                      <Button 
                        className="flex-1 bg-gold hover:bg-gold-dark text-rich-black font-bold py-8 text-xl rounded-2xl shadow-xl shadow-gold/10 transition-transform active:scale-95"
                      />
                    }
                  >
                    ENQUIRE NOW
                  </DialogTrigger>
                  <DialogContent className="bg-rich-black border-white/10 text-white max-w-md rounded-[32px]">
                    <DialogHeader>
                      <DialogTitle className="text-3xl font-serif font-bold text-gold">Private Inquiry</DialogTitle>
                    </DialogHeader>
                    {isInquirySent ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-12 text-center space-y-4"
                      >
                        <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle2 className="w-10 h-10 text-gold" />
                        </div>
                        <h3 className="text-2xl font-bold">Inquiry Sent</h3>
                        <p className="text-white/50">Our sommelier will contact you within 24 hours to discuss this exceptional spirit.</p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleInquiry} className="space-y-6 mt-4">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                          <Input required placeholder="Your Name" className="bg-white/5 border-white/10 rounded-xl py-6" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                          <Input required type="email" placeholder="email@example.com" className="bg-white/5 border-white/10 rounded-xl py-6" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-white/40 ml-1">Message (Optional)</label>
                          <Textarea placeholder="Tell us about your interest in this spirit..." className="bg-white/5 border-white/10 rounded-xl min-h-[120px]" />
                        </div>
                        <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-rich-black font-bold py-6 rounded-xl text-lg">
                          SEND INQUIRY
                        </Button>
                      </form>
                    )}
                  </DialogContent>
                </Dialog>

                <Button 
                  variant="outline" 
                  className="flex-1 border-white/10 hover:border-gold/50 py-8 text-xl rounded-2xl group"
                  onClick={() => alert('Added to your private collection.')}
                >
                  <Calendar className="w-5 h-5 mr-2 group-hover:text-gold transition-colors" />
                  BOOK TASTING
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Related Collection */}
          <div className="mt-40">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-gold font-medium tracking-widest uppercase text-sm">You May Also Like</span>
                <h2 className="text-4xl font-bold mt-4">The <span className="gold-text-gradient">Reserve</span> Selection</h2>
              </div>
              <Link to="/luxury-bar">
                <Button variant="ghost" className="text-gold hover:text-gold-dark font-bold">
                  View All Collection <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {luxuryDrinks
                .filter(d => d.id !== id)
                .slice(0, 3)
                .map((d, i) => (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group"
                  >
                    <Link to={`/drink/${d.id}`}>
                      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 border border-white/5 group-hover:border-gold/30 transition-all">
                        <img src={d.image} alt={d.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-6 left-6">
                          <span className="text-gold text-[10px] uppercase tracking-widest font-bold block mb-1">{d.category}</span>
                          <h4 className="text-xl font-bold text-white group-hover:text-gold transition-colors">{d.name}</h4>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
