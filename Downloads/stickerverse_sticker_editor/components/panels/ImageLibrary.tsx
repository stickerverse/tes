import React from 'react';

const userImages = [
    'https://i.imgur.com/83u0d6E.png',
    'https://i.imgur.com/vH3vfnS.png',
    'https://i.imgur.com/3dOAmDN.png',
    'https://i.imgur.com/rE2t1gC.png',
];

interface ImageLibraryProps {
    setSelectedImage: (image: string | null) => void;
}

export const ImageLibrary: React.FC<ImageLibraryProps> = ({ setSelectedImage }) => {
    return (
        <div className="space-y-4 mb-6">
            <h2 className="text-lg font-semibold text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Your Library</h2>
            <div className="grid grid-cols-2 gap-4 p-3 bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                {userImages.map((url, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedImage(url)}
                        className="aspect-square bg-white/10 rounded-lg flex items-center justify-center p-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400/80 shadow-md border border-transparent 
                                   hover:scale-105 hover:border-blue-400 hover:bg-blue-500/20"
                        aria-label={`Uploaded Image ${index + 1}`}
                    >
                        <img src={url} alt={`User upload ${index+1}`} className="max-w-full max-h-full object-contain drop-shadow-lg rounded-md"/>
                    </button>
                ))}
            </div>
        </div>
    );
};