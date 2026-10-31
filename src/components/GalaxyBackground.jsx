import Galaxy from "./Galaxy";
import { useTheme } from "../context/ThemeContext";

// Full-page animated star background. Sits behind everything (z-0),
// never blocks clicks, and switches to dark-ink stars in light mode.
function GalaxyBackground() {
  const { isDark } = useTheme();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Galaxy
        density={1}
        glowIntensity={0.3}
        flareIntensity={1}
        starSpeed={0.5}
        mouseRepulsion
        mouseInteraction
        clickWarp={false}
        starColors={[]}
        hueShift={140}
        saturation={0}
        starSize={1}
        twinkleIntensity={0.3}
        speed={1}
        rotationSpeed={0.1}
        layers={4}
        direction="forward"
        repulsionStrength={2}
        intro
        lightMode={!isDark}
        dpr={1.5}
      />
    </div>
  );
}

export default GalaxyBackground;
