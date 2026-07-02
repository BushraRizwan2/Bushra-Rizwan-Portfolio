import React, { useState } from 'react';
import { useAdmin } from '../AdminContext';
import IconMap from './IconMap';
import type { ServiceCategory, ServiceItem } from '../types';
import { nanoid } from 'https://esm.sh/nanoid';

const ServicesSection: React.FC = () => {
    const { isLoggedIn, siteData, updateValue, updateList } = useAdmin();
    const { services } = siteData;
    const [activeTab, setActiveTab] = useState(0);

    const handleTabClick = (index: number) => {
        if(activeTab === index) {
            // allow editing title
            return;
        }
        setActiveTab(index);
    };

    const handleAddCategory = () => {
        const newCategory: ServiceCategory = {
            id: nanoid(),
            title: 'New Category',
            icon: 'FunctionalTestIcon',
            services: [{id: nanoid(), name: 'New Service'}],
        };
        updateList('services.categories', [...services.categories, newCategory]);
        setActiveTab(services.categories.length);
    };
    
    const handleDeleteCategory = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this category?')) {
            const newCategories = services.categories.filter(c => c.id !== id);
            updateList('services.categories', newCategories);
            setActiveTab(0);
        }
    };

    const handleUpdateCategory = (id: string, field: 'title' | 'icon', value: string) => {
        const newCategories = services.categories.map(c => c.id === id ? {...c, [field]: value} : c);
        updateList('services.categories', newCategories);
    };

    const handleAddService = (catId: string) => {
        const newCategories = services.categories.map(c => {
            if (c.id === catId) {
                const newService: ServiceItem = { id: nanoid(), name: 'New Service Item' };
                return {...c, services: [...c.services, newService]};
            }
            return c;
        });
        updateList('services.categories', newCategories);
    };
    
    const handleDeleteService = (catId: string, serviceId: string) => {
        const newCategories = services.categories.map(c => {
            if (c.id === catId) {
                const newServices = c.services.filter(s => s.id !== serviceId);
                return {...c, services: newServices};
            }
            return c;
        });
        updateList('services.categories', newCategories);
    };

    const handleUpdateService = (catId: string, serviceId: string, value: string) => {
        const newCategories = services.categories.map(c => {
            if (c.id === catId) {
                const newServices = c.services.map(s => s.id === serviceId ? {...s, name: value} : s);
                return {...c, services: newServices};
            }
            return c;
        });
        updateList('services.categories', newCategories);
    };
    
    const CheckIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 text-cyan-500 dark:text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    );

    const activeCategory = services.categories[activeTab];

    return (
        <section id="services" className="py-16 sm:py-20 md:py-28 bg-transparent text-slate-800 dark:text-white">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest" contentEditable={isLoggedIn} onBlur={e => updateValue('services.title', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                        {services.title}
                    </h2>
                    <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto"></div>
                    <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 mt-6 text-base md:text-lg" contentEditable={isLoggedIn} onBlur={e => updateValue('services.subtitle', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                        {services.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Left: Tabs */}
                    <div className="lg:col-span-4">
                        <div className="flex flex-col space-y-2">
                            {services.categories.map((category, index) => {
                                const isActive = index === activeTab;
                                return (
                                    <div key={category.id} className="relative group/tab">
                                    <button
                                        onClick={() => handleTabClick(index)}
                                        className={`p-4 w-full text-left font-bold text-base flex items-center gap-4 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 focus:ring-cyan-500
                                            ${isActive 
                                                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white' 
                                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'}`
                                        }
                                        style={{
                                            clipPath: isActive 
                                                ? 'polygon(0% 0%, 100% 0, 90% 50%, 100% 100%, 0% 100%)' 
                                                : 'polygon(0% 0%, 95% 0, 100% 50%, 95% 100%, 0% 100%)'
                                        }}
                                    >
                                        <div className={`p-2 rounded-md transition-colors duration-300 ${isActive ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-700'}`}>
                                            <IconMap iconName={category.icon as string} />
                                        </div>
                                        <span contentEditable={isLoggedIn} onBlur={e => handleUpdateCategory(category.id, 'title', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                                            {category.title}
                                        </span>
                                    </button>
                                     {isLoggedIn && (
                                        <button onClick={(e) => handleDeleteCategory(category.id, e)} className="absolute top-1 right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover/tab:opacity-100 transition-opacity z-10 text-xs">&#x2715;</button>
                                     )}
                                     </div>
                                );
                            })}
                             {isLoggedIn && <button onClick={handleAddCategory} className="w-full text-center py-2 bg-slate-200 dark:bg-slate-700 rounded-md mt-2 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Add Category</button>}
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="lg:col-span-8 bg-slate-100 dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 min-h-[300px]">
                        {activeCategory && (
                            <>
                            <h3 className="text-xl md:text-2xl font-bold text-cyan-500 dark:text-cyan-400 mb-6">
                                {activeCategory.title}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                                {activeCategory.services.map((service, index) => (
                                    <div key={service.id} className="flex items-start gap-3 group/service relative">
                                        <CheckIcon />
                                        <span className="text-sm md:text-base text-slate-600 dark:text-slate-300 flex-grow" contentEditable={isLoggedIn} onBlur={e => handleUpdateService(activeCategory.id, service.id, e.currentTarget.textContent || '')} suppressContentEditableWarning>
                                            {service.name}
                                        </span>
                                        {isLoggedIn && (
                                            <button onClick={() => handleDeleteService(activeCategory.id, service.id)} className="text-red-500 opacity-0 group-hover/service:opacity-100 transition-opacity">&#x2715;</button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {isLoggedIn && <button onClick={() => handleAddService(activeCategory.id)} className="mt-6 text-cyan-500 border border-cyan-500 rounded px-3 py-1 text-sm hover:bg-cyan-500/10 transition-colors">Add Service</button>}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
