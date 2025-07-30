import React from 'react';
import type { Material, EditorTabId, Shape, ShapeId } from '../types';
import { EDITOR_TABS } from '../constants';
import { MaterialPanel } from './panels/MaterialPanel';
import { UploadPanel } from './panels/UploadPanel';
import { CutlinePanel } from './panels/CutlinePanel';
import { TextPanel } from './panels/TextPanel';
import { ClipartPanel } from './panels/ClipartPanel';
import { ImageLibrary } from './panels/ImageLibrary';


interface EditorProps {
  width: number;
  setWidth: (val: number) => void;
  height: number;
  setHeight: (val: number) => void;
  quantity: number;
  setQuantity: (val: number) => void;
  comment: string;
  setComment: (val: string) => void;
  materials: Material[];
  selectedMaterial: Material;
  setSelectedMaterialId: (id: string) => void;
  activeTab: EditorTabId;
  setActiveTab: (id: EditorTabId) => void;
  totalPrice: number;
  setSelectedImage: (image: string | null) => void;
  shapes: Shape[];
  selectedShape: Shape;
  setSelectedShapeId: (id: ShapeId) => void;
}

interface NumberInputProps {
    label: string;
    value: number;
    onChange: (val: number) => void;
    unit: string;
}

const NumberInput: React.FC<NumberInputProps> = ({ label, value, onChange, unit }) => (
    <div className="flex-1">
        <label className="text-xs text-zinc-300 mb-1 block">{label}</label>
        <div className="relative">
            <input
                type="number"
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white pr-6 focus:outline-none focus:ring-2 focus:ring-blue-400/80 shadow-inner backdrop-blur-sm transition-colors duration-300"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">{unit}</span>
        </div>
    </div>
);


export const Editor: React.FC<EditorProps> = (props) => {
  const renderActiveTabContent = () => {
    switch (props.activeTab) {
      case 'upload':
        return <UploadPanel />;
      case 'cutline':
        return (
          <CutlinePanel 
            shapes={props.shapes}
            selectedShape={props.selectedShape}
            setSelectedShapeId={props.setSelectedShapeId}
          />
        );
      case 'material':
        return (
          <MaterialPanel
            materials={props.materials}
            selectedMaterial={props.selectedMaterial}
            setSelectedMaterialId={props.setSelectedMaterialId}
          />
        );
      case 'text':
        return <TextPanel />;
      case 'cliparts':
        return <ClipartPanel />;
      default:
        return null;
    }
  };

  return (
    <div className="w-[450px] bg-black/20 backdrop-blur-2xl border-l border-white/5 h-full flex shadow-2xl">
      <div className="flex-1 flex flex-col p-6 overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Die Cut Sticker</h1>
          <button className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
            CLOSE
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="mb-8">
            {renderActiveTabContent()}
          </div>
            
            {props.activeTab === 'upload' ? (
              <ImageLibrary setSelectedImage={props.setSelectedImage} />
            ) : (
              <>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl mb-6 shadow-lg backdrop-blur-sm">
                    <div className="flex gap-4">
                        <NumberInput label="Width" value={props.width} onChange={props.setWidth} unit='"' />
                        <NumberInput label="Height" value={props.height} onChange={props.setHeight} unit='"' />
                        <NumberInput label="Quantity" value={props.quantity} onChange={props.setQuantity} unit='' />
                    </div>
                </div>
              </>
            )}
            
            {props.activeTab !== 'upload' && (
                <div className="mb-6">
                    <label className="text-xs text-zinc-300 mb-1 block">Comment</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={props.comment}
                            onChange={(e) => props.setComment(e.target.value)}
                            placeholder="Instructions about your or..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-400/80 shadow-inner backdrop-blur-sm transition-colors duration-300"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
            )}


            <div className="bg-black/20 p-4 rounded-xl mt-auto shadow-xl backdrop-blur-lg border border-white/10">
                <div className="flex justify-between items-center text-zinc-300 mb-2">
                    <span>{props.selectedMaterial.name}</span>
                    <span>${(props.selectedMaterial.pricePerUnit * props.quantity).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-white font-bold text-xl">
                    <span>Total amount</span>
                    <span>${props.totalPrice.toFixed(2)}</span>
                </div>
            </div>
        </div>

        <div className="mt-6">
          <button type="button" className="btn">
            <strong>ADD TO CART</strong>
            <div id="container-stars">
              <div id="stars"></div>
            </div>

            <div id="glow">
              <div className="circle"></div>
              <div className="circle"></div>
            </div>
          </button>
        </div>
      </div>
      
      <div className="w-24 bg-black/10 backdrop-blur-2xl border-l border-white/5 flex flex-col items-center py-4 space-y-2">
        {EDITOR_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => props.setActiveTab(tab.id)}
            aria-label={tab.label}
            className={`relative flex flex-col items-center justify-center w-20 h-20 rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 backdrop-blur-md border hover:scale-105 ${
              props.activeTab === tab.id
                ? 'bg-blue-500/10 text-white border-blue-400/80'
                : 'bg-white/5 text-zinc-400 border-transparent hover:bg-white/10 hover:text-white'
            }`}
          >
            <div
              className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-blue-400 rounded-r-full transition-all duration-300 shadow-lg shadow-blue-500/50 ${
                props.activeTab === tab.id ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
              }`}
              aria-hidden="true"
            />
            {tab.icon}
            <span className="text-xs mt-2 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};