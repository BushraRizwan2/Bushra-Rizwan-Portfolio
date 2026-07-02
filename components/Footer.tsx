import React from 'react';
import { useAdmin } from '../AdminContext';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode; 'aria-label': string }> = ({ href, children, 'aria-label': ariaLabel }) => {
  const isExternal = href.startsWith('http');
  return (
    <a 
      href={href} 
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300" 
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
};


const Footer: React.FC = () => {
  const { siteData, isLoggedIn, updateValue } = useAdmin();
  const { linkedin, email, github, whatsapp, facebook, instagram } = siteData.footer;

  return (
    <footer className="bg-transparent py-8 border-t border-slate-200/20 dark:border-slate-700/20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center text-slate-500 dark:text-slate-400">
        <div className="flex justify-center flex-wrap gap-4 mb-4">
          {linkedin && <SocialIcon href={linkedin} aria-label="LinkedIn Profile">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </SocialIcon>}
          {email && <SocialIcon href={`mailto:${email}`} aria-label="Email Bushra Rizwan">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg>
          </SocialIcon>}
          {github && <SocialIcon href={github} aria-label="GitHub Profile">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.492.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg>
          </SocialIcon>}
          {whatsapp && <SocialIcon href={whatsapp} aria-label="WhatsApp">
             <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.92-9.91zM17.53 15.6c-.28-.14-1.65-.81-1.9-0.91s-.44-.14-.62.14-.72.91-.88 1.1s-.33.19-.61.07c-.28-.12-1.18-.44-2.25-1.39s-1.74-2.1-1.95-2.45c-.21-.35-.01-.54.12-.68.12-.12.27-.31.41-.46s.18-.21.27-.35.04-.26-.04-.5s-.62-1.5-.85-2.05c-.23-.55-.47-.48-.62-.48s-.28-.01-.42-.01-.37 0-.56.26-.72.7-.88 1.72-.91 2.01.21 3.25c1.12 1.23 1.95 1.96 2.16 2.1.21.14.34.19.5.06.16-.12.69-.71.81-.85s.23-.21.37-.14.56.26.65.31.14.12.17.02.02-.48-.21-.92z" /></svg>
          </SocialIcon>}
          {facebook && <SocialIcon href={facebook} aria-label="Facebook Profile">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
          </SocialIcon>}
          {instagram && <SocialIcon href={instagram} aria-label="Instagram Profile">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.75-9.25a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" clipRule="evenodd" /></svg>
          </SocialIcon>}
        </div>
         {isLoggedIn && (
            <div className="my-4 space-y-2 text-xs text-left max-w-md mx-auto">
              <p className="text-center font-bold">Edit Footer Links</p>
              <input type="text" value={linkedin} onChange={e => updateValue('footer.linkedin', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="LinkedIn URL" />
              <input type="email" value={email} onChange={e => updateValue('footer.email', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="Email Address" />
              <input type="text" value={github} onChange={e => updateValue('footer.github', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="GitHub URL" />
              <input type="text" value={whatsapp} onChange={e => updateValue('footer.whatsapp', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="WhatsApp URL (e.g. https://wa.me/1...)" />
              <input type="text" value={facebook} onChange={e => updateValue('footer.facebook', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="Facebook URL" />
              <input type="text" value={instagram} onChange={e => updateValue('footer.instagram', e.target.value)} className="w-full p-1 border rounded bg-slate-200 dark:bg-slate-700" placeholder="Instagram URL" />
            </div>
        )}
        <p className="text-sm">&copy; {new Date().getFullYear()} Bushra Rizwan. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;