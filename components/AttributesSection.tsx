import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableList from './EditableList';
import { nanoid } from 'https://esm.sh/nanoid';

type SkillItem = { id: string; name: string };

const AttributesSection: React.FC = () => {
  const { siteData, updateList } = useAdmin();
  const { attributes } = siteData;

  const handleUpdateSkill = (path: string, items: SkillItem[], id: string, value: string) => {
    const newItems = items.map(item => item.id === id ? { ...item, name: value } : item);
    updateList(path, newItems);
  };

  const renderSkillList = (title: string, path: string, items: SkillItem[], itemClassName: string) => (
    <div className="text-left">
      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">{title}</h3>
      <EditableList<SkillItem>
        path={path}
        items={items}
        newItem={() => ({ id: nanoid(), name: "New Skill" })}
        className="flex flex-wrap justify-center gap-x-4 gap-y-6"
        itemClassName="relative"
        addButtonText="Add Skill"
      >
        {(item, _, isEditing) => (
          <span
            className={itemClassName}
            contentEditable={isEditing}
            onBlur={e => handleUpdateSkill(path, items, item.id, e.currentTarget.textContent || '')}
            suppressContentEditableWarning
          >
            {item.name}
          </span>
        )}
      </EditableList>
    </div>
  );
  
  const techSkillClasses = "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium rounded-full border border-slate-200 dark:border-slate-600 transition-all duration-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 transform hover:-translate-y-1";
  const softSkillClasses = "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium rounded-full border border-slate-200 dark:border-slate-600 transition-all duration-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 transform hover:-translate-y-1";

  return (
    <section id="attributes" className="py-16 sm:py-20 md:py-28 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-widest flex items-center justify-center gap-x-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.31h5.518a.562.562 0 01.321.988l-4.204 3.055a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-3.355a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.055a.562.562 0 01.321-.988h5.518a.563.563 0 00.475-.31L11.48 3.5z" />
          </svg>
          <span>Professional and Personal Attributes</span>
        </h2>
        <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto mb-16"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 max-w-6xl mx-auto">
          {renderSkillList("Technical Skills", "attributes.technicalSkills", attributes.technicalSkills, techSkillClasses)}
          {renderSkillList("Soft Skills", "attributes.softSkills", attributes.softSkills, softSkillClasses)}
        </div>
      </div>
    </section>
  );
};

export default AttributesSection;