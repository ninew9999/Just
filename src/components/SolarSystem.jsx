import React from 'react';
import { Stars, OrbitControls } from '@react-three/drei';
import Planet from '@/components/Planet';
import { celestialData } from '@/data/planets';

const SolarSystem = ({ onSelectPlanet }) => {
  const planets = Object.values(celestialData);

  return (
    <>
      <ambientLight intensity={0.2} />
      <Stars radius={300} depth={50} count={10000} factor={10} saturation={0} fade speed={1} />
      <OrbitControls enablePan={true} enableZoom={true} minDistance={30} maxDistance={500} />
      
      {planets.map(planet => (
        <Planet 
          key={planet.id} 
          data={planet} 
          onSelect={() => onSelectPlanet(planet)} 
        />
      ))}
    </>
  );
};

export default SolarSystem;