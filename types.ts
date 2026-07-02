import React from 'react';

export interface NavLink {
  id: string;
  name: string;
  href: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  href?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string[];
  logo: string | React.ReactNode;
}

export interface EducationItem {
  id: string;
  degree: string;
  university: string;
  duration: string;
  logo?: string | React.ReactNode;
}

export interface ServiceItem {
  id: string;
  name: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: string | React.ReactNode;
  services: ServiceItem[];
}

export interface TrustPoint {
  id: string;
  icon: string | React.ReactNode;
  title: string;
  description: string;
}

export interface SiteData {
  navLogo: string;
  navLinks: NavLink[];
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    mainImage: string;
    card: {
      title: string;
      tech: string[];
      role: string;
    }
  };
  about: {
    title: string;
    mainImage: string;
    p1: string;
    p2: string;
    p3: string;
    education: EducationItem[];
  };
  services: {
    title: string;
    subtitle: string;
    categories: ServiceCategory[];
  };
  whyTrustMe: {
    title: string;
    subtitle: string;
    points: TrustPoint[];
  };
  attributes: {
    technicalSkills: { id: string; name: string }[];
    softSkills: { id: string; name: string }[];
  };
  techStack: {
    tools: { id: string; name: string }[];
    certifications: { id: string; name: string }[];
  };
  experience: Experience[];
  portfolio: PortfolioItem[];
  testimonials: Testimonial[];
  testimonialSection: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    image: string;
  };
  footer: {
    linkedin: string;
    email: string;
    github?: string;
    whatsapp?: string;
    facebook?: string;
    instagram?: string;
  };
  theme: {
    light: {
      background: string;
      primaryFrom: string;
      primaryTo: string;
    },
    dark: {
      background: string;
      primaryFrom: string;
      primaryTo: string;
    }
  }
}