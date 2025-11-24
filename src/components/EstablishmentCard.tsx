import { motion } from 'framer-motion';
import { Establishment, typeLabels, typeColors } from '../data/mockData';

interface EstablishmentCardProps {
  establishment: Establishment;
  index: number;
  onCardClick: (establishment: Establishment) => void;
}

const EstablishmentCard = ({ establishment, index, onCardClick }: EstablishmentCardProps) => {
  const typeColor = typeColors[establishment.type] || '#F5F5F5';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={() => onCardClick(establishment)}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={establishment.image}
          alt={establishment.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div
          className="absolute top-4 left-4 px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg"
          style={{ backgroundColor: typeColor }}
        >
          {typeLabels[establishment.type]}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
          <span className="text-yellow-400">⭐</span>
          <span className="font-semibold text-gray-800">{establishment.rating}</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#98FF98] transition-colors">
          {establishment.name}
        </h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <span className="mr-2">📍</span>
            <span>{establishment.address}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <span className="mr-2">📞</span>
            <span>{establishment.phone}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <span className="mr-2">🕐</span>
            <span>{establishment.openingHours}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {establishment.services.slice(0, 3).map((service) => (
            <span
              key={service}
              className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700"
            >
              {service}
            </span>
          ))}
          {establishment.services.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
              +{establishment.services.length - 3}
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 rounded-xl font-semibold text-white transition-all"
          style={{ backgroundColor: typeColor }}
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EstablishmentCard;
