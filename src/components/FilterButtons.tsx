import { motion } from 'framer-motion';

interface FilterButtonsProps {
  selectedType: string | null;
  onFilterChange: (type: string | null) => void;
}

const FilterButtons = ({ selectedType, onFilterChange }: FilterButtonsProps) => {
  const filters = [
    { id: null, label: 'Tous', emoji: '🏥' },
    { id: 'hopital', label: 'Hôpitaux', emoji: '🏥' },
    { id: 'clinique', label: 'Cliniques', emoji: '🏩' },
    { id: 'pharmacie', label: 'Pharmacies', emoji: '💊' },
    { id: 'laboratoire', label: 'Laboratoires', emoji: '🔬' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-wrap gap-3 justify-center px-4"
    >
      {filters.map((filter, index) => (
        <motion.button
          key={filter.id || 'all'}
          onClick={() => onFilterChange(filter.id)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`px-6 py-3 rounded-full font-medium text-sm md:text-base transition-all shadow-md ${
            selectedType === filter.id
              ? 'bg-[#98FF98] text-gray-800 shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <span className="mr-2">{filter.emoji}</span>
          {filter.label}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default FilterButtons;
