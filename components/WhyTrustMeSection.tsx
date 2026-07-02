import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableList from './EditableList';
import EditableText from './EditableText';
import type { TrustPoint } from '../types';
import IconMap from './IconMap';
import { nanoid } from 'https://esm.sh/nanoid';

const WhyTrustMeSection: React.FC = () => {
  const { isLoggedIn, siteData, updateValue, updateList } = useAdmin();
  const { whyTrustMe } = siteData;

  const handleUpdatePoint = (id: string, field: 'title' | 'description' | 'icon', value: string) => {
    const newPoints = whyTrustMe.points.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateList('whyTrustMe.points', newPoints);
  };

  return (
    <section id="why-trust-me" className="py-16 sm:py-20 md:py-28 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
        <EditableText
          as="h2"
          path="whyTrustMe.title"
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest"
        />
        <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto mb-8"></div>
        <EditableText
          as="p"
          path="whyTrustMe.subtitle"
          className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 mb-16 text-base md:text-lg"
        />
        <EditableList<TrustPoint>
          path="whyTrustMe.points"
          items={whyTrustMe.points}
          newItem={() => ({
            id: nanoid(),
            icon: 'ProwessIcon',
            title: 'New Key Point',
            description: 'A brief description of this new point.'
          })}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr"
          itemClassName="transform transition-all duration-500 ease-out"
        >
          {(point, index, isEditing) => (
            <div className="group bg-white dark:bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-left transform transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/30 hover:-translate-y-3 hover:scale-[1.02]">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-slate-100 dark:bg-slate-800 p-3 rounded-full transition-all duration-300 group-hover:bg-cyan-100 dark:group-hover:bg-cyan-900 group-hover:scale-110 group-hover:rotate-[-10deg]">
                  <IconMap iconName={point.icon as string} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white mb-2" contentEditable={isEditing} onBlur={e => handleUpdatePoint(point.id, 'title', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                    {point.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-base" contentEditable={isEditing} onBlur={e => handleUpdatePoint(point.id, 'description', e.currentTarget.textContent || '')} suppressContentEditableWarning>
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </EditableList>
      </div>
    </section>
  );
};

export default WhyTrustMeSection;