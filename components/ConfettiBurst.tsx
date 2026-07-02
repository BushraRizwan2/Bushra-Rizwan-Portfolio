import React from 'react';

interface ConfettiBurstProps {
  x: number;
  y: number;
}

const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ x, y }) => {
  const PARTICLE_COUNT = 15;
  const particles = Array.from({ length: PARTICLE_COUNT });

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[100]"
      style={{
        transform: `translate(${x}px, ${y}px)`,
      }}
    >
      {particles.map((_, i) => {
        // Distribute particles in a circle
        const angle = (i / PARTICLE_COUNT) * 360;
        // Randomize the distance to create a more natural burst
        const radius = Math.random() * 50 + 50;
        const tx = Math.cos(angle * (Math.PI / 180)) * radius;
        const ty = Math.sin(angle * (Math.PI / 180)) * radius;
        // Randomize animation delay for a staggered effect
        const delay = Math.random() * 200;
        // Randomize color
        const color = `hsl(${Math.random() * 360}, 90%, 65%)`;

        const particleStyle: React.CSSProperties & { '--tx': string; '--ty': string } = {
          width: '8px',
          height: '8px',
          background: color,
          animation: `confetti-burst-anim 700ms ${delay}ms forwards ease-out`,
          // Custom properties for the keyframe animation
          '--tx': `${tx}px`,
          '--ty': `${ty}px`,
        };

        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={particleStyle}
          />
        );
      })}
    </div>
  );
};

export default ConfettiBurst;