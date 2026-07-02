import { SiteData } from './types';
import { nanoid } from 'https://esm.sh/nanoid';

// Helper to add unique IDs to array items
const withIds = <T extends {}>(arr: T[], key: string): (T & { id: string })[] => arr.map(item => ({ ...item, id: `${key}-${nanoid(5)}` }));

export const initialData: SiteData = {
  navLogo: "BR",
  navLinks: withIds([
    { name: 'ABOUT & EXPERIENCE', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'WHY TRUST ME', href: '#why-trust-me' },
    { name: 'ATTRIBUTES', href: '#attributes' },
    { name: 'TECH STACK', href: '#tech-stack' },
    { name: 'PORTFOLIO', href: '#portfolio' },
    { name: 'CONTACT', href: '#contact' },
  ], 'navLink'),
  hero: {
    title: "Acquire A Reliable <br class=\"hidden lg:block\" /><span class=\"text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-600\">SQA Engineer</span><br/> Within 24 Hours",
    subtitle: "Ensure your software's reliability with an accomplished SQA Engineer. They fortify your product against defects, safeguarding users' trust and satisfaction.",
    ctaText: "Hire Me",
    mainImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    card: {
      title: "Your Ideal <br/><span class=\"text-teal-500 dark:text-teal-400\">Candidate Profile</span>",
      tech: ["Jira", "Postman", "Selenium"],
      role: "• Fintech Innovator"
    }
  },
  about: {
    title: "About Me",
    mainImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    p1: "With 12 years of extensive experience in the SQA field, I've specialized in ensuring the delivery of high-quality software products by designing & implementing robust testing strategies, test processes, and collaborating closely with cross-functional teams.",
    p2: "I have enormous experience in testing and writing test cases, with a strong focus on Black Box testing. I'm proficient in using tools like Selenium, JIRA, TestNG, and Postman, and I have a solid understanding of Agile and DevOps methodologies.",
    p3: "Over the years, I've successfully led testing teams, optimized QA processes, and contributed to the timely delivery of projects while maintaining high-quality standards. I'm passionate about identifying and resolving bugs early in the development lifecycle, which helps reduce costs and improve customer satisfaction.",
    education: withIds([
      { degree: 'B.E. - Computer and Information Systems', university: 'NEDUET', duration: '2012', logo: 'EducationIcon' },
      { degree: 'B.Sc. - Pre-Engineering', university: 'D.J. Govt. Science College', duration: '2007', logo: 'EducationIcon' }
    ], 'education')
  },
  services: {
    title: "My Quality Assurance Services",
    subtitle: "My full suite of Quality Assurance services is meticulously designed to enhance your software's reliability, performance, and user satisfaction.",
    categories: withIds([
      { title: 'Functional Testing', icon: 'FunctionalTestIcon', services: withIds([{ name: 'Test case design' }, { name: 'Test execution' }, { name: 'Defect tracking' }], 'service') },
      { title: 'Automation Testing', icon: 'AutomationTestIcon', services: withIds([{ name: 'Selenium WebDriver' }, { name: 'Cypress.io' }, { name: 'Playwright' }], 'service') },
      { title: 'Security Testing', icon: 'SecurityTestIcon', services: withIds([{ name: 'Vulnerability Scanning' }, { name: 'Penetration Testing (Basics)' }], 'service') },
      { title: 'Usability Testing', icon: 'UsabilityTestIcon', services: withIds([{ name: 'Heuristic Evaluation' }, { name: 'User Feedback Sessions' }], 'service') },
      { title: 'Performance Testing', icon: 'PerformanceTestIcon', services: withIds([{ name: 'Load Testing (JMeter)' }, { name: 'Stress Testing' }], 'service') },
      { title: 'Regression Testing', icon: 'RegressionTestIcon', services: withIds([{ name: 'Full Regression Suites' }, { name: 'Partial/Targeted Regression' }], 'service') },
      { title: 'Mobile App Testing', icon: 'MobileTestIcon', services: withIds([{ name: 'iOS & Android Platforms' }, { name: 'Emulator & Simulator Testing' }], 'service') }
    ], 'serviceCat')
  },
  whyTrustMe: {
    title: "Why Should You Trust Me?",
    subtitle: "I am your trusted partner in achieving software excellence. With my expertise, meticulous testing, and customized solutions, I ensure your projects meet and surpass quality expectations for lasting success.",
    points: withIds([
      { title: "Technical Prowess", icon: "ProwessIcon", description: "I excel in the latest testing methodologies, ensuring robust, bug-free software for you." },
      { title: "Efficient Collaboration", icon: "CollaborationIcon", description: "I seamlessly integrate my expertise into your team for efficient, collaborative QA processes and faster development cycles." },
      { title: "Cost-Effective Solutions", icon: "CostIcon", description: "I achieve exceptional software quality without breaking your budget, thanks to my flexible and cost-effective approach." },
      { title: "Client-Centric Approach", icon: "ClientCentricIcon", description: "I prioritize your project’s unique needs, delivering tailored solutions that precisely match your quality assurance requirements." },
      { title: "Proven Track Record", icon: "TrackRecordIcon", description: "Benefit from my extensive experience and a track record of delivering high-quality software across various industries." },
      { title: "Reliability and Trust", icon: "ReliabilityIcon", description: "Count on me to enhance your software’s reliability, ensuring your brand’s trustworthiness and customer satisfaction." }
    ], 'trustPoint')
  },
  attributes: {
    technicalSkills: withIds([
      { name: "Web, Mobile, & Desktop App Testing" }, { name: "Database Testing (Firebase, SQL)" }, { name: "Manual & API Testing" }, { name: "Performance Testing" }, { name: "Waterfall & Agile Methodology" }, { name: "Scrum & Kanban Framework" }, { name: "Black Box Testing Techniques" }
    ], 'techSkill'),
    softSkills: withIds([
      { name: "Leadership" }, { name: "Communication" }, { name: "Cross-Functional Team Collaboration" }, { name: "Decisive" }, { name: "Critical Thinking & Problem-Solving" }, { name: "Conflict Resolution" }
    ], 'softSkill')
  },
  techStack: {
    tools: withIds([
      { name: "Jira" }, { name: "Asana" }, { name: "Trello" }, { name: "TestRail" }, { name: "ClickUp" }, { name: "Postman" }, { name: "Swagger" }, { name: "MS TFS" }, { name: "Azure DevOps" }
    ], 'tool'),
    certifications: withIds([
      { name: "ISTQB Certified Tester Foundation Level (CTFL)" }, { name: "TFS Training" }
    ], 'cert')
  },
  experience: withIds([
    { role: 'Lead SQA Engineer', company: 'CodeAutomation AI LLC', duration: 'Feb 2025 - Present', description: ['Leading and coordinating testing efforts with cross-functional teams throughout the SDLC.', 'Designing, developing, and executing comprehensive manual test plans, test cases, and test scripts.'], logo: 'CodeAutomationIcon' },
    { role: 'Project Manager | Senior SQA Engineer', company: 'Freelance', duration: 'April 2019 - December 2024', description: ['Managed projects from client acquisition to final delivery and sign-off.', 'Gathered client requirements, documented BRD/SRS, and developed project plans.'], logo: 'FreelanceIcon' },
    { role: 'Pr. SQA Engineer', company: 'TimeXperts', duration: 'Feb 2016 - Feb 2025', description: ['Gathered and analyzed requirements from clients and user stories.', 'Created test scenarios, test cases, and Requirement Traceability matrices.'], logo: 'https://timexperts.com.pk/wp-content/uploads/2022/10/Picture1-1.png' },
    { role: 'Senior SQA Engineer', company: 'WorkForce Software', duration: 'November 2013 - February 2016', description: ['Developed and executed manual test cases for end-to-end functional and non-functional testing.'], logo: 'https://asset.brandfetch.io/id5n4rA_y4/idbHpyO9pT.svg' },
    { role: 'SQA Engineer-OG II', company: 'United Bank Limited', duration: 'October 2012 - October 2013', description: ['Conducted Manual Functional & Non-Functional Testing.'], logo: 'https://www.ubldirect.com/Images/UBL-Logo-2.png' },
    { role: 'Software Engineer', company: 'BenchMatrix', duration: 'May 2012 - October 2012', description: ['Identified and fixed bugs & errors in applications.'], logo: 'https://www.benchmatrix.com/wp-content/uploads/2020/03/logo.png' }
  ], 'experience'),
  portfolio: withIds([
    { image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=800&auto=format&fit=crop', title: 'Access Control Management System (AMS)', category: 'Financial Application' },
    { image: 'https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?q=80&w=800&auto=format&fit=crop', title: 'Cash Management Disbursement System (CMDS)', category: 'Financial Application' },
    { image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', title: 'Credit Analysis & Reporting System (CARS-ME)', category: 'Financial Application' },
    { image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=800&auto=format&fit=crop', title: 'E-Commerce Platform Performance Audit', category: 'Web Performance' },
    { image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800&auto=format&fit=crop', title: 'Mobile Banking App Usability Testing', category: 'Mobile App Testing' },
    { image: 'https://images.unsplash.com/photo-1587620962725-abab7e551591?q=80&w=800&auto=format&fit=crop', title: 'Automated Regression Suite for HRMS', category: 'Test Automation' },
  ], 'portfolio'),
  testimonials: withIds([
    { quote: 'Bushra\'s methodical approach to testing and her ability to identify critical issues early in the development lifecycle has been invaluable. She is a true asset to any QA team.', author: 'Former Project Manager', company: 'TimeXperts' },
    { quote: 'Her proficiency with tools like JIRA, and a deep understanding of Agile methodologies, ensures a smooth and efficient testing process. Highly collaborative and effective.', author: 'Lead Developer', company: 'WorkForce Software' },
    { quote: 'Working with Bushra was a game-changer for our project. Her attention to detail is unmatched, and she brought a level of professionalism that elevated our entire team\'s performance. The quality of our final product is a direct result of her dedication.', author: 'CTO', company: 'Fintech Startup' },
    { quote: 'I was consistently impressed by Bushra\'s ability to manage complex testing scenarios under tight deadlines. Her communication is clear, her documentation is thorough, and her leadership kept the QA team motivated and on track. I would highly recommend her.', author: 'Head of Engineering', company: 'E-commerce Giant' },
    { quote: 'Bushra is an exceptional QA leader. Her strategic thinking and technical skills were instrumental in launching our flagship product on time and with outstanding quality. A reliable and inspiring professional.', author: 'VP of Product', company: 'Global Tech Inc.' }
  ], 'testimonial'),
  testimonialSection: {
    title: "What My Colleagues Say",
    subtitle: "Discover the impact of my work through the words of those I've collaborated with. Their feedback reflects my commitment to quality, collaboration, and excellence."
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Have a project that needs a meticulous eye for quality? I'm currently available for freelance opportunities and would love to hear about your project. Let's connect!",
    image: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?q=80&w=800&auto=format&fit=crop",
  },
  footer: {
    linkedin: "https://www.linkedin.com/in/bushrarizwan/",
    email: "bushrarizwan2@gmail.com",
    github: "https://github.com/bushrarizwan",
    whatsapp: "https://wa.me/1234567890",
    facebook: "#",
    instagram: "#"
  },
  theme: {
    light: {
      background: '255 255 255',
      primaryFrom: '6 182 212',
      primaryTo: '32 159 174',
    },
    dark: {
      background: '15 23 42',
      primaryFrom: '6 182 212',
      primaryTo: '32 159 174',
    }
  }
};