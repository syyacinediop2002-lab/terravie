import { motion } from "motion/react";
import { Target, Heart, Leaf, Users, ShieldCheck, Globe } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <section id="apropos" className="py-28 bg-[var(--terravie-beige)] relative overflow-hidden">
      {/* Decorative Blur and Textures */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[var(--terravie-yellow)]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image Side with Floating Elements */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-[var(--terravie-green)]/10 aspect-[4/5] lg:aspect-auto lg:h-[650px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1776158999448-2f987879112f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                alt="TerraVie mission"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--terravie-green)]/60 via-transparent to-transparent"></div>
            </div>

            {/* Premium Stats Overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 lg:right-12 z-20 bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 min-w-[200px]"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-[var(--terravie-yellow)]/20 flex items-center justify-center mb-4">
                  <Globe className="text-[var(--terravie-green)]" size={24} />
                </div>
                <div className="text-4xl font-bold text-[var(--terravie-green)] font-['Playfair_Display']">500+</div>
                <div className="text-xs font-bold text-[var(--terravie-green-light)] uppercase tracking-widest mt-1">Tonnes valorisées</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute top-12 -left-8 lg:-left-12 z-20 bg-[var(--terravie-green)] rounded-3xl p-6 shadow-2xl text-white min-w-[180px]"
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-4xl font-bold text-[var(--terravie-yellow)] font-['Playfair_Display'] mb-1">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Naturel & Écologique</div>
                <div className="mt-3 flex -space-x-1.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-[var(--terravie-green)] bg-white/10 flex items-center justify-center">
                      <ShieldCheck size={10} className="text-[var(--terravie-yellow)]" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            <div className="mb-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--terravie-accent)]/10 text-[var(--terravie-green-mid)] text-sm font-semibold tracking-wide mb-6">
                Notre Histoire
              </span>
              <h2 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-[var(--terravie-green)] mb-8 leading-[1.1]">
                Révolutionner la gestion agricole en Afrique.
              </h2>
              <p className="text-lg text-[var(--terravie-green-light)] leading-relaxed mb-6 font-medium">
                TerraVie est une startup innovante née de la volonté de transformer les défis environnementaux en opportunités économiques. Nous redéfinissons le concept de "déchet" pour bâtir un futur plus vert.
              </p>
              <p className="text-base text-[var(--terravie-green-light)]/80 leading-relaxed">
                Notre approche circulaire permet non seulement de fertiliser les sols mais aussi de soutenir activement le développement des communautés agricoles locales à travers le Sénégal.
              </p>
            </div>

            {/* Features/Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: Target,
                  title: "Impact Direct",
                  desc: "Réduction immédiate de l'empreinte carbone agricole.",
                  color: "bg-emerald-50 text-emerald-600"
                },
                {
                  icon: Users,
                  title: "Communauté",
                  desc: "Partenariat fort avec les producteurs locaux.",
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  icon: Leaf,
                  title: "Innovation",
                  desc: "Procédés de compostage haute performance.",
                  color: "bg-amber-50 text-amber-600"
                },
                {
                  icon: Heart,
                  title: "Engagement",
                  desc: "Pas de produits chimiques, cœur 100% bio.",
                  color: "bg-rose-50 text-rose-600"
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="p-5 rounded-2xl bg-white border border-[var(--terravie-green)]/5 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon size={20} />
                  </div>
                  <h4 className="font-bold text-[var(--terravie-green)] text-base mb-1">{item.title}</h4>
                  <p className="text-xs text-[var(--terravie-green-light)] font-medium leading-normal">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 pt-8 border-t border-[var(--terravie-green)]/10"
            >
              <button className="flex items-center gap-3 text-[var(--terravie-green)] font-bold group">
                En savoir plus sur notre mission
                <div className="w-8 h-8 rounded-full bg-[var(--terravie-yellow)] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  →
                </div>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
