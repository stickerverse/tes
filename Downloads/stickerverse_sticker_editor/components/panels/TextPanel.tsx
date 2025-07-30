import React from 'react';

export const TextPanel = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Insert Text</h2>

            <div className="space-y-4 p-4 bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <div>
                    <label htmlFor="text-input" className="block text-sm font-medium text-zinc-300 mb-1">Your Text</label>
                    <input 
                        id="text-input"
                        type="text"
                        placeholder="Hello World"
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-400/80 shadow-inner backdrop-blur-sm transition-colors duration-300"
                    />
                </div>
                <div>
                    <label htmlFor="font-select" className="block text-sm font-medium text-zinc-300 mb-1">Font</label>
                    <select id="font-select" className="w-full bg-zinc-800/80 border border-white/10 rounded-lg p-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-400/80 shadow-inner backdrop-blur-sm transition-colors duration-300">
                        <option className="bg-zinc-900">Arial</option>
                        <option className="bg-zinc-900">Helvetica</option>
                        <option className="bg-zinc-900">Lobster</option>
                        <option className="bg-zinc-900">Roboto</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">Color</label>
                    <div className="flex gap-2">
                        {['#FFFFFF', '#000000', '#EF4444', '#3B82F6', '#22C55E'].map((color, i) => (
                           <button 
                                key={color} 
                                style={{ backgroundColor: color }} 
                                className={`w-8 h-8 rounded-full border-2 transition-all duration-200 shadow-md hover:scale-110 ${ i === 3 ? 'ring-2 ring-offset-2 ring-offset-black/20 ring-blue-400 border-transparent' : 'border-transparent hover:border-white/50'}`}
                                aria-label={`Color ${color}`}
                           />
                        ))}
                    </div>
                </div>
            </div>
            <button className="w-full bg-blue-500/80 text-white font-bold py-3 rounded-xl text-md hover:bg-blue-500 transition-all duration-300 shadow-lg shadow-blue-500/30 backdrop-blur-md border border-blue-400/50 hover:shadow-blue-400/40 hover:scale-[1.02]">
                ADD TEXT
            </button>
        </div>
    );
};