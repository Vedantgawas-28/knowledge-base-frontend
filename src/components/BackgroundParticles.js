import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadAll } from "@tsparticles/all";

function BackgroundParticles() {
  console.log("Particles mounted");

  const [loaded, setLoaded] = useState(false);


  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadAll(engine);
    }).then(() => {
      setLoaded(true);
    });
  }, []);

  if (!loaded) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1   // 👈 VERY IMPORTANT
        },
        background: {
          color: "#0b0f19"
        },
        particles: {
          number: {
            value: 70,
            density: {
              enable: true,
              area: 800
            }
          },
          move: {
            enable: true,
            speed: 1
          },
          size: {
            value: 2
          },
          color: {
            value: "#00eaff"
          },
          links: {
            enable: true,
            distance: 120,
            color: "#00eaff",
            opacity: 0.4
          }
        }
      }}
    />
  );
}

export default BackgroundParticles;
