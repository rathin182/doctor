import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ThreeJSStage } from './ThreeJSStage';
import { LenisProvider } from './LenisProvider';
import { GrainOverlay } from './GrainOverlay';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <LenisProvider>
      <div className="relative min-h-screen">
        <ThreeJSStage />
        <GrainOverlay />
        <Header />
        
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <Footer />
      </div>
    </LenisProvider>
  );
}
