import { motion } from 'framer-motion';
import { establishments } from '../data/mockData';

const MapView = () => {
  return (
    <motion.section
      id="carte"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl mt-8"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#ADD8E6] to-[#98FF98]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop')] bg-cover bg-center opacity-20"></div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="bg-white/90 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-xl max-w-md mx-4"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Carte interactive
          </h3>
          <p className="text-gray-600 mb-4">
            Géolocalisez les établissements de santé autour de vous en temps réel.
          </p>
          <div className="space-y-2">
            {establishments.slice(0, 3).map((est, index) => (
              <motion.div
                key={est.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-3 h-3 rounded-full bg-[#98FF98]"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{est.name}</p>
                  <p className="text-sm text-gray-500">{est.address}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {establishments.slice(0, 4).map((est, index) => (
          <motion.div
            key={est.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#98FF98] transition-colors"
          >
            <span className="text-xl">
              {est.type === 'hopital' ? '🏥' : est.type === 'clinique' ? '🏩' : est.type === 'pharmacie' ? '💊' : '🔬'}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default MapView;
