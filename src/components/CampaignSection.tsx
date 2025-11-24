import { motion } from 'framer-motion';

const CampaignSection = () => {
  const campaigns = [
    {
      id: '1',
      title: 'Campagne de vaccination contre la grippe',
      description: 'Protégez-vous et vos proches. Vaccination gratuite disponible dans tous les établissements partenaires.',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&h=600&fit=crop',
      date: '15 Jan - 15 Fév 2024'
    },
    {
      id: '2',
      title: 'Sensibilisation au dépistage du diabète',
      description: 'Dépistage gratuit du diabète dans les centres de santé. Prenez rendez-vous dès maintenant.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d0cba?w=800&h=600&fit=crop',
      date: '1 Fév - 28 Fév 2024'
    },
    {
      id: '3',
      title: 'Journée de santé maternelle et infantile',
      description: 'Consultations gratuites pour les femmes enceintes et les enfants de moins de 5 ans.',
      image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop',
      date: '10 Fév 2024'
    }
  ];

  return (
    <section id="campagnes" className="py-16 bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Campagnes de sensibilisation
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Restez informé des dernières campagnes de santé publique et des actions de prévention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 right-4 bg-[#98FF98] text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {campaign.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {campaign.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {campaign.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  En savoir plus
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampaignSection;
