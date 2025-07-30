import React from 'react';

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-zinc-400 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

export const UploadPanel = () => {
    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Upload Your File</h2>
            <div 
                className="group relative bg-white/5 border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 hover:bg-blue-500/10 transition-all duration-300 backdrop-blur-sm shadow-lg"
                style={{
                    boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.4)'
                }}
            >
                <UploadIcon />
                <p className="mt-4 font-semibold text-white">Drag & drop to upload</p>
                <p className="text-sm text-zinc-400">or browse</p>
                <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" aria-label="Upload file"/>
            </div>
            <div className="text-xs text-zinc-500 text-center">
                <p>Supported formats: JPG, PNG, GIF, SVG</p>
                <p>Max file size: 10MB</p>
            </div>
        </div>
    );
};