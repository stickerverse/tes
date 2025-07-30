import React from 'react';
import type { Shape, ShapeId } from '../../types';

interface ShapeSelectorProps {
  shapes: Shape[];
  selectedShape: Shape;
  setSelectedShapeId: (id: ShapeId) => void;
}

interface ShapeItemProps {
  shape: Shape;
  isSelected: boolean;
  onSelect: () => void;
}

const ShapeItem: React.FC<ShapeItemProps> = ({ shape, isSelected, onSelect }) => (
  <div 
    onClick={onSelect}
    role="option" 
    aria-selected={isSelected}
    className={`flex-1 flex flex-col items-center justify-center gap-2 p-3 text-sm font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg backdrop-blur-md border hover:scale-[1.03] hover:-translate-y-0.5 cursor-pointer
    ${
        isSelected ? 'bg-blue-500/20 text-white shadow-blue-500/20 border-blue-400' : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border-white/10'
    }`}
  >
    <div className={isSelected ? 'text-blue-300' : 'text-zinc-300'}>
        {shape.icon}
    </div>
    <span className="text-xs">{shape.name}</span>
  </div>
);

export const ShapeSelector: React.FC<ShapeSelectorProps> = ({ shapes, selectedShape, setSelectedShapeId }) => {
  return (
    <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Sticker Shape</h2>
        <div 
          className="relative bg-black/20 p-3 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 shadow-lg"
        >
            <div className="grid grid-cols-3 gap-2">
                {shapes.map((shape) => (
                    <ShapeItem
                        key={shape.id}
                        shape={shape}
                        isSelected={shape.id === selectedShape.id}
                        onSelect={() => setSelectedShapeId(shape.id)}
                    />
                ))}
            </div>
        </div>
    </div>
  );
};