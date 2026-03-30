import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { CookingPot, Coffee, Soup, HandPlatter } from 'lucide-react';

interface ProductItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const Products = () => {
  const { t } = useTranslation();

  const products: ProductItem[] = [
    {
      id: 'pans',
      title: t('products.pans.title'),
      description: t('products.pans.description'),
      icon: <CookingPot size={32} />,
    },
    {
      id: 'kettles',
      title: t('products.kettles.title'),
      description: t('products.kettles.description'),
      icon: <Coffee size={32} />,
    },
    {
      id: 'thermoses',
      title: t('products.thermoses.title'),
      description: t('products.thermoses.description'),
      icon: <Soup size={32} />,
    },
    {
      id: 'homeItems',
      title: t('products.homeItems.title'),
      description: t('products.homeItems.description'),
      icon: <HandPlatter size={32} />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="products" className="relative py-20 md:py-32 bg-white">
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
            {t('products.title')}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-px bg-red-400 mx-auto mt-6"
          />
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <Card className="group relative bg-red-50/70 border-red-200 hover:border-red-400 transition-all duration-500 overflow-hidden h-full">
                <CardContent className="p-8 md:p-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-700 mb-6 group-hover:bg-red-200 transition-colors duration-300"
                  >
                    {product.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-semibold text-red-900 mb-4 font-display">
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-red-800/80 text-sm md:text-base leading-relaxed">
                    {product.description}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-100/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
