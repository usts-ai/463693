import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiUsers, FiStar, FiDollarSign } from 'react-icons/fi';
import { StatData } from '../data/appData';

interface StatsCardProps {
  stat: StatData;
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ stat, index }) => {
  const formatValue = (value: number, icon: string) => {
    if (icon === 'star') return value.toFixed(1);
    if (icon === 'money') return `${value.toLocaleString()} €`;
    return value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value;
  };

  const getIcon = () => {
    switch (stat.icon) {
      case 'download': return <FiDownload className="text-blue-500" size={24} />;
      case 'users': return <FiUsers className="text-purple-500" size={24} />;
      case 'star': return <FiStar className="text-yellow-500" size={24} />;
      case 'money': return <FiDollarSign className="text-green-500" size={24} />;
      default: return <FiDownload className="text-blue-500" size={24} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-xl shadow-md p-6 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-lg bg-gray-50">{getIcon()}</div>
        <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center ${stat.change >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {stat.change >= 0 ? '+' : ''}{stat.change}%
        </div>
      </div>
      <h3 className="text-gray-500 font-medium text-sm mb-1">{stat.label}</h3>
      <p className="text-2xl font-bold">{formatValue(stat.value, stat.icon)}</p>
    </motion.div>
  );
};

export default StatsCard;
