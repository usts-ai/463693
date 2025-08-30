import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiStar } from 'react-icons/fi';
import { AppData } from '../data/appData';

interface AppCardProps {
  app: AppData;
  index: number;
}

const AppCard: React.FC<AppCardProps> = ({ app, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.03, 
        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
        y: -5
      }}
      className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
    >
      {/* Image de l'app */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img 
          src={app.screens[0]} 
          alt={app.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4 flex items-center">
          <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white shadow-lg mr-3">
            <img src={app.icon} alt={`${app.name} icon`} className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">{app.name}</h3>
            <span className="text-xs text-white/80">{app.category}</span>
          </div>
        </div>
      </div>

      {/* Contenu de la carte */}
      <div className="p-5 flex-grow flex flex-col">
        <p className="text-gray-600 mb-4 flex-grow">{app.description}</p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center text-yellow-500">
            <FiStar className="fill-yellow-500" />
            <span className="ml-1 font-semibold">{app.rating}</span>
          </div>
          <div className="flex items-center text-blue-500">
            <FiDownload />
            <span className="ml-1 font-semibold">
              {app.downloads >= 1000000 
                ? `${(app.downloads / 1000000).toFixed(1)}M` 
                : `${(app.downloads / 1000).toFixed(0)}k`}
            </span>
          </div>
        </div>
      </div>

      {/* Fonctionnalités */}
      <div className="px-5 pb-5">
        <div className="flex flex-wrap gap-2">
          {app.features.slice(0, 2).map((feature, idx) => (
            <span 
              key={idx} 
              className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
            >
              {feature}
            </span>
          ))}
          {app.features.length > 2 && (
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
              +{app.features.length - 2}
            </span>
          )}
        </div>
      </div>

      {/* Bouton */}
      <div className="px-5 pb-5">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl"
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AppCard;
