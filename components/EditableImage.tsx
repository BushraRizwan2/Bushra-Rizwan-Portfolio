import React, { useRef, useState } from 'react';
import { useAdmin } from '../AdminContext';

interface EditableImageProps {
  src: string;
  path: string;
  className?: string;
  imageClassName?: string;
  alt: string;
  children?: React.ReactNode;
}

const EditableImage: React.FC<EditableImageProps> = ({ src, path, className = '', imageClassName = '', alt, children }) => {
  const { isLoggedIn, updateValue } = useAdmin();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateValue(path, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={() => isLoggedIn && setIsHovered(true)}
      onMouseLeave={() => isLoggedIn && setIsHovered(false)}
    >
      {src ? <img src={src} alt={alt} className={imageClassName} /> : children}
      {isLoggedIn && isHovered && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm"
          >
            Edit
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};

export default EditableImage;