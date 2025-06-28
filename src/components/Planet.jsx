import React, { useRef, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three/src/loaders/TextureLoader';
import { Sphere, Torus } from '@react-three/drei';

const Planet = ({ data, onSelect }) => {
  const {
    textureUrl,
    size,
    orbitalRadius,
    orbitalSpeed,
    rotationSpeed,
    isStar = false,
  } = data;

  const meshRef = useRef();
  const orbitRef = useRef();
  const [hovered, setHovered] = useState(false);

  const texture = useLoader(TextureLoader, textureUrl);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
      if (orbitalRadius > 0) {
        const angle = clock.getElapsedTime() * orbitalSpeed;
        meshRef.current.position.x = Math.cos(angle) * orbitalRadius;
        meshRef.current.position.z = Math.sin(angle) * orbitalRadius;
      }
    }
  });

  return (
    <group>
      {!isStar && orbitalRadius > 0 && (
        <Torus ref={orbitRef} args={[orbitalRadius, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#334155" transparent opacity={0.5} />
        </Torus>
      )}
      <group ref={meshRef}>
        <Sphere
          args={[size, 32, 32]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          {isStar ? (
            <meshStandardMaterial map={texture} emissive={0xffff00} emissiveIntensity={2} toneMapped={false} />
          ) : (
            <meshStandardMaterial map={texture} metalness={0.2} roughness={0.7} />
          )}
        </Sphere>
        {isStar && <pointLight castShadow intensity={1000} distance={1000} />}
      </group>
    </group>
  );
};

export default Planet;