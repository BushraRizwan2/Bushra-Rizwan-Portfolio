import React from 'react';
import { useAdmin } from '../AdminContext';

interface EditableListProps<T> {
  path: string;
  items: (T & { id: string })[];
  newItem: () => T & { id: string };
  children: (item: T & { id: string }, index: number, isEditing: boolean) => React.ReactNode;
  className?: string;
  itemClassName?: string;
  addButtonText?: string;
}

const EditableList = <T extends {}>({ path, items, newItem, children, className, itemClassName, addButtonText = 'Add New' }: EditableListProps<T>) => {
  const { isLoggedIn, updateList } = useAdmin();

  const handleAddItem = () => {
    const updatedItems = [...items, newItem()];
    updateList(path, updatedItems);
  };

  const handleDeleteItem = (idToDelete: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
        const updatedItems = items.filter(item => item.id !== idToDelete);
        updateList(path, updatedItems);
    }
  };

  return (
    <div className="relative">
      <div className={className}>
        {items.map((item, index) => (
          <div key={item.id} className={`relative group/list-item ${itemClassName || ''}`}>
            {children(item, index, isLoggedIn)}
            {isLoggedIn && (
              <button 
                onClick={() => handleDeleteItem(item.id)}
                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover/list-item:opacity-100 transition-opacity text-sm z-10"
                aria-label="Delete item"
              >
                &#x2715;
              </button>
            )}
          </div>
        ))}
      </div>
       {isLoggedIn && (
        <div className="text-center mt-4">
            <button 
                onClick={handleAddItem}
                className="bg-cyan-500 text-white font-bold py-2 px-4 rounded hover:bg-cyan-600 transition-colors"
                >
                {addButtonText}
            </button>
        </div>
      )}
    </div>
  );
};

export default EditableList;
