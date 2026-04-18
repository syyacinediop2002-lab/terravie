import { motion } from "motion/react";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUpCircle, } from "lucide-react";
import { useNavigate } from "react-router";

const TikTokIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.25-.97 4.41-2.58 5.92-1.6 1.51-3.79 2.29-6.01 2.22-2.31-.07-4.54-1.04-6.1-2.67-1.57-1.63-2.42-3.9-2.28-6.18.15-2.43 1.34-4.66 3.23-6.06 1.63-1.21 3.69-1.74 5.72-1.58v4.01c-1.35-.14-2.73.23-3.75 1.1-.9.77-1.4 1.9-1.42 3.09-.02 1.25.54 2.45 1.48 3.24.96.79 2.3.99 3.48.58 1.12-.39 1.94-1.38 2.2-2.54.17-.74.14-1.52.12-2.27V0h3.81z"/>
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/share/1CEZdYse54/?mibextid=wwXIfr", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/terra.vie6000?igsh=OHpjcmdteHJoY2Z5&utm_source=qr", label: "Instagram" },
    { icon: TikTokIcon, href: "https://www.tiktok.com/@terravie6?_r=1&_t=ZS-95X8UGGVjBl", label: "TikTok" },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-[var(--terravie-green)] text-white relative overflow-hidden pt-24 pb-12">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white opacity-[0.02] rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">

          {/* Brand & Mission */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="cursor-pointer mb-2 -ml-2 -mt-12 md:-mt-16"
              onClick={() => handleNavigate('/home')}
            >
              <img
                src="/assets/LOGO_TerraVie_blanc.png"
                alt="TerraVie Logo"
                className="w-56 md:w-72 h-auto drop-shadow-xl"
              />
            </motion.div>

            <p className="text-white/70 text-lg leading-relaxed max-w-md italic mb-6 -mt-8 md:-mt-12">
              "Transformer les résidus de la terre en richesses pour demain. Une agriculture circulaire, durable et rentable pour le Sénégal."
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -4, rotate: 5 }}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group hover:bg-[var(--terravie-yellow)] hover:border-[var(--terravie-yellow)]"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="text-white group-hover:text-[var(--terravie-green)]" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--terravie-yellow)] opacity-80">Navigation</h3>
            <ul className="space-y-4">
              {[
                { label: 'Accueil', path: '/home' },
                { label: 'À propos', path: '/apropos' },
                { label: 'Produits', path: '/produits' },
                { label: 'Services', path: '/services' },
                { label: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => handleNavigate(item.path)}
                    className="text-white/60 hover:text-white transition-all hover:translate-x-2 font-medium"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--terravie-yellow)] opacity-80">Nous Trouver</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="mt-1 text-[var(--terravie-yellow)] flex-shrink-0" />
                  <span className="text-white/70 leading-relaxed font-medium">Ziguinchor,<br />HLM</span>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={20} className="mt-1 text-[var(--terravie-yellow)] flex-shrink-0" />
                  <span className="text-white/70 font-medium">+221 77 180 29 49</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail size={20} className="mt-1 text-[var(--terravie-yellow)] flex-shrink-0" />
                  <span className="text-white/70 font-medium overflow-hidden text-ellipsis">contact@terravie.sn</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-[var(--terravie-yellow)] transition-colors"
                >
                  <ArrowUpCircle size={16} />
                  Retour en haut
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-sm font-medium">
            © {currentYear} <span className="text-white/50">TerraVie</span>. Tous droits réservés.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
