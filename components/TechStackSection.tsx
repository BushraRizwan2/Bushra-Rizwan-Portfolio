import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableList from './EditableList';
import { nanoid } from 'https://esm.sh/nanoid';

type SkillItem = { id: string; name: string };

const TechStackSection: React.FC = () => {
  const { isLoggedIn, siteData, updateList } = useAdmin();
  const { techStack } = siteData;

  const handleUpdate = (path: string, items: SkillItem[], id: string, value: string) => {
    const newItems = items.map(item => item.id === id ? { ...item, name: value } : item);
    updateList(path, newItems);
  };

  const renderSkillList = (title: string, path: string, items: SkillItem[]) => (
    <div className="text-left">
      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">{title}</h3>
      <EditableList<SkillItem>
        path={path}
        items={items}
        newItem={() => ({ id: nanoid(), name: "New Item" })}
        className="flex flex-wrap justify-center gap-3"
        itemClassName="relative"
      >
        {(item, _, isEditing) => (
          <span
            className="bg-white dark:bg-slate-900 text-cyan-700 dark:text-cyan-300 font-medium rounded-full border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-cyan-600 dark:hover:text-cyan-200 text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 transform hover:-translate-y-1"
            contentEditable={isEditing}
            onBlur={e => handleUpdate(path, items, item.id, e.currentTarget.textContent || '')}
            suppressContentEditableWarning
          >
            {item.name}
          </span>
        )}
      </EditableList>
    </div>
  );

  return (
    <section id="tech-stack" className="py-16 sm:py-20 md:py-28 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest flex items-center justify-center gap-x-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Tools & Certifications</span>
        </h2>
        <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto mb-16"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 max-w-4xl mx-auto">
          {renderSkillList("Tools Proficiency", "techStack.tools", techStack.tools)}
          {renderSkillList("Certifications", "techStack.certifications", techStack.certifications)}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
