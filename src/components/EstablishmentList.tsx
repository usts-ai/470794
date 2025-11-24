import { motion, AnimatePresence } from 'framer-motion';
import { Establishment } from '../data/mockData';
import EstablishmentCard from './EstablishmentCard';

interface EstablishmentListProps {
  establishments: Establishment[];
  onCardClick: (establishment: Establishment) => void;
}

const EstablishmentList = ({ establishments, onCardClick }: EstablishmentListProps) => {
  if (establishments.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <p className="text-gray-500 text-lg">Aucun établissement trouvé.</p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {establishments.map((establishment, index) => (
          <EstablishmentCard
            key={establishment.id}
            establishment={establishment}
            index={index}
            onCardClick={onCardClick}
          />
        ))}
      </div>
    </AnimatePresence>
  );
};

export default EstablishmentList;
