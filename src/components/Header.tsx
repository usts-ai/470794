import { motion } from 'framer-motion';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-xl flex items-center justify-center">
              <span className="text-2xl">🏥</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-gray-800">
                Santé Guinée
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Géolocalisation des établissements
              </p>
            </div>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-6">
            <motion.a
              href="#carte"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Carte
            </motion.a>
            <motion.a
              href="#etablissements"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Établissements
            </motion.a>
            <motion.a
              href="#campagnes"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Campagnes
            </motion.a>
          </nav>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-3"
          >
            <a
              href="#carte"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Carte
            </a>
            <a
              href="#etablissements"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Établissements
            </a>
            <a
              href="#campagnes"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Campagnes
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
