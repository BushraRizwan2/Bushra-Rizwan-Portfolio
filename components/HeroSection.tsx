import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableImage from './EditableImage';
import EditableText from './EditableText';
import { nanoid } from 'https://esm.sh/nanoid';


const HeroSection: React.FC = () => {
    const { isLoggedIn, siteData, updateList } = useAdmin();
    const { hero } = siteData;

    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetElement = document.getElementById('contact');
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };
    
    const handleUpdateTech = (index: number, value: string) => {
        const newTech = [...hero.card.tech];
        newTech[index] = value;
        updateList('hero.card.tech', newTech);
    };
    
    const handleAddTech = () => {
        updateList('hero.card.tech', [...hero.card.tech, 'New Skill']);
    };
    
    const handleDeleteTech = (index: number) => {
        const newTech = hero.card.tech.filter((_, i) => i !== index);
        updateList('hero.card.tech', newTech);
    }


    const Squiggle = ({ className }: { className?: string }) => (
        <svg viewBox="0 0 81 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M1 14.22C14.286 6.096 35.833-4.68 49.38 5.401c13.547 10.082 23.01 5.34 30.5-2.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    );

    const Diamond = ({ className }: { className?: string }) => (
        <svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M8 0L9.99904 6.00096L16 8L9.99904 9.99904L8 16L6.00096 9.99904L0 8L6.00096 6.00096L8 0Z" />
        </svg>
    );

    return (
        <section id="home" className="relative w-full overflow-hidden bg-transparent">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-center min-h-[calc(100vh-80px)] py-20 md:py-0">

                    {/* Left Column: Text Content */}
                    <div className="text-center md:text-left z-10 order-2 md:order-1">
                        <EditableText 
                            as="h1"
                            path="hero.title"
                            multiline
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight"
                        />
                         <EditableText 
                            as="p"
                            path="hero.subtitle"
                            className="mt-6 max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-300"
                        />
                        <div className="mt-8 flex items-center justify-center md:justify-start">
                             <EditableText
                                as="a"
                                path="hero.ctaText"
                                href="#contact"
                                onClick={handleContactClick}
                                className="w-auto btn-primary text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity duration-300 text-center"
                            />
                        </div>
                    </div>

                    {/* Right Column: Image and Profile Card */}
                    <div className="relative w-full h-full flex items-center justify-center order-1 md:order-2">
                        <div className="absolute z-0 w-full h-full max-w-sm lg:max-w-md">
                            <div className="absolute top-0 -left-4 w-72 h-72 bg-teal-300/50 dark:bg-teal-400/80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                            <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300/50 dark:bg-cyan-400/80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-slate-200/50 dark:bg-slate-800/80 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                        </div>

                        <div className="relative z-10 w-full max-w-sm p-8 group">
                            <div className="relative">
                                <EditableImage 
                                    src={hero.mainImage}
                                    path="hero.mainImage"
                                    className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-200/50 dark:border-slate-800/50 transition-transform duration-500 ease-in-out group-hover:scale-105"
                                    imageClassName="w-full h-full object-cover object-top"
                                    alt="Bushra Rizwan Portrait"
                                />
                        
                                <div className="absolute bottom-0 left-0 transform -translate-x-[30%] translate-y-[30%] w-44 sm:w-48 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-gray-200/50 dark:border-slate-700/50 transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:-translate-x-[35%] group-hover:translate-y-[25%]">
                                    <EditableText
                                        as="h3"
                                        path="hero.card.title"
                                        multiline
                                        className="font-bold text-slate-800 dark:text-white text-sm"
                                    />
                                    <div className="mt-3">
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">• Technologies</p>
                                        <div className="flex flex-wrap gap-2">
                                            {hero.card.tech.map((tech, i) => (
                                                <div key={i} className="group/tech relative">
                                                    <span 
                                                        className="bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 text-xs font-medium px-2 py-1 rounded-md"
                                                        contentEditable={isLoggedIn}
                                                        onBlur={e => handleUpdateTech(i, e.currentTarget.textContent || '')}
                                                        suppressContentEditableWarning
                                                    >
                                                        {tech}
                                                    </span>
                                                    {isLoggedIn && (
                                                        <button 
                                                            onClick={() => handleDeleteTech(i)}
                                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center opacity-0 group-hover/tech:opacity-100 transition-opacity text-xs"
                                                            aria-label="Delete skill"
                                                        >
                                                            &times;
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                             {isLoggedIn && (
                                                <button onClick={handleAddTech} className="text-cyan-500 text-xs bg-slate-200 dark:bg-slate-700 rounded-md px-2 py-1">+</button>
                                            )}
                                        </div>
                                    </div>
                                    <EditableText
                                      as="div"
                                      path="hero.card.role"
                                      className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300"
                                    />
                                </div>
                            </div>
                        </div>

                        <Diamond className="absolute z-20 bottom-10 right-0 w-5 h-5 text-cyan-500/80 dark:text-cyan-300/80" />
                        <Squiggle className="absolute z-20 top-16 -right-4 w-16 text-teal-500 transform rotate-90" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;