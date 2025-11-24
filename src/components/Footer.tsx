import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Instagram', icon: '📷' },
    { name: 'LinkedIn', icon: '💼' }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] text-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold mb-4">Santé Guinée</h3>
            <p className="text-gray-700 text-sm">
              Application de géolocalisation des établissements de santé en Guinée.
              Trouvez rapidement l'établissement dont vous avez besoin.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4">Liens utiles</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#carte" className="hover:text-white transition-colors">
                  Carte interactive
                </a>
              </li>
              <li>
                <a href="#etablissements" className="hover:text-white transition-colors">
                  Liste des établissements
                </a>
              </li>
              <li>
                <a href="#campagnes" className="hover:text-white transition-colors">
                  Campagnes de sensibilisation
                </a>
              </li>
              <li>
                <button className="hover:text-white transition-colors text-left">
                  À propos
                </button>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">Suivez-nous</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  aria-label={social.name}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl hover:bg-white/30 transition-colors"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/30 mt-8 pt-8 text-center text-sm text-gray-700"
        >
          <p>&copy; 2024 Santé Guinée. Tous droits réservés.</p>
          <p className="mt-2">
            <button className="hover:text-white transition-colors">
              Mentions légales
            </button>
            {' | '}
            <button className="hover:text-white transition-colors">
              Politique de confidentialité
            </button>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
