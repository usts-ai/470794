import { motion, AnimatePresence } from 'framer-motion';
import { Establishment, typeLabels, typeColors } from '../data/mockData';

interface EstablishmentModalProps {
  establishment: Establishment | null;
  onClose: () => void;
}

const EstablishmentModal = ({ establishment, onClose }: EstablishmentModalProps) => {
  if (!establishment) return null;

  const typeColor = typeColors[establishment.type] || '#F5F5F5';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          <div className="relative h-64 md:h-80">
            <img
              src={establishment.image}
              alt={establishment.name}
              className="w-full h-full object-cover"
            />
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
            >
              ✕
            </motion.button>
            <div
              className="absolute bottom-4 left-4 px-4 py-2 rounded-full text-white font-semibold shadow-lg"
              style={{ backgroundColor: typeColor }}
            >
              {typeLabels[establishment.type]}
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  {establishment.name}
                </h2>
                <div className="flex items-center space-x-1 mb-2">
                  <span className="text-yellow-400 text-xl">⭐</span>
                  <span className="font-semibold text-gray-700">
                    {establishment.rating} / 5.0
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
                    <span className="mr-2">📍</span>
                    Adresse
                  </h3>
                  <p className="text-gray-600">{establishment.address}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
                    <span className="mr-2">📞</span>
                    Téléphone
                  </h3>
                  <a
                    href={`tel:${establishment.phone}`}
                    className="text-[#98FF98] hover:underline"
                  >
                    {establishment.phone}
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
                    <span className="mr-2">🕐</span>
                    Horaires
                  </h3>
                  <p className="text-gray-600">{establishment.openingHours}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Services</h3>
                  <div className="flex flex-wrap gap-2">
                    {establishment.services.map((service) => (
                      <span
                        key={service}
                        className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-700 mb-4 text-xl">
                Professionnels de santé
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {establishment.professionals.map((professional) => (
                  <motion.div
                    key={professional.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <img
                      src={professional.image}
                      alt={professional.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">
                        {professional.name}
                      </p>
                      <p className="text-sm text-gray-600">{professional.specialty}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EstablishmentModal;
