import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableList from './EditableList';
import EditableImage from './EditableImage';
import { PortfolioItem } from '../types';
import { nanoid } from 'https://esm.sh/nanoid';

const ExternalLinkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
    </svg>
);

const PortfolioSection: React.FC = () => {
    const { isLoggedIn, siteData, updateList } = useAdmin();
    const { portfolio } = siteData;

    const handleUpdate = (id: string, field: keyof PortfolioItem, value: string) => {
        const newPortfolio = portfolio.map(item => item.id === id ? { ...item, [field]: value } : item);
        updateList('portfolio', newPortfolio);
    };

    const renderItem = (item: PortfolioItem) => {
        const content = (
            <div className="group relative overflow-hidden rounded-lg shadow-lg h-full">
                <EditableImage
                    src={item.image}
                    path={`portfolio.${portfolio.findIndex(p => p.id === item.id)}.image`}
                    alt={item.title}
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 dark:bg-slate-900/0 group-hover:bg-gradient-to-t from-black/80 via-black/50 to-black/0 transition-all duration-500 flex flex-col justify-end">
                    <div className="text-left text-white p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-8 group-hover:translate-y-0">
                        <h3 className="font-bold text-lg sm:text-xl flex items-center" contentEditable={isLoggedIn} onBlur={e => handleUpdate(item.id, 'title', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                            {item.title}
                        </h3>
                        <p className="text-cyan-400 text-sm" contentEditable={isLoggedIn} onBlur={e => handleUpdate(item.id, 'category', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                            {item.category}
                        </p>
                        {isLoggedIn && (
                            <input 
                                type="text" 
                                value={item.href || ''}
                                onChange={e => handleUpdate(item.id, 'href', e.target.value)}
                                placeholder="Link URL (optional)"
                                className="mt-2 w-full bg-slate-800/50 text-white text-xs p-1 rounded"
                            />
                        )}
                    </div>
                     {item.href && (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-label={`External link for ${item.title}`}>
                            <ExternalLinkIcon />
                        </a>
                    )}
                </div>
            </div>
        );

        if (item.href && !isLoggedIn) {
            return (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {content}
                </a>
            );
        }
        return <div className="h-full">{content}</div>;
    };

    return (
        <section id="portfolio" className="py-16 sm:py-20 md:py-28 bg-transparent">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest flex items-center justify-center gap-x-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.125A2.25 2.25 0 0 1 4.5 4.875h15A2.25 2.25 0 0 1 21.75 7.125v1.562a2.25 2.25 0 0 1-2.25 2.25H4.5A2.25 2.25 0 0 1 2.25 8.688V7.125ZM4.5 13.5h15a2.25 2.25 0 0 1 2.25 2.25v1.562a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V15.75A2.25 2.25 0 0 1 4.5 13.5Z" />
                    </svg>
                    <span>Portfolio</span>
                </h2>
                <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto mb-16"></div>
                 <EditableList<PortfolioItem>
                    path="portfolio"
                    items={portfolio}
                    newItem={() => ({ id: nanoid(), image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=800&auto=format&fit=crop', title: 'New Project', category: 'Category', href: '#' })}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr"
                >
                    {(item) => renderItem(item)}
                </EditableList>
            </div>
        </section>
    );
};

export default PortfolioSection;