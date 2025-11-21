import React from 'react';
import { useNarrator } from '../utils/audio';

interface DemoWindowProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const DemoWindow: React.FC<DemoWindowProps> = ({ title, onClose, children }) => {
  return (
    <div className="fixed inset-0 bg-black/95 z-[1000] p-4 sm:p-8 flex flex-col animate-fadeIn">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
          {title}
        </h2>
        <button
          className="bg-white/10 border border-white/20 text-white px-6 py-3 rounded-lg cursor-pointer transition-all duration-300 hover:bg-white/20"
          onClick={onClose}
        >
          &times; Close
        </button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-8 pr-2">
        {children}
      </div>
    </div>
  );
};

const DemoSection: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => {
    const { isSpeaking, play } = useNarrator();

    return (
        <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-yellow-400">{title}</h3>
                <button 
                    onClick={() => play(`${title}. ${description}`)}
                    className={`text-xs px-3 py-1 rounded-full border transition-all ${isSpeaking ? 'bg-yellow-400 text-black border-yellow-400 animate-pulse' : 'bg-transparent text-white/50 border-white/20 hover:bg-white/10 hover:text-white'}`}
                >
                    {isSpeaking ? '🔊 Narrating...' : '🔈 Narrate'}
                </button>
            </div>
            <p className="text-white/80 mb-6 max-w-3xl">{description}</p>
            {children}
        </div>
    );
};

const DemoControls: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="flex gap-4 mt-4 flex-wrap">
        {children}
    </div>
);

const ControlButton: React.FC<{onClick: () => void; children: React.ReactNode; secondary?: boolean}> = ({onClick, children, secondary}) => {
    const baseClasses = "px-5 py-2.5 rounded-lg cursor-pointer font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";
    const primaryClasses = "bg-gradient-to-r from-yellow-400 to-orange-400 text-black hover:shadow-lg hover:shadow-yellow-400/20";
    const secondaryClasses = "bg-white/10 text-white border border-white/20 hover:bg-white/20";
    return (
        <button className={`${baseClasses} ${secondary ? secondaryClasses : primaryClasses}`} onClick={onClick}>{children}</button>
    );
};


export { DemoSection, DemoControls, ControlButton };
export default DemoWindow;