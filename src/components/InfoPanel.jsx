import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { X } from 'lucide-react';

const InfoPanel = ({ planet, onClose }) => {
  const renderPlanetImage = () => {
    if (!planet) return null;
    const commonClasses = "w-full h-full object-cover";
    const altText = `Image of ${planet.name}`;

    switch (planet.id) {
      case 'sun':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1630148180214-417337ce9652" />;
      case 'mercury':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1606240763397-72417fa8ab49" />;
      case 'venus':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1476156938231-df096cd19d20" />;
      case 'earth':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1643330683233-ff2ac89b002c" />;
      case 'mars':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1579527776980-e58fcbd7ec5d" />;
      case 'jupiter':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1630839437035-dac17da580d0" />;
      case 'saturn':
        return <img  className={commonClasses} alt={altText} src="https://images.unsplash.com/photo-1695738654978-cca6cbfcb8df" />;
      default:
        return <div className="w-full h-full bg-black" />;
    }
  };

  return (
    <AnimatePresence>
      {planet && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed top-0 right-0 h-full w-full max-w-sm p-4 z-10"
        >
          <Card className="glass-ui h-full flex flex-col shadow-2xl shadow-sky-500/10">
            <CardHeader className="flex-shrink-0">
              <div className="flex justify-between items-center">
                <CardTitle className="text-3xl font-bold text-sky-300">{planet.name}</CardTitle>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              <CardDescription className="text-sky-200/70">{planet.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto space-y-4">
              <div className="w-full h-48 rounded-lg overflow-hidden border-2 border-sky-500/30">
                {renderPlanetImage()}
              </div>
              <div className="space-y-2">
                {planet.facts.map((fact, index) => (
                  <div key={index} className="flex justify-between items-center text-sm p-2 bg-black/20 rounded-md">
                    <span className="text-gray-400">{fact.label}</span>
                    <span className="font-semibold text-white">{fact.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InfoPanel;