import React, { useState, useEffect } from 'react';
import { useAdmin } from '../AdminContext';
import type { NavLink } from '../types';
import ThemeToggle from './ThemeToggle';
import { nanoid } from 'https://esm.sh/nanoid';


const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, siteData, updateValue, updateList } = useAdmin();
  const { navLogo, navLinks } = siteData;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const handleUpdateLink = (id: string, field: 'name' | 'href', value: string) => {
    const newLinks = navLinks.map(link => link.id === id ? { ...link, [field]: value } : link);
    updateList('navLinks', newLinks);
  };
  
  const handleAddLink = () => {
    const newLink: NavLink = { id: nanoid(), name: 'New Link', href: '#' };
    updateList('navLinks', [...navLinks, newLink]);
  };
  
  const handleDeleteLink = (id: string) => {
    updateList('navLinks', navLinks.filter(link => link.id !== id));
  };


  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (e.target instanceof HTMLElement && e.target.closest('.admin-controls')) return;
    
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
    
    if (targetElement) {
        const headerOffset = 80; 
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isMenuOpen) setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const headerClasses = `
    fixed top-0 left-0 right-0 z-50 transition-all duration-300
    ${isScrolled || isMenuOpen ? 'bg-white/80 dark:bg-slate-900/80 shadow-lg backdrop-blur-sm' : 'bg-transparent'}
  `;

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-4 flex justify-between items-center">
        <a 
          href="#" 
          onClick={handleHomeClick} 
          className="text-2xl font-bold text-slate-800 dark:text-white tracking-wider"
          contentEditable={isLoggedIn}
          onBlur={e => updateValue('navLogo', e.currentTarget.textContent || '')}
          suppressContentEditableWarning
        >
          {navLogo}
        </a>
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => (
            <div key={link.id} className="group relative">
              <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-xs lg:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300 tracking-widest cursor-pointer px-2 py-1">
                {link.name}
              </a>
              {isLoggedIn && (
                <div className="admin-controls absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-700 p-2 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 w-48 space-y-2">
                    <input type="text" value={link.name} onChange={e => handleUpdateLink(link.id, 'name', e.target.value)} className="w-full text-xs p-1 rounded bg-slate-800 text-white" placeholder="Name" />
                    <input type="text" value={link.href} onChange={e => handleUpdateLink(link.id, 'href', e.target.value)} className="w-full text-xs p-1 rounded bg-slate-800 text-white" placeholder="Href" />
                    <button onClick={() => handleDeleteLink(link.id)} className="text-red-500 text-xs">Delete</button>
                </div>
              )}
            </div>
          ))}
          {isLoggedIn && <button onClick={handleAddLink} className="text-cyan-500 text-2xl ml-2">+</button>}
          <ThemeToggle />
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-800 dark:text-white focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a key={link.id} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300 tracking-widest cursor-pointer">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;