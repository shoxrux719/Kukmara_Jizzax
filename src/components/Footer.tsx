import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Instagram } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Footer = () => {
  const { t } = useTranslation();

  const socialLinks = [
    {
      id: 'telegram',
      icon: <MessageCircle size={20} />,
      href: 'https://t.me/kukmarajizzax',
    },
    {
      id: 'instagram',
      icon: <Instagram size={20} />,
      href: 'https://instagram.com/kukmara_jizzax_01',
    },
  ];

  return (
    <footer className="relative bg-white border-t border-red-200">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <div className="mb-4">
                <BrandLogo />
              </div>
              <p className="text-red-700/80 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                {t('footer.description')}
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
            
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center md:text-right"
            >
              <h4 className="text-red-900 font-semibold mb-4">
                {t('contact.title')}
              </h4>
              <div className="flex justify-center md:justify-end gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-700 hover:text-red-900 hover:bg-red-100 hover:border-red-300 transition-all duration-300"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
              <a
                href="tel:+998902645005"
                className="inline-block mt-4 text-red-700 hover:text-red-900 text-sm transition-colors duration-300"
              >
                +998 90 264 50 05
              </a>
              <a
                href="tel:+998945704411"
                className="inline-block mt-2 text-red-700 hover:text-red-900 text-sm transition-colors duration-300"
              >
                +998 94 570 44 11
              </a>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-8 border-t border-red-200"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-red-700 text-sm text-center md:text-left">
                {t('footer.copyright')}
              </p>
              <p className="text-red-500 text-xs tracking-wider">
                | {t('footer.tagline')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
