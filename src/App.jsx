import React, { useState, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import SolarSystem from '@/components/SolarSystem';
import InfoPanel from '@/components/InfoPanel';
import { celestialData } from '@/data/planets';

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(celestialData.sun);

  return (
    <div className="w-screen h-screen bg-black">
      <Helmet>
        <title>Solar System Explorer - สำรวจจักรวาล</title>
        <meta name="description" content="เดินทางสู่ห้วงอวกาศและสำรวจระบบสุริยะของเราในรูปแบบ 3 มิติแบบอินเทอร์แอคทีฟ" />
      </Helmet>
      
      <Canvas camera={{ position: [0, 20, 150], fov: 45 }}>
        <Suspense fallback={null}>
          <SolarSystem onSelectPlanet={setSelectedPlanet} />
        </Suspense>
      </Canvas>

      <InfoPanel planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
      
      <Loader 
        containerStyles={{ background: 'rgba(0,0,0,0.9)' }}
        innerStyles={{ width: '200px', background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '0.5rem' }}
        barStyles={{ height: '10px', background: '#0ea5e9' }}
        dataStyles={{ color: 'white', fontSize: '16px' }}
      />
    </div>
  );
}

export default App;