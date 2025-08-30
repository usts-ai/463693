import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiInstagram, FiFacebook, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <FiTwitter size={20} />, href: '#', color: 'hover:text-blue-400' },
    { icon: <FiInstagram size={20} />, href: '#', color: 'hover:text-pink-500' },
    { icon: <FiFacebook size={20} />, href: '#', color: 'hover:text-blue-600' },
    { icon: <FiLinkedin size={20} />, href: '#', color: 'hover:text-blue-700' },
    { icon: <FiMail size={20} />, href: '#', color: 'hover:text-red-500' },
  ];

  const footerLinks = [
    { title: 'À propos', links: ['Notre équipe', 'Carrières', 'Histoire', 'Investisseurs'] },
    { title: 'Applications', links: ['Portfolio', 'Nouvelles sorties', 'À venir', 'Technologies'] },
    { title: 'Ressources', links: ['Blog', 'Documentation', 'Tutoriels', 'Support'] },
    { title: 'Mentions légales', links: ['Conditions d\'utilisation', 'Politique de confidentialité', 'Cookies', 'RGPD'] },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-200 pt-16 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center mb-4"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">A</div>
              <span className="ml-2 text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">AppLaunch</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-gray-400 mb-6"
            >
              Nous développons des applications mobiles simples et utiles qui résolvent des problèmes quotidiens.
            </motion.p>

            {/* Réseaux sociaux */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`text-gray-400 transition-colors ${social.color}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Liens du footer */}
          {footerLinks.map((category, categoryIndex) => (
            <div key={categoryIndex} className="lg:col-span-1">
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
                viewport={{ once: true }}
                className="text-lg font-semibold mb-4 text-white"
              >
                {category.title}
              </motion.h4>
              <ul className="space-y-2">
                {category.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * linkIndex + 0.2 * categoryIndex }}
                    viewport={{ once: true }}
                  >
                    <a
                      href="#"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Ligne de séparation */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="w-full h-px bg-gray-700 my-8"
        ></motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm"
        >
          <p>© {new Date().getFullYear()} AppLaunch. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
