import React, { useState, useEffect, useCallback } from 'react';
import { useAdmin } from '../AdminContext';
import { Testimonial } from '../types';
import EditableText from './EditableText';
import { nanoid } from 'https://esm.sh/nanoid';

const TestimonialsSection: React.FC = () => {
    const { isLoggedIn, siteData, updateList } = useAdmin();
    const { testimonials, testimonialSection } = siteData;
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = useCallback(() => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, [testimonials.length]);

    const handlePrev = () => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };
    
    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    useEffect(() => {
        if (!isLoggedIn) {
            const interval = setInterval(handleNext, 7000);
            return () => clearInterval(interval);
        }
    }, [handleNext, isLoggedIn]);

    const handleAdd = () => {
        const newTestimonial: Testimonial = {
            id: nanoid(),
            quote: 'Enter a new compelling testimonial quote here.',
            author: 'New Author',
            company: 'Author\'s Company'
        };
        updateList('testimonials', [...testimonials, newTestimonial]);
        setCurrentIndex(testimonials.length);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this testimonial?')) {
            const newTestimonials = testimonials.filter(t => t.id !== id);
            updateList('testimonials', newTestimonials);
            setCurrentIndex(0);
        }
    };
    
    return (
        <section id="testimonials" className="py-16 sm:py-20 md:py-28 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
                <EditableText as="h2" path="testimonialSection.title" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest" />
                <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto mb-8"></div>
                <EditableText as="p" path="testimonialSection.subtitle" className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 mb-16 text-base md:text-lg" />

                {testimonials.length > 0 && (
                    <div className="relative max-w-3xl mx-auto h-[26rem] md:h-[22rem] flex items-center">
                        <button onClick={handlePrev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 sm:-translate-x-12 text-slate-500 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors p-2 z-20 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Previous testimonial">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>

                        <div className="relative w-full h-full overflow-hidden">
                            {testimonials.map((testimonial, index) => {
                                const offset = index - currentIndex;
                                const opacity = offset === 0 ? 1 : 0;
                                const scale = offset === 0 ? 1 : 0.95;
                                const transform = `translateX(${offset * 100}%) scale(${scale})`;
                                
                                return (
                                    <div key={testimonial.id}
                                        className="absolute inset-0 transition-all duration-500 ease-in-out"
                                        style={{ transform, opacity, pointerEvents: offset === 0 ? 'auto' : 'none' }}>
                                        <div className="w-full h-full p-8 flex flex-col justify-center text-center relative overflow-hidden bg-gradient-to-tr from-cyan-500/10 to-teal-500/5 dark:from-cyan-400/10 dark:to-slate-800/80 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-2xl shadow-2xl shadow-slate-300/30 dark:shadow-cyan-900/20">
                                            <svg className="w-32 h-32 md:w-48 md:h-48 text-cyan-500/10 dark:text-cyan-400/5 absolute -top-4 -left-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-9.57v7.214c-3.791 0-5.238 2.45-5.238 5.177h5.238v7.391h-8.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 8.999-9.57v7.214c-3.791 0-5.238 2.45-5.238 5.177h5.238v7.391h-8.999z"/>
                                            </svg>
                                            <div className="relative z-10 flex flex-col justify-between items-center h-full">
                                                <EditableText
                                                    as="p"
                                                    path={`testimonials.${index}.quote`}
                                                    className="text-base md:text-lg italic text-slate-700 dark:text-slate-300 mb-6 flex-grow max-h-[150px] overflow-y-auto"
                                                />
                                                <div className="text-center w-full flex-shrink-0">
                                                    <EditableText
                                                        as="h4"
                                                        path={`testimonials.${index}.author`}
                                                        className="font-bold text-slate-800 dark:text-white text-md"
                                                    />
                                                    <EditableText
                                                        as="p"
                                                        path={`testimonials.${index}.company`}
                                                        className="text-cyan-600 dark:text-cyan-400 text-sm"
                                                    />
                                                </div>
                                            </div>
                                            {isLoggedIn && index === currentIndex && (
                                                <button onClick={() => handleDelete(testimonial.id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs z-20">&times;</button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        
                        <button onClick={handleNext} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 sm:translate-x-12 text-slate-500 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors p-2 z-20 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Next testimonial">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                )}
                
                <div className="flex justify-center mt-8 space-x-3">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`h-2.5 w-2.5 rounded-full ${currentIndex === index ? 'bg-cyan-500 dark:bg-cyan-400 scale-125' : 'bg-slate-300 dark:bg-slate-600'} hover:bg-cyan-400 dark:hover:bg-cyan-300 transition-all duration-300`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        ></button>
                    ))}
                </div>

                {isLoggedIn && (
                    <div className="mt-8">
                        <button onClick={handleAdd} className="bg-cyan-500 text-white font-bold py-2 px-4 rounded hover:bg-cyan-600 transition-colors">Add Testimonial</button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default TestimonialsSection;