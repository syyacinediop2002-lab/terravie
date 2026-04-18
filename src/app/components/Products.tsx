import { motion } from "motion/react";
import { ShoppingCart, Check, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    name: "Compost Naturel Premium",
    price: "2 500 FCFA",
    unit: "/ sac de 50kg",
    image: "https://images.unsplash.com/photo-1695289261069-7bd5be4a28a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["100% naturel", "Riche en nutriments", "Améliore la structure du sol"],
    rating: 4.9,
  },
  {
    name: "Fertilisant Biologique",
    price: "3 500 FCFA",
    unit: "/ sac de 25kg",
    image: "https://images.unsplash.com/photo-1595237785271-d624c60bc5a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Production optimale", "Respectueux de l'environnement", "Application facile"],
    rating: 4.8,
  },
  {
    name: "Solution Écologique Complete",
    price: "15 000 FCFA",
    unit: "/ pack",
    image: "https://images.unsplash.com/photo-1621459557554-60a70d3d61ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    features: ["Compost + Fertilisant", "Conseils personnalisés", "Livraison gratuite"],
    featured: true,
    rating: 5.0,
  },
];

export function Products() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="produits" className="py-28 bg-gradient-to-b from-[var(--terravie-cream)] to-[var(--terravie-cream)] relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 w-64 h-64 bg-[var(--terravie-accent)]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--terravie-green)]/5 text-[var(--terravie-green-mid)] text-sm font-semibold tracking-wide mb-4">
            Boutique TerraVie
          </span>
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--terravie-green)] mb-5">
            Nos Produits
          </h2>
          <p className="text-base text-[var(--terravie-green-light)] max-w-xl mx-auto leading-relaxed">
            Des produits écologiques de qualité supérieure, conçus pour maximiser vos rendements tout en préservant la terre.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              className={`group flex flex-col bg-[var(--terravie-cream)] rounded-[2.5rem] overflow-hidden border border-[var(--terravie-green)]/5 transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--terravie-green)]/10 ${product.featured ? 'md:-translate-y-4 border-[var(--terravie-yellow)]/40' : ''
                }`}
            >
              {/* Product Image Wrapper */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>

                {product.featured && (
                  <div className="absolute top-5 right-5 z-10 bg-[var(--terravie-yellow)] text-[var(--terravie-green)] px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Star size={12} fill="currentColor" />
                    MEILLEUR CHOIX
                  </div>
                )}

                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white text-xs font-medium">
                  <div className="flex items-center gap-0.5 text-[var(--terravie-yellow)]">
                    <Star size={12} fill="currentColor" />
                  </div>
                  {product.rating} / 5.0 Rating
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[var(--terravie-green)] mb-3">
                  {product.name}
                </h3>

                <div className="mb-6">
                  <span className="text-3xl font-extrabold text-[var(--terravie-green-mid)]">{product.price}</span>
                  <span className="text-sm text-[var(--terravie-green-light)] ml-1 font-medium">{product.unit}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 group/item">
                      <div className="mt-1 w-5 h-5 rounded-full bg-[var(--terravie-accent)]/15 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[var(--terravie-accent)] transition-colors">
                        <Check size={12} className="text-[var(--terravie-green)] group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-sm text-[var(--terravie-green-light)] font-medium leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={scrollToContact}
                  className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-md ${product.featured
                    ? 'bg-[var(--terravie-green)] text-white hover:bg-[var(--terravie-green-mid)]'
                    : 'bg-white text-[var(--terravie-green)] border border-[var(--terravie-green)]/10 hover:border-[var(--terravie-green)]/20 hover:shadow-lg'
                    }`}
                >
                  <ShoppingCart size={18} />
                  Commander maintenant
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
