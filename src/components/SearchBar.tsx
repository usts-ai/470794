import { motion } from 'framer-motion';
import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative">
        <motion.input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch(e.target.value);
          }}
          placeholder="Rechercher un établissement, une adresse..."
          className="w-full px-6 py-4 pl-14 pr-14 rounded-2xl border-2 border-gray-200 focus:border-[#98FF98] focus:outline-none text-gray-800 placeholder-gray-400 shadow-lg transition-all"
          whileFocus={{ scale: 1.02 }}
        />
        <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
          🔍
        </div>
        {query && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => {
              setQuery('');
              onSearch('');
            }}
            className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </motion.button>
        )}
      </div>
    </motion.form>
  );
};

export default SearchBar;
