import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiHome, FiGrid, FiBarChart, FiSettings, FiUser } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { icon: <FiHome size={20} />, text: 'Accueil' },
    { icon: <FiGrid size={20} />, text: 'Applications' },
    { icon: <FiBarChart size={20} />, text: 'Statistiques' },
    { icon: <FiUser size={20} />, text: 'Profil' },
    { icon: <FiSettings size={20} />, text: 'Paramètres' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      } 
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { 
        staggerChildren: 0.05,
        staggerDirection: -1 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white bg-opacity-95 shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">A</div>
          <span className="ml-2 text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">AppLaunch</span>
        </motion.div>

        {/* Menu pour desktop */}
        <div className="hidden md:flex space-x-6">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href="#"
              className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="mr-1">{item.icon}</span>
              <span>{item.text}</span>
            </motion.a>
          ))}
        </div>

        {/* Hamburger pour mobile */}
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-white shadow-lg absolute top-16 left-0 right-0"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={menuVariants}
        >
          <div className="container mx-auto py-4 px-6">
            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="flex items-center py-3 border-b border-gray-100 text-gray-700"
                variants={itemVariants}
                whileHover={{ x: 5, color: '#3B82F6' }}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.text}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
