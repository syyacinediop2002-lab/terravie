import { motion } from "motion/react";
import { Leaf, Recycle, Sprout } from "lucide-react";

const services = [
  {
    icon: Recycle,
    title: "Collecte de déchets agricoles",
    description: "Nous récupérons vos déchets agricoles directement sur votre exploitation pour une gestion écologique et responsable.",
    color: "from-green-100 to-green-50",
  },
  {
    icon: Leaf,
    title: "Transformation en compost",
    description: "Valorisation de vos déchets en compost naturel et fertilisants biologiques de haute qualité.",
    color: "from-yellow-100 to-yellow-50",
  },
  {
    icon: Sprout,
    title: "Impact écologique",
    description: "Réduction de l'empreinte carbone et contribution active à l'économie circulaire agricole.",
    color: "from-emerald-100 to-emerald-50",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-[var(--terravie-cream)] to-[var(--terravie-beige)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--terravie-green)] mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-[var(--terravie-green-light)] max-w-2xl mx-auto">
            Des solutions complètes pour valoriser vos déchets agricoles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--terravie-yellow)] to-[var(--terravie-yellow)]/70 flex items-center justify-center mb-6 shadow-lg"
                >
                  <service.icon size={32} className="text-[var(--terravie-green)]" />
                </motion.div>

                <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[var(--terravie-green)] mb-4">
                  {service.title}
                </h3>

                <p className="text-[var(--terravie-green-light)] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[var(--terravie-yellow)]/10 rounded-full blur-2xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
