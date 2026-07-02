import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableImage from './EditableImage';
import EditableText from './EditableText';
import EditableList from './EditableList';
import type { EducationItem } from '../types';
import { nanoid } from 'https://esm.sh/nanoid';
import IconMap from './IconMap';

const AboutSection: React.FC = () => {
    const { siteData, updateList } = useAdmin();
    const { about } = siteData;

    const handleEducationUpdate = (id: string, field: keyof EducationItem, value: string) => {
        const updatedEducation = about.education.map(edu => 
            edu.id === id ? { ...edu, [field]: value } : edu
        );
        updateList('about.education', updatedEducation);
    };

    return (
        <section id="about" className="py-16 sm:py-20 md:py-28 bg-transparent">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                {/* About Me */}
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                    <div className="w-full md:w-2/5 lg:w-1/3">
                        <EditableImage
                            src={about.mainImage}
                            path="about.mainImage"
                            alt="Bushra Rizwan Portrait"
                            className="rounded-lg shadow-2xl w-full max-w-xs mx-auto"
                            imageClassName="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-x-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                            <EditableText as="h2" path="about.title" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white uppercase tracking-widest" />
                        </div>
                        <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto md:mx-0 my-4"></div>
                        <EditableText as="p" path="about.p1" className="text-slate-600 dark:text-slate-400 mb-4 text-base md:text-lg" />
                        <EditableText as="p" path="about.p2" className="text-slate-600 dark:text-slate-400 mb-4 text-base md:text-lg" />
                        <EditableText as="p" path="about.p3" className="text-slate-600 dark:text-slate-400 text-base md:text-lg" />
                    </div>
                </div>

                {/* Education */}
                <div className="mt-20 md:mt-32">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-16 text-center uppercase tracking-widest flex items-center justify-center gap-x-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-1.07-1.07a9 9 0 0112.728 0l1.07 1.07m-12.728 0l1.07 1.07a9 9 0 0012.728 0l-1.07-1.07" />
                        </svg>
                        <span>Education</span>
                    </h2>
                    <EditableList<EducationItem>
                        path="about.education"
                        items={about.education}
                        newItem={() => ({ id: nanoid(), degree: 'New Degree', university: 'New University', duration: 'Year', logo: 'EducationIcon' })}
                        className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-fr"
                    >
                        {(edu, index, isEditing) => {
                            const logoSrc = edu.logo as string;
                            const isInternalIcon = typeof logoSrc === 'string' && logoSrc.endsWith('Icon');
                            return (
                                <div className="group bg-white dark:bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-200/50 dark:border-slate-800/50 text-left transform transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/30 hover:-translate-y-3 hover:scale-[1.02] flex items-start gap-4">
                                    <EditableImage
                                        path={`about.education.${index}.logo`}
                                        src={!isInternalIcon ? logoSrc : ''}
                                        alt={`${edu.university} logo`}
                                        className="flex-shrink-0 w-16 h-16 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center border-2 border-slate-200 dark:border-slate-600 p-1 transition-transform duration-300 group-hover:scale-105"
                                        imageClassName="w-full h-full object-contain rounded-md"
                                    >
                                        {isInternalIcon && <IconMap iconName={logoSrc} />}
                                    </EditableImage>
                                    <div className="flex-grow">
                                        <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white" contentEditable={isEditing} onBlur={e => handleEducationUpdate(edu.id, 'degree', e.currentTarget.textContent || '')} suppressContentEditableWarning>{edu.degree}</h3>
                                        <p className="text-base md:text-lg font-semibold text-cyan-600 dark:text-cyan-400 mb-1" contentEditable={isEditing} onBlur={e => handleEducationUpdate(edu.id, 'university', e.currentTarget.textContent || '')} suppressContentEditableWarning>{edu.university}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400" contentEditable={isEditing} onBlur={e => handleEducationUpdate(edu.id, 'duration', e.currentTarget.textContent || '')} suppressContentEditableWarning>{edu.duration}</p>
                                    </div>
                                </div>
                            );
                        }}
                    </EditableList>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;