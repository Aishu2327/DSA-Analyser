// src/components/ParticlesBackground.jsx
import { useEffect, useCallback } from "react";
import { useState } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  // initialize tsparticles engine
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine); // this loads all the features
    setInit(true);
  }, []);

  // you don’t have to handle load manually
  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: { color: { value: "transparent" } },
        particles: {
          number: { value: 80, density: { enable: true, area: 800 } },
          color: { value: "#00ffcc" },
          opacity: {
            value: 0.3,
            random: true,
            anim: { enable: true, speed: 0.5, opacity_min: 0.1, sync: false },
          },
          size: { value: 2, random: true },
          move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            outModes: { default: "out" },
          },
          links: {
            enable: true,
            distance: 150,
            color: "#00ffcc",
            opacity: 0.2,
            width: 1,
          },
        },
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 100 } },
        },
        detectRetina: true,
      }}
    />
  );
};

export default ParticlesBackground;
