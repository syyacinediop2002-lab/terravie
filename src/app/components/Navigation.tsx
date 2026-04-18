import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { label: 'Accueil', path: '/home' },
    { label: 'À propos', path: '/apropos' },
    { label: 'Produits', path: '/produits' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${ 
        isScrolled  
          ? "bg-[var(--terravie-green)] shadow-lg"  
          : "bg-[var(--terravie-cream)]/95 backdrop-blur-sm border-b border-[var(--terravie-green)]/10" 
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => handleNavigate('/home')}
          >
            <img 
              src={isScrolled ? "/assets/LOGO_TerraVie_blanc.png" : "/assets/LOGO_TerraVie.png"} 
              alt="TerraVie Logo" 
              className="h-48" 
            />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleNavigate(item.path)}
                className={`transition-colors relative group ${
                  isScrolled
                    ? "text-white hover:text-[var(--terravie-yellow)]"
                    : "text-[var(--terravie-green)] hover:text-[var(--terravie-green-light)]"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--terravie-yellow)] group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavigate('/contact')}
              className="px-6 py-2.5 bg-[var(--terravie-yellow)] text-[var(--terravie-green)] rounded-full font-medium hover:shadow-lg transition-shadow"
            >
              Commander
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors ${
              isScrolled ? "text-white" : "text-[var(--terravie-green)]"
            }`}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden py-4 border-t ${
              isScrolled ? "border-white/10" : "border-[var(--terravie-green)]/10"
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`block w-full text-left py-3 px-4 rounded-lg transition-colors ${
                  isScrolled
                    ? "text-white hover:bg-white/10"
                    : "text-[var(--terravie-green)] hover:bg-[var(--terravie-yellow)]/20"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('/contact')}
              className="w-full mt-2 px-6 py-2.5 bg-[var(--terravie-yellow)] text-[var(--terravie-green)] rounded-full font-medium"
            >
              Commander
            </button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
