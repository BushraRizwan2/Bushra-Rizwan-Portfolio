import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';
import type { SiteData } from './types';
import { initialData } from './data';
import { set, get } from 'https://esm.sh/idb-keyval';

type AdminContextType = {
  isLoggedIn: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  siteData: SiteData;
  updateValue: (path: string, value: any) => void;
  updateList: (path: string, value: any) => void;
  resetData: () => void;
  isLoaded: boolean;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// A performant, immutable update function for nested objects and arrays.
// This avoids deep cloning the entire state object on every change.
const immutableUpdate = (obj: any, path: string, value: any): any => {
    const keys = path.split('.');
    
    // Create a shallow copy of the top-level object/array
    const newObj = Array.isArray(obj) ? [...obj] : { ...obj };
    
    // Pointer to traverse the new object path
    let current = newObj;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        
        // The original value at this level in the path
        const originalValue = current[key];
        
        // Create a shallow copy of the object/array at this level
        const newValue = Array.isArray(originalValue) 
            ? [...originalValue] 
            : { ...(originalValue || {}) };
            
        current[key] = newValue;
        
        // Move the pointer to the newly created copy
        current = newValue;
    }
    
    // Set the final value at the end of the path
    current[keys[keys.length - 1]] = value;
    
    return newObj;
};


export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [siteData, setSiteDataState] = useState<SiteData>(initialData);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const savedData = await get<SiteData>('siteData');
                if (savedData) {
                    setSiteDataState(savedData);
                }
            } catch (error) {
                console.error("Failed to load data from IndexedDB", error);
            } finally {
                setIsLoaded(true);
            }
        };
        loadData();
    }, []);

    const login = (password: string): boolean => {
        if (password === 'Youcandoit') {
            setIsLoggedIn(true);
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsLoggedIn(false);
    };

    const updateValue = (path: string, value: any) => {
      setSiteDataState(currentData => {
          const newData = immutableUpdate(currentData, path, value);
          set('siteData', newData).catch(err => console.error("Failed to save data", err));
          return newData;
      });
    };
    
    const updateList = (path: string, value: any) => {
        updateValue(path, value);
    };

    const resetData = () => {
        if (window.confirm('Are you sure you want to reset all site data? This cannot be undone.')) {
            setSiteDataState(initialData);
            set('siteData', initialData).catch(err => console.error("Failed to reset data", err));
        }
    };

    return (
        <AdminContext.Provider value={{ isLoggedIn, login, logout, siteData, updateValue, updateList, resetData, isLoaded }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = (): AdminContextType => {
    const context = useContext(AdminContext);
    if (context === undefined) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};