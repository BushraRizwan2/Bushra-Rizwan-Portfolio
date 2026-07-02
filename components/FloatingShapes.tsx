
import React, { useRef, useEffect } from 'react';
import { useTheme } from '../ThemeContext';

const FloatingShapes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 1;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
      }

      update() {
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        this.x += this.speedX;
        this.y += this.speedY;
      }

      draw(context: CanvasRenderingContext2D, color: string) {
        context.fillStyle = color;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 9000;
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };
    
    const connect = (context: CanvasRenderingContext2D, color: string) => {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                const distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x))
                              + ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));
                
                const maxDistance = (canvas.width/7) * (canvas.height/7);

                if (distance < maxDistance) {
                    const opacityValue = 1 - (distance / 20000);
                    context.strokeStyle = `rgba(${color}, ${opacityValue * 0.3})`;
                    context.lineWidth = 0.5;
                    context.beginPath();
                    context.moveTo(particles[a].x, particles[a].y);
                    context.lineTo(particles[b].x, particles[b].y);
                    context.stroke();
                }
            }
        }
    };

    const animate = () => {
      const particleColor = theme === 'dark' ? '100, 116, 139' : '156, 163, 175'; // slate-500 dark, slate-400 light
      const lineColor = theme === 'dark' ? '34, 211, 238' : '6, 182, 212'; // cyan-400 dark, cyan-500 light

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw(ctx, `rgba(${particleColor}, 0.6)`);
      });
      connect(ctx, lineColor);

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    init();
    animate();

    const handleResize = () => {
        resizeCanvas();
        init();
    }

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    ></canvas>
  );
};

export default FloatingShapes;