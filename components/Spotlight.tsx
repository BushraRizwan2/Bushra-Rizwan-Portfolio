
import React, { useEffect, useRef } from 'react';
import { useTheme } from '../ThemeContext';

const Spotlight: React.FC = () => {
    const spotlightRef = useRef<HTMLDivElement>(null);
    const { theme } = useTheme();

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (spotlightRef.current) {
                // Using requestAnimationFrame to improve performance and avoid layout thrashing.
                window.requestAnimationFrame(() => {
                    spotlightRef.current?.style.setProperty('--x', `${event.clientX}px`);
                    spotlightRef.current?.style.setProperty('--y', `${event.clientY}px`);
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const lightColor = 'rgba(0, 255, 255, 0.2)'; // Strong Aqua Blue for light theme
    const darkColor = 'rgba(255, 255, 224, 0.15)'; // Pale yellow-white for dark theme

    return (
        <div
            ref={spotlightRef}
            className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
            style={{
                // A soft, theme-aware radial gradient that follows the cursor
                background: `radial-gradient(300px circle at var(--x) var(--y), ${theme === 'light' ? lightColor : darkColor}, transparent 80%)`
            }}
        ></div>
    );
};

export default Spotlight;