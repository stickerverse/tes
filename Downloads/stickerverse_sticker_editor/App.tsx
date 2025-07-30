import React, { useState, useEffect } from 'react';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { MATERIALS, SHAPES } from './constants';
import type { Material, EditorTabId, Shape, ShapeId } from './types';

export default function App() {
  const [width, setWidth] = useState<number>(4);
  const [height, setHeight] = useState<number>(4);
  const [quantity, setQuantity] = useState<number>(66);
  const [comment, setComment] = useState<string>('');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('glitter');
  const [activeTab, setActiveTab] = useState<EditorTabId>('material');
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedShapeId, setSelectedShapeId] = useState<ShapeId>('die-cut');


  const selectedMaterial = MATERIALS.find(m => m.id === selectedMaterialId) as Material;
  const selectedShape = SHAPES.find(s => s.id === selectedShapeId) as Shape;

  useEffect(() => {
    if (selectedMaterial) {
      const newTotal = selectedMaterial.pricePerUnit * quantity;
      setTotalPrice(newTotal);
    }
  }, [selectedMaterial, quantity]);

  return (
    <div className="relative flex h-screen bg-transparent isolate">
      <Preview 
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        selectedShape={selectedShape}
      />
      <Editor
        width={width}
        setWidth={setWidth}
        height={height}
        setHeight={setHeight}
        quantity={quantity}
        setQuantity={setQuantity}
        comment={comment}
        setComment={setComment}
        materials={MATERIALS}
        selectedMaterial={selectedMaterial}
        setSelectedMaterialId={setSelectedMaterialId}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalPrice={totalPrice}
        setSelectedImage={setSelectedImage}
        shapes={SHAPES}
        selectedShape={selectedShape}
        setSelectedShapeId={setSelectedShapeId}
      />
    </div>
  );
}