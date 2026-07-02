import React from 'react';
import { useAdmin } from '../AdminContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';


const ContactSection: React.FC = () => {
  const { siteData } = useAdmin();
  const { contact } = siteData;

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="text-center">
          <div className="flex items-center justify-center gap-x-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-9 h-9 text-cyan-500 dark:text-cyan-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
             <EditableText as="h2" path="contact.title" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white uppercase tracking-widest" />
          </div>
          <div className="w-24 h-1 bg-cyan-500 dark:bg-cyan-400 mx-auto my-4"></div>
          <EditableText as="p" path="contact.subtitle" className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 mb-10 text-base md:text-lg" />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="w-full">
            <EditableImage 
              src={contact.image}
              path="contact.image"
              alt="Laptop showing a contact us form." 
              className="w-full h-auto object-cover rounded-2xl shadow-xl aspect-square lg:aspect-[4/3]"
              imageClassName="w-full h-full object-cover rounded-2xl"
            />
          </div>
          
          {/* Form Column */}
          <form 
            action="https://formsubmit.co/bushrarizwan2@gmail.com" 
            method="POST" 
            className="w-full text-left"
          >
             {/* Settings for formsubmit.co */}
            <input type="hidden" name="_subject" value="New Submission from your Portfolio!" />
            <input type="hidden" name="_captcha" value="false" />
            
            <div className="mb-4">
              <label htmlFor="name" className="block text-slate-700 dark:text-slate-300 mb-2 font-semibold">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-slate-700 dark:text-slate-300 mb-2 font-semibold">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-slate-700 dark:text-slate-300 mb-2 font-semibold">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500 transition"
                required
              ></textarea>
            </div>
            <div className="text-center lg:text-left">
              <button type="submit" className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity duration-300">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;