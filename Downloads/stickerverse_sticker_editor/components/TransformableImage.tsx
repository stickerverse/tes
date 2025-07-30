import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ContextMenu } from './ContextMenu';

interface TransformableImageProps {
  src: string;
  onDeselect: () => void;
  isDieCut: boolean;
}

type Interaction = 'pan' | 'scale' | 'rotate' | null;

export const TransformableImage: React.FC<TransformableImageProps> = ({ src, onDeselect, isDieCut }) => {
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: isDieCut ? 0.5 : 1, rotation: 0 });
  const [interaction, setInteraction] = useState<Interaction>(null);
  
  const imageRef = useRef<HTMLImageElement>(null);
  const startPointRef = useRef({ x: 0, y: 0, transformX: 0, transformY: 0, scale: 0, rotation: 0, angle: 0, dist: 0 });
  
  const handleInteractionStart = (e: React.MouseEvent<HTMLDivElement>, type: Interaction) => {
    e.preventDefault();
    e.stopPropagation();
    setInteraction(type);
    
    const startX = e.clientX;
    const startY = e.clientY;

    if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        startPointRef.current = {
            x: startX,
            y: startY,
            transformX: transform.x,
            transformY: transform.y,
            scale: transform.scale,
            rotation: transform.rotation,
            angle: Math.atan2(startY - centerY, startX - centerX),
            dist: Math.hypot(startX - centerX, startY - centerY),
        };
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleInteractionEnd);
  };
  
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!interaction || !imageRef.current) return;

    const dx = e.clientX - startPointRef.current.x;
    const dy = e.clientY - startPointRef.current.y;

    if (interaction === 'pan') {
      setTransform(prev => ({ ...prev, x: startPointRef.current.transformX + dx, y: startPointRef.current.transformY + dy }));
    } else {
        const rect = imageRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        if (interaction === 'rotate') {
            const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
            const angleDiff = currentAngle - startPointRef.current.angle;
            setTransform(prev => ({ ...prev, rotation: startPointRef.current.rotation + angleDiff * (180 / Math.PI) }));
        }

        if (interaction === 'scale') {
            const currentDist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
            const scaleRatio = currentDist / startPointRef.current.dist;
            setTransform(prev => ({ ...prev, scale: Math.max(0.1, startPointRef.current.scale * scaleRatio) }));
        }
    }
  }, [interaction]);

  const handleInteractionEnd = useCallback(() => {
    setInteraction(null);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleInteractionEnd);
  }, [handleMouseMove]);
  
  useEffect(() => {
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleInteractionEnd);
    };
  }, [handleInteractionEnd, handleMouseMove]);


  return (
    <div
      className="absolute flex items-center justify-center"
      style={{
        width: isDieCut ? 'auto' : '150%', // Allow image to be larger than container
        height: isDieCut ? 'auto' : '150%',
        transform: `translate(${transform.x}px, ${transform.y}px) rotate(${transform.rotation}deg)`,
        cursor: interaction ? 'grabbing' : 'grab',
        userSelect: 'none'
      }}
      onMouseDown={(e) => handleInteractionStart(e, 'pan')}
    >
      <div className="relative" style={{transform: `scale(${transform.scale})`}}>
        <img
          ref={imageRef}
          src={src}
          alt="transformable sticker"
          className="max-w-none max-h-none object-contain drop-shadow-2xl w-[300px] h-auto"
          draggable="false"
        />
        {/* Bounding Box only shown in die-cut mode */}
        {isDieCut && <div className="absolute inset-0 border-2 border-blue-400 border-dashed pointer-events-none"></div> }

        {/* Context Menu */}
        <div 
          className="absolute -top-14 left-1/2 -translate-x-1/2" 
          style={{transform: `translateX(-50%) scale(${1 / transform.scale}) rotate(${-transform.rotation}deg)`}}
          onMouseDown={(e) => e.stopPropagation()}
        >
           <ContextMenu onDelete={onDeselect} onRemoveBg={() => {}}/>
        </div>

        {/* Scale Handle */}
        <div 
          className="absolute -bottom-3 -right-3 w-6 h-6 bg-blue-400 rounded-full border-2 border-zinc-900 cursor-nwse-resize"
          style={{transform: `scale(${1 / transform.scale})`}}
          onMouseDown={(e) => handleInteractionStart(e, 'scale')}
        />

         {/* Rotate Handle */}
         <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-blue-400 pointer-events-none" style={{transform: `scale(${1 / transform.scale})`}}>
              <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full border-2 border-zinc-900 cursor-alias pointer-events-auto"
                  onMouseDown={(e) => handleInteractionStart(e, 'rotate')}
              />
         </div>
       </div>
    </div>
  );
};