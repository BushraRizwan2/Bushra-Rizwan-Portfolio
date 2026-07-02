import React, { useState, useEffect, useRef } from 'react';
import { useAdmin } from '../AdminContext';
import { Experience } from '../types';
import EditableList from './EditableList';
import IconMap from './IconMap';
import { nanoid } from 'https://esm.sh/nanoid';
import EditableImage from './EditableImage';

const ChevronIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <svg className={`w-6 h-6 text-cyan-500 dark:text-cyan-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const TimelineItem: React.FC<{ job: Experience; index: number; isLeft: boolean; onUpdate: (id: string, field: keyof Experience, value: any) => void; onUpdateDesc: (jobId: string, descIndex: number, value: string) => void; onAddDesc: (jobId: string) => void; onDeleteDesc: (jobId: string, descIndex: number) => void; isEditing: boolean }> = ({ job, index, isLeft, onUpdate, onUpdateDesc, onAddDesc, onDeleteDesc, isEditing }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const itemRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.1 });

        if (itemRef.current) observer.observe(itemRef.current);
        return () => { if (itemRef.current) observer.unobserve(itemRef.current); };
    }, []);

    const timelineItemClasses = `mb-8 flex justify-between items-center w-full transform transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${isLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'}`;
    const cardId = `job-details-${job.id}`;
    
    const logoSrc = job.logo as string;
    const isInternalIcon = typeof logoSrc === 'string' && logoSrc.endsWith('Icon');

    return (
        <div ref={itemRef} className={timelineItemClasses}>
            <div className="hidden lg:block w-1/2"></div>
            <div className="hidden lg:flex z-20 items-center justify-center w-12 h-12">
                <div className="w-1 h-1 bg-cyan-500 dark:bg-cyan-400 rounded-full ring-4 ring-cyan-500/30"></div>
            </div>
            <div className={`w-full lg:w-1/2 ${isLeft ? 'lg:pr-8' : 'lg:pl-8'}`}>
                <div className="bg-slate-100 dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200/50 dark:border-slate-700/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-400/10">
                    <button className="group w-full text-left p-3 hover:bg-slate-200/30 dark:hover:bg-slate-700/30 rounded-t-lg transition-colors duration-300" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls={cardId}>
                        <div className="flex items-center gap-4">
                            <EditableImage
                                path={`experience.${index}.logo`}
                                src={!isInternalIcon ? logoSrc : ''}
                                alt={`${job.company} logo`}
                                className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center border-2 border-slate-200 dark:border-slate-600 p-1 transition-transform duration-300 group-hover:scale-105"
                                imageClassName="w-full h-full object-contain rounded-md"
                            >
                                {isInternalIcon && <IconMap iconName={logoSrc} />}
                            </EditableImage>
                            <div className="flex-grow">
                                <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white" contentEditable={isEditing} onBlur={e => onUpdate(job.id, 'company', e.currentTarget.textContent || '')} suppressContentEditableWarning>{job.company}</h3>
                                <p className="text-base md:text-lg font-semibold text-cyan-600 dark:text-cyan-400 mb-1" contentEditable={isEditing} onBlur={e => onUpdate(job.id, 'role', e.currentTarget.textContent || '')} suppressContentEditableWarning>{job.role}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400" contentEditable={isEditing} onBlur={e => onUpdate(job.id, 'duration', e.currentTarget.textContent || '')} suppressContentEditableWarning>{job.duration}</p>
                            </div>
                            <div className="flex-shrink-0 ml-4"> <ChevronIcon isOpen={isOpen} /> </div>
                        </div>
                    </button>
                    <div id={cardId} className={`overflow-hidden transition-max-h duration-500 ease-in-out ${isOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
                        <div className="px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-700">
                            <ul className="list-disc list-outside ml-5 text-slate-500 dark:text-slate-400 text-sm space-y-2">
                                {job.description.map((desc, i) => (
                                    <li key={i} className="relative group/item" contentEditable={isEditing} onBlur={e => onUpdateDesc(job.id, i, e.currentTarget.textContent || '')} suppressContentEditableWarning>
                                        {desc}
                                        {isEditing && <button onClick={() => onDeleteDesc(job.id, i)} className="absolute right-0 top-0 text-red-500 opacity-0 group-hover/item:opacity-100">&times;</button>}
                                    </li>
                                ))}
                            </ul>
                            {isEditing && <button onClick={() => onAddDesc(job.id)} className="text-sm text-cyan-500 mt-2">Add point</button>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const WorkExperienceSection: React.FC = () => {
    const { siteData, updateList } = useAdmin();
    const { experience } = siteData;

    const handleUpdate = (id: string, field: keyof Experience, value: any) => {
        const newExp = experience.map(job => job.id === id ? { ...job, [field]: value } : job);
        updateList('experience', newExp);
    };
    
    const handleUpdateDesc = (jobId: string, descIndex: number, value: string) => {
        const newExp = experience.map(job => {
            if (job.id === jobId) {
                const newDesc = [...job.description];
                newDesc[descIndex] = value;
                return { ...job, description: newDesc };
            }
            return job;
        });
        updateList('experience', newExp);
    };

    const handleAddDesc = (jobId: string) => {
        const newExp = experience.map(job => job.id === jobId ? { ...job, description: [...job.description, 'New point'] } : job);
        updateList('experience', newExp);
    };

    const onDeleteDesc = (jobId: string, descIndex: number) => {
        const newExp = experience.map(job => {
            if (job.id === jobId) {
                const newDesc = job.description.filter((_, i) => i !== descIndex);
                return { ...job, description: newDesc };
            }
            return job;
        });
        updateList('experience', newExp);
    };
    
    return (
        <section id="experience" className="py-16 sm:py-20 md:py-28 bg-transparent">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-16 text-center uppercase tracking-widest flex items-center justify-center gap-x-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.075c0 1.313-.964 2.505-2.25 2.75h-11.5c-1.286-.245-2.25-1.437-2.25-2.75V14.15M12 7.5h.01M12 3h.01M12 10.5h.01M12 13.5h.01M15 3.75h.01M15 7.5h.01M15 10.5h.01M15 13.5h.01M9 3.75h.01M9 7.5h.01M9 10.5h.01M9 13.5h.01M21 7.5a2.25 2.25 0 0 0-2.25-2.25h-13.5A2.25 2.25 0 0 0 3 7.5v6.75c0 1.24 1.01 2.25 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25V7.5Z" /></svg>
                    <span>Work Experience</span>
                </h2>
                <div className="relative container mx-auto px-0">
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-200 dark:bg-slate-700 rounded-full hidden lg:block"></div>
                     <EditableList<Experience>
                        path="experience"
                        items={experience}
                        newItem={() => ({ id: nanoid(), role: 'New Role', company: 'New Company', duration: 'Present', description: ['New responsibility'], logo: 'FreelanceIcon' })}
                     >
                        {(job, index, isEditing) => (
                             <TimelineItem 
                                job={job}
                                key={job.id}
                                index={index}
                                isLeft={index % 2 !== 0}
                                onUpdate={handleUpdate}
                                onUpdateDesc={handleUpdateDesc}
                                onAddDesc={handleAddDesc}
                                onDeleteDesc={onDeleteDesc}
                                isEditing={isEditing}
                            />
                        )}
                    </EditableList>
                </div>
            </div>
        </section>
    );
};

export default WorkExperienceSection;