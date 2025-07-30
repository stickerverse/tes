import React from 'react';
import { TransformableImage } from './TransformableImage';
import type { Shape } from '../types';

interface PreviewProps {
  selectedImage: string | null;
  setSelectedImage: (image: string | null) => void;
  selectedShape: Shape;
}

interface ViewToggleProps {
    children: React.ReactNode;
    active?: boolean;
    badge?: string;
}

const ViewToggleButton: React.FC<ViewToggleProps> = ({ children, active = false, badge }) => (
    <button className={`relative text-sm font-bold py-2 px-4 rounded-full transition-all duration-300 backdrop-blur-lg border hover:scale-105 hover:-translate-y-0.5
        ${active 
            ? 'bg-blue-500/20 text-white border-blue-400 shadow-lg shadow-blue-500/20' 
            : 'bg-white/5 text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white'
        }`}>
        {children}
        {badge && <span className="absolute -top-1 -right-1 text-xs bg-green-400 text-black font-bold rounded-full px-1.5 py-0.5">{badge}</span>}
    </button>
);


const getShapeClasses = (shapeId: string) => {
    switch (shapeId) {
        case 'circle': return 'rounded-full aspect-square';
        case 'square': return 'rounded-none aspect-square';
        case 'rounded-square': return 'rounded-3xl aspect-square';
        case 'rectangle': return 'rounded-xl aspect-[4/3]';
        case 'oval': return 'rounded-full aspect-[4/3]';
        default: return ''; // For die-cut
    }
}

export const Preview: React.FC<PreviewProps> = ({ selectedImage, setSelectedImage, selectedShape }) => {
  const isDieCut = selectedShape.id === 'die-cut';

  const ShapeContainer: React.FC<{children: React.ReactNode}> = ({ children }) => {
    if (isDieCut) {
        return <>{children}</>;
    }

    return (
      <div 
        className={`relative w-[350px] overflow-hidden flex items-center justify-center transition-all duration-300 ${getShapeClasses(selectedShape.id)}`}
        // This container clips the content (the TransformableImage)
      >
          {children}
          {/* Dashed border to show the shape outline */}
          <div className="absolute inset-0 border-2 border-dashed border-zinc-500/80 pointer-events-none" style={{ borderRadius: 'inherit' }}></div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="relative flex items-center justify-center w-full h-full max-w-4xl max-h-4xl" id="canvas-container">
        {/* Background Glow for Sticker */}
        <div className="absolute w-[60%] h-[60%] bg-blue-500/20 rounded-full blur-3xl animate-pulse -z-10"></div>

         <ShapeContainer>
            {selectedImage ? (
                <TransformableImage 
                    key={selectedImage}
                    src={selectedImage}
                    onDeselect={() => setSelectedImage(null)}
                    isDieCut={isDieCut}
                />
            ) : (
              <div className="text-center text-zinc-400 flex flex-col items-center p-8">
                  <p className="font-semibold text-zinc-500">Upload an image to see it here</p>
              </div>
            )}
        </ShapeContainer>

        {/* Placeholder if no image and it's die-cut */}
        {!selectedImage && isDieCut && (
             <div className="text-center text-zinc-400 flex flex-col items-center">
                <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M85.34 26.5C89.5 34.83 88.5 45.83 83.17 53.67C77.83 61.5 68.67 65.5 59.34 65.17C50 64.83 41.5 60.17 36.17 52.67C30.83 45.17 29.34 35.5 32.34 26.83C35.34 18.17 42.5 11.5 51.17 9.17C60.17 6.83 70.17 8.67 77.17 14.17C84.17 19.67 88.17 28.17 85.34 26.5Z" stroke="#4A5568" strokeWidth="2" strokeMiterlimit="10" strokeDasharray="4 4" opacity="0.5"/>
                    <text x="50" y="45" fontFamily="sans-serif" fontSize="8" fill="#a0aec0" textAnchor="middle" dy=".3em">Upload or Select</text>
                    <text x="50" y="55" fontFamily="sans-serif" fontSize="8" fill="#a0aec0" textAnchor="middle" dy=".3em">an Image</text>
                </svg>
                <p className="mt-4 font-semibold text-zinc-500">Your sticker will appear here</p>
            </div>
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20">
        <div className="flex items-center bg-black/20 backdrop-blur-lg border border-white/10 rounded-full p-1 shadow-lg">
            <ViewToggleButton active>STICKER</ViewToggleButton>
            <ViewToggleButton badge="TRY">BACK PAPER</ViewToggleButton>
        </div>
        <button className="text-zinc-400 hover:text-white text-sm font-semibold transition-transform duration-300 hover:scale-105">Screenshot</button>
      </div>
    </div>
  );
};