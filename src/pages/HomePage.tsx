import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import FilterButtons from '../components/FilterButtons';
import MapView from '../components/MapView';
import EstablishmentList from '../components/EstablishmentList';
import EstablishmentModal from '../components/EstablishmentModal';
import CampaignSection from '../components/CampaignSection';
import { establishments, Establishment } from '../data/mockData';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedEstablishment, setSelectedEstablishment] = useState<Establishment | null>(null);

  const filteredEstablishments = useMemo(() => {
    return establishments.filter((est) => {
      const matchesSearch =
        est.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        est.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        est.services.some((service) =>
          service.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesType = selectedType === null || est.type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-white to-[#E6E6FA]">
      <Header />

      <main className="pt-20 md:pt-24">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-gray-800 mb-6"
            >
              <span className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">
                Santé Guinée
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              Géolocalisez facilement les établissements de santé à Conakry.
              Trouvez rapidement l'hôpital, la clinique, la pharmacie ou le laboratoire dont vous avez besoin.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-8"
          >
            <SearchBar onSearch={setSearchQuery} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-12"
          >
            <FilterButtons
              selectedType={selectedType}
              onFilterChange={setSelectedType}
            />
          </motion.div>

          <MapView />

          <section id="etablissements" className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Établissements de santé
              </h2>
              <p className="text-gray-600 text-lg">
                {filteredEstablishments.length} établissement{filteredEstablishments.length > 1 ? 's' : ''} trouvé{filteredEstablishments.length > 1 ? 's' : ''}
              </p>
            </motion.div>

            <EstablishmentList
              establishments={filteredEstablishments}
              onCardClick={setSelectedEstablishment}
            />
          </section>
        </section>

        <CampaignSection />
      </main>

      <Footer />

      <EstablishmentModal
        establishment={selectedEstablishment}
        onClose={() => setSelectedEstablishment(null)}
      />
    </div>
  );
};

export default HomePage;
