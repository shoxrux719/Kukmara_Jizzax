import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, ExternalLink } from 'lucide-react';

interface Branch {
  id: string;
  name: string;
  address: string;
  phones: string[];
  description: string;
  mapUrl: string;
  mapQueryUrl: string;
}

const Branches = () => {
  const { t } = useTranslation();

  const branches: Branch[] = [
    {
      id: 'branch1',
      name: t('branches.branch1.name'),
      address: t('branches.branch1.address'),
      phones: [t('branches.branch1.phone1'), t('branches.branch1.phone2')],
      description: t('branches.branch1.description'),
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d6102.52474954899!2d67.840829!3d40.114156!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDDCsDA2JzUxLjAiTiA2N8KwNTAnMjcuMCJF!5e0!3m2!1sen!2s!4v1774876063931!5m2!1sen!2s',
      mapQueryUrl: 'https://maps.google.com/?q=40.114156,67.840829',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="branches" className="relative py-20 md:py-32 bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(220,38,38,0.18) 1px, transparent 0)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-red-900 font-display tracking-wide">
            {t('branches.title')}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-px bg-red-400 mx-auto mt-6"
          />
        </motion.div>

        {/* Branches Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-8 md:gap-12 max-w-4xl mx-auto"
        >
          {branches.map((branch) => (
            <motion.div key={branch.id} variants={itemVariants}>
              <Card className="group bg-red-50/70 border-red-200 hover:border-red-400 transition-all duration-500 overflow-hidden h-full">
                <CardContent className="p-0">
                  {/* Map */}
                  <div className="relative w-full h-48 md:h-64 bg-red-50">
                    <iframe
                      src={branch.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: 'grayscale(45%) sepia(15%) saturate(95%)' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={branch.name}
                    />
                    {/* Map Overlay */}
                    <div className="absolute inset-0 bg-red-900/10 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    {/* Branch Name */}
                    <h3 className="text-xl md:text-2xl font-semibold text-red-900 mb-4 font-display">
                      {branch.name}
                    </h3>

                    {/* Address */}
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin size={18} className="text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-red-500 text-xs uppercase tracking-wider mb-1">{t('branches.addressLabel')}</p>
                        <p className="text-red-800 text-sm">{branch.address}</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-3 mb-4">
                      <Phone size={18} className="text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-red-500 text-xs uppercase tracking-wider mb-1">{t('branches.phoneLabel')}</p>
                        <div className="space-y-1">
                          {branch.phones.map((phone) => (
                            <a
                              key={phone}
                              href={`tel:${phone.replace(/\s/g, '')}`}
                              className="block text-red-800 text-sm hover:text-red-950 transition-colors"
                            >
                              {phone}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-red-700 text-sm leading-relaxed mb-6">
                      {branch.description}
                    </p>

                    {/* Map Links */}
                    <div className="flex gap-3">
                      <motion.a
                        href={branch.mapQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 hover:text-red-950 text-sm rounded-full transition-all duration-300"
                      >
                        <ExternalLink size={14} />
                        {t('branches.googleMaps')}
                      </motion.a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Branches;
