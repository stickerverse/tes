import React from 'react';

const RemoveBgIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v10H5V5z" />
        <path d="M6 14l4-4 4 4h-3v-3l-1 1-1-1v3H6z" />
        <path d="M12.586 5.586a2 2 0 112.828 2.828l-3 3-1.414-1.414 3-3 .001-.001z" opacity="0.4"/>
    </svg>
);

const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);


interface ContextMenuProps {
  onDelete: () => void;
  onRemoveBg: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ onDelete, onRemoveBg }) => {
  return (
    <div className="flex items-center gap-1 bg-black/20 backdrop-blur-lg border border-white/10 rounded-full p-1 shadow-lg">
      <button 
        onClick={onRemoveBg}
        className="flex items-center gap-2 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 rounded-full px-3 py-1.5 transition-all duration-300"
      >
        <RemoveBgIcon />
        Remove BG
      </button>
      <button 
        onClick={onDelete}
        className="flex items-center gap-2 text-sm font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-transparent hover:border-red-500/20 rounded-full px-3 py-1.5 transition-all duration-300"
      >
        <DeleteIcon />
        Delete
      </button>
    </div>
  );
};