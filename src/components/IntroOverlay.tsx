import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';

type IntroOverlayProps = {
  isVisible: boolean;
  isMobile: boolean;
  onComplete: () => void;
};

const IntroOverlay = ({ isVisible, isMobile, onComplete }: IntroOverlayProps) => {
  const introDuration = isMobile ? 1400 : 2400;

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const timeout = window.setTimeout(onComplete, introDuration);
    return () => window.clearTimeout(timeout);
  }, [introDuration, isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#2b0006]"
        >
          <motion.div
            initial={{ opacity: 0.75 }}
            animate={{
              opacity: [0.75, 1, 0.85],
              scale: [1, 1.06, 1.03],
            }}
            transition={{ duration: introDuration / 1000, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(248,113,113,0.48),transparent_55%),radial-gradient(circle_at_22%_80%,rgba(185,28,28,0.55),transparent_45%),radial-gradient(circle_at_80%_15%,rgba(127,29,29,0.65),transparent_40%)]"
          />

          {!isMobile && (
            <>
              <motion.div
                initial={{ scale: 0.6, opacity: 0.2 }}
                animate={{ scale: [0.68, 1.1, 1.3], opacity: [0.16, 0.25, 0] }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
                className="absolute h-72 w-72 rounded-full border border-white/30"
              />
              <motion.div
                initial={{ scale: 0.45, opacity: 0.15 }}
                animate={{ scale: [0.56, 0.95, 1.2], opacity: [0.1, 0.22, 0] }}
                transition={{ duration: 1.9, delay: 0.1, ease: 'easeOut' }}
                className="absolute h-[28rem] w-[28rem] rounded-full border border-white/20"
              />
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20, x: 0, scale: 0.7 }}
                  animate={{
                    opacity: [0, 0.96, 0],
                    y: [10, -72 - i * 3],
                    x: [0, (i % 2 === 0 ? 1 : -1) * (18 + i * 2)],
                    scale: [0.55, 1.05, 0.8],
                  }}
                  transition={{
                    duration: 1.15 + i * 0.04,
                    delay: 0.1 + i * 0.04,
                    ease: 'easeOut',
                  }}
                  className="absolute h-1.5 w-1.5 rounded-full bg-white/80"
                  style={{
                    left: `calc(50% + ${(i - 5) * 18}px)`,
                    top: '55%',
                  }}
                />
              ))}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: ['0%', '-100%'] }}
                transition={{ duration: 0.55, delay: 1.75, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/30 to-transparent"
              />
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 0.55, delay: 1.75, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent"
              />
            </>
          )}

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: isMobile ? 0.65 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 transform-gpu"
          >
            <motion.div
              animate={{
                opacity: [0.88, 1, 0.94],
                scale: [0.98, 1.02, 1],
                y: [0, -2, 0],
              }}
              transition={{
                duration: 1,
                ease: 'easeOut',
                times: [0, 0.45, 1],
              }}
              className="rounded-3xl px-8 py-6"
            >
              <BrandLogo
                variant={isMobile ? 'inline' : 'stacked'}
                className="[&_span]:text-white [&_div]:text-white"
              />
            </motion.div>
            {!isMobile && (
              <motion.div
                animate={{
                  opacity: [0.1, 0.32, 0.1],
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-white/10 blur-md"
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroOverlay;
