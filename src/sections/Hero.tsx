import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Phone } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { useIsMobile } from '@/hooks/use-mobile';

const Hero = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 10 : 70]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 8 : 36]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPrimarySection = () => {
    const target = document.querySelector('#products') ? '#products' : '#branches';
    scrollToSection(target);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-rose-50 via-white to-red-50"
    >
      {/* Background Pattern */}
      <motion.div className="absolute inset-0 opacity-10" style={{ y: shouldReduceMotion ? 0 : parallaxY }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(220,38,38,0.25) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-red-100/40" />
      {!isMobile && !shouldReduceMotion && (
        <>
          <motion.div
            animate={{ y: [0, -16, 0], x: [0, 10, 0], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[8%] top-[18%] hidden h-20 w-20 rounded-full bg-red-300/30 blur-sm xl:block"
          />
          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -12, 0], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[10%] top-[28%] hidden h-24 w-24 rounded-full bg-red-400/20 blur-sm xl:block"
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 xl:px-20 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          {/* Main Logo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: shouldReduceMotion ? 0 : logoY }}
            className="mb-6 will-change-transform"
          >
            <BrandLogo variant="stacked" />
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-px bg-red-400 mx-auto mb-8"
          />

          {/* Subtitle */}
          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl md:text-2xl text-red-800/80 font-light tracking-wide mb-12 max-w-2xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p> */}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              onClick={scrollToPrimarySection}
              whileHover={{ scale: 1.02, backgroundColor: '#b91c1c', color: '#fff' }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-medium rounded-full transition-all duration-300 shadow-sm"
            >
              {t('hero.viewCollection')}
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('#contact')}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(239,68,68,0.12)' }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-2 px-8 py-4 border border-red-300 text-red-900 font-medium rounded-full transition-all duration-300 hover:border-red-500"
            >
              {t('hero.contactUs')}
              <Phone size={18} />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-red-300 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 bg-red-500/80 rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
