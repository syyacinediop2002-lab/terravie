import { motion } from "motion/react";
import { Send, MapPin, Phone, Mail, MessageSquare, Clock } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    localisation: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Bonjour TerraVie! 🌱\n\nNom: ${formData.nom}\nTéléphone: ${formData.telephone}\nLocalisation: ${formData.localisation}\n\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/221771802949?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-28 bg-gradient-to-b from-[var(--terravie-cream)] to-[var(--terravie-beige)] relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[var(--terravie-yellow)]/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-[var(--terravie-accent)]/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Side: Info */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--terravie-green)]/5 text-[var(--terravie-green-mid)] text-sm font-semibold tracking-wide mb-6">
                Contactez-nous
              </span>
              <h2 className="font-['Playfair_Display'] text-5xl sm:text-6xl font-bold text-[var(--terravie-green)] mb-6 tracking-tight">
                Parlons de votre <span className="text-[var(--terravie-yellow)]">projet.</span>
              </h2>
              <p className="text-lg text-[var(--terravie-green-light)] leading-relaxed max-w-md">
                Prêt à faire passer votre exploitation au niveau supérieur ? Notre équipe est à votre écoute pour toute question.
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                { 
                  icon: MapPin, 
                  title: "Siège Social", 
                  content: "Ziguinchor, HLM", 
                  href: "https://www.google.com/maps/search/?api=1&query=Ziguinchor+HLM",
                  color: "text-emerald-500" 
                },
                { 
                  icon: Phone, 
                  title: "Téléphone", 
                  content: "+221 77 180 29 49", 
                  href: "tel:+221771802949",
                  color: "text-amber-500" 
                },
                { 
                  icon: Mail, 
                  title: "Email Direct", 
                  content: "contact@terravie.sn", 
                  href: "mailto:contact@terravie.sn",
                  color: "text-blue-500" 
                },
                { 
                  icon: Clock, 
                  title: "Disponibilité", 
                  content: "Lun - Ven: 08:00 - 18:00", 
                  href: null,
                  color: "text-purple-500" 
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  {item.href ? (
                    <a 
                      href={item.href} 
                      target={item.href.startsWith('http') ? "_blank" : undefined}
                      rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-6 group cursor-pointer"
                    >
                      <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm border border-[var(--terravie-green)]/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${item.color.replace('text', 'bg').replace('500', '50')}`}>
                        <item.icon size={22} className={item.color} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[var(--terravie-green-light)] uppercase tracking-[0.2em] mb-1">{item.title}</h4>
                        <p className="text-base font-bold text-[var(--terravie-green)] group-hover:text-[var(--terravie-yellow)] transition-colors">{item.content}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-6 group">
                      <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm border border-[var(--terravie-green)]/5 flex items-center justify-center flex-shrink-0 ${item.color.replace('text', 'bg').replace('500', '50')}`}>
                        <item.icon size={22} className={item.color} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[var(--terravie-green-light)] uppercase tracking-[0.2em] mb-1">{item.title}</h4>
                        <p className="text-base font-bold text-[var(--terravie-green)]">{item.content}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social Trust */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="pt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-[var(--terravie-green)] to-[var(--terravie-green-mid)] flex items-center justify-center text-[10px] text-white font-bold">
                    {i === 3 ? "24/7" : "🌱"}
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-[var(--terravie-green-light)]">Assistance WhatsApp disponible en permanence.</p>
            </motion.div>
          </div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 bg-[var(--terravie-cream)] rounded-[3rem] p-8 sm:p-12 border border-[var(--terravie-green)]/5 shadow-2xl shadow-[var(--terravie-green)]/5"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label htmlFor="nom" className="text-sm font-bold text-[var(--terravie-green)] ml-1">
                    NOM COMPLET
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    required
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white border border-[var(--terravie-green)]/10 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--terravie-yellow)]/20 focus:border-[var(--terravie-yellow)] transition-all placeholder:text-[var(--terravie-green-light)]/40 font-medium"
                    placeholder="Ex: Amadou Diallo"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="telephone" className="text-sm font-bold text-[var(--terravie-green)] ml-1">
                    TÉLÉPHONE
                  </label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    required
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white border border-[var(--terravie-green)]/10 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--terravie-yellow)]/20 focus:border-[var(--terravie-yellow)] transition-all placeholder:text-[var(--terravie-green-light)]/40 font-medium"
                    placeholder="+221 ..."
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="localisation" className="text-sm font-bold text-[var(--terravie-green)] ml-1">
                  ZONE GÉOGRAPHIQUE
                </label>
                <input
                  type="text"
                  id="localisation"
                  name="localisation"
                  required
                  value={formData.localisation}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-white border border-[var(--terravie-green)]/10 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--terravie-yellow)]/20 focus:border-[var(--terravie-yellow)] transition-all placeholder:text-[var(--terravie-green-light)]/40 font-medium"
                  placeholder="Ex: Thiès, Louga..."
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="message" className="text-sm font-bold text-[var(--terravie-green)] ml-1">
                  VOTRE BESOIN
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-white border border-[var(--terravie-green)]/10 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--terravie-yellow)]/20 focus:border-[var(--terravie-yellow)] transition-all placeholder:text-[var(--terravie-green-light)]/40 resize-none font-medium"
                  placeholder="Décrivez votre demande en quelques mots..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-[var(--terravie-green)] text-white rounded-[2rem] font-bold text-lg flex items-center justify-center gap-3 hover:bg-[var(--terravie-green-mid)] transition-all shadow-xl shadow-[var(--terravie-green)]/20"
              >
                <MessageSquare size={22} className="text-[var(--terravie-yellow)]" />
                Démarrer sur WhatsApp
              </motion.button>

              <p className="text-center text-xs font-semibold text-[var(--terravie-green-light)]/60 uppercase tracking-widest">
                Sans frais · Rapide · 100% Sécurisé
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
