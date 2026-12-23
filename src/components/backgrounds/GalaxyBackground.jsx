'use client';

import { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import Galaxy from './Galaxy';

export default function GalaxyBackground() {
  const { isDark } = useTheme();
  const [mounted, setMounted] = useState(() => typeof window !== 'undefined');
  const [layers, setLayers] = useState(4);

  // avoids hydration mismatch, theme is only known on the client
  useEffect(() => {
    setMounted(true);
    const updateLayers = () => {
      setLayers(window.innerWidth < 768 ? 3 : 4);
    };
    updateLayers();
    window.addEventListener('resize', updateLayers);
    return () => {
      window.removeEventListener('resize', updateLayers);
    };
  }, []);

  if (!mounted) return null;

  const isLight = !isDark;

  return (
    <div
      className={`fixed inset-0 pointer-events-none transition-colors duration-500 ${
        isLight ? 'bg-white' : 'bg-black'
      }`}
      style={{
        zIndex: 0,
        backgroundColor: isLight ? '#ffffff' : '#000000',
      }}
      aria-hidden="true"
    >
      <Galaxy
        key={isLight ? 'galaxy-light' : 'galaxy-dark'}
        lightMode={isLight}
        backgroundColor={isLight ? '#ffffff' : '#000000'}
        transparent={false}
        density={isLight ? 0.75 : 1}
        glowIntensity={isLight ? 0.2 : 0.12}
        flareIntensity={isLight ? 0.2 : 0.12}
        starSpeed={0.5}
        speed={1}
        layers={layers}
        direction="forward"
        twinkleIntensity={0.3}
        rotationSpeed={0.1}
        saturation={0}
        hueShift={140}
        starSize={isLight ? 0.65 : 0.2}
        starColors={isLight ? ['#0284c7', '#4f46e5', '#0891b2', '#7c3aed'] : []}
        opacity={isLight ? 0.45 : 1}
        mouseInteraction
        mouseRepulsion
        repulsionStrength={2}
        clickWarp
        intro
      />
    </div>
  );
}
