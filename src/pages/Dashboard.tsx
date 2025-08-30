import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGrid, FiTrendingUp, FiPlus, FiFilter } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import Chart from '../components/Chart';
import AppCard from '../components/AppCard';
import { appsData, statsData, chartData } from '../data/appData';

const Dashboard: React.FC = () => {
  const [filter, setFilter] = useState('Toutes');
  // Utiliser Array.from pour éviter les erreurs avec Set
  const uniqueCategories = Array.from(new Set(appsData.map(app => app.category)));
  const categories = ['Toutes', ...uniqueCategories];
  const filteredApps = filter === 'Toutes' 
    ? appsData 
    : appsData.filter(app => app.category === filter);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-24 pb-12 px-4 bg-gradient-to-br from-blue-600 to-purple-700 text-white"
      >
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="md:w-1/2 mb-8 md:mb-0"
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Tableau de bord AppLaunch
              </h1>
              <p className="text-blue-100 text-lg md:text-xl mb-6">
                Développez et lancez des applications mobiles simples qui résolvent des problèmes quotidiens
              </p>
              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-blue-700 font-medium rounded-lg flex items-center"
                >
                  <FiPlus className="mr-2" /> Nouvelle App
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-blue-800 bg-opacity-40 text-white font-medium rounded-lg flex items-center"
                >
                  <FiTrendingUp className="mr-2" /> Voir les statistiques
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="md:w-5/12"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=600" 
                  alt="Mobile apps development" 
                  className="rounded-lg shadow-2xl z-10 relative"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-yellow-400 rounded-lg opacity-50 blur-lg"></div>
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-pink-400 rounded-lg opacity-40 blur-lg"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      {/* Stats Section */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-800">Vue d'ensemble</h2>
            <select 
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => console.log(e.target.value)}
            >
              <option>Cette semaine</option>
              <option>Ce mois</option>
              <option>Cette année</option>
            </select>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat, index) => (
              <StatsCard key={stat.id} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Chart Section */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <Chart data={chartData} />
        </div>
      </section>
      
      {/* Applications Section */}
      <section className="py-10 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-between items-center mb-8 gap-4"
          >
            <div className="flex items-center">
              <FiGrid size={24} className="text-blue-600 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Applications</h2>
            </div>
            
            <div className="flex items-center flex-wrap gap-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <FiFilter className="text-gray-400" />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((category, idx) => (
                    <option key={idx} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg flex items-center"
              >
                <FiPlus className="mr-1" /> Ajouter
              </motion.button>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApps.map((app, index) => (
              <AppCard key={app.id} app={app} index={index} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="py-16 px-4 my-10"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12 flex flex-col md:flex-row items-center">
              <div className="md:w-3/5 mb-6 md:mb-0">
                <h2 className="text-2xl md:text-3xl text-white font-bold mb-4">
                  Prêt à lancer votre prochaine application ?
                </h2>
                <p className="text-blue-100 mb-6">
                  Créez rapidement des applications attrayantes et fonctionnelles qui répondent aux besoins quotidiens de vos utilisateurs.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-blue-700 font-medium rounded-lg"
                >
                  Démarrer un projet
                </motion.button>
              </div>
              <div className="md:w-2/5">
                <div className="relative">
                  <motion.img
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400"
                    alt="Mobile app development"
                    className="rounded-lg shadow-lg mx-auto"
                  />
                  <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-yellow-300 rounded-full opacity-50 blur-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
