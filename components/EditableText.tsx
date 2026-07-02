import React, { useRef, useEffect } from 'react';
import { useAdmin } from '../AdminContext';

// Make props generic over the tag name
type EditableTextProps<K extends keyof HTMLElementTagNameMap> = {
  as?: K;
  path: string;
  multiline?: boolean;
} & Omit<React.ComponentPropsWithoutRef<K>, 'children'>;

// Make component generic, default to 'div'
const EditableText = <K extends keyof HTMLElementTagNameMap = 'div'>({
  as,
  path,
  multiline = false,
  ...props
}: EditableTextProps<K>) => {
  const { isLoggedIn, siteData, updateValue } = useAdmin();
  const Component = as || ('div' as K);
  
  const elementRef = useRef<HTMLElementTagNameMap[K]>(null);

  const getValueFromPath = (obj: any, pathStr: string): string => {
    return pathStr.split('.').reduce((acc, part) => acc && acc[part], obj) || '';
  };
  
  const value = getValueFromPath(siteData, path);
  
  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Only update programmatically if the element is not being edited.
    // This prevents the cursor from jumping when siteData is updated from another source.
    if (document.activeElement !== el) {
      const domValue = multiline ? el.innerHTML : el.textContent;
      if (value !== domValue) {
        if (multiline) {
          el.innerHTML = value;
        } else {
          el.textContent = value;
        }
      }
    }
  }, [value, multiline]);

  const handleBlur = (e: React.FocusEvent<HTMLElementTagNameMap[K]>) => {
    const el = elementRef.current;
    if (!el) return;
    
    const newValue = multiline ? el.innerHTML : el.textContent || '';
    if (value !== newValue) {
      updateValue(path, newValue);
    }
    if (props.onBlur) {
      (props.onBlur as React.FocusEventHandler<HTMLElementTagNameMap[K]>)(e);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElementTagNameMap[K]>) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      (e.currentTarget as HTMLElement).blur();
    }
    if (props.onKeyDown) {
        (props.onKeyDown as React.KeyboardEventHandler<HTMLElementTagNameMap[K]>)(e);
    }
  };

  // Using React.createElement and casting props to 'any' is a common workaround
  // for TypeScript's "union type too complex" error in polymorphic components.
  // This approach also fixes a rendering bug where multiline HTML content would
  // flicker on initial render when not logged in.
  const componentProps: any = {
    ...props,
    ref: elementRef,
    contentEditable: isLoggedIn,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    suppressContentEditableWarning: true,
  };

  if (multiline) {
    // For multiline content, we must use dangerouslySetInnerHTML to render HTML tags correctly.
    componentProps.dangerouslySetInnerHTML = { __html: value };
  } else {
    // For single-line content, we pass it as children.
    componentProps.children = value;
  }
  
  return React.createElement(Component, componentProps);
};

export default EditableText;