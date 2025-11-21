
import React from 'react';
import { DemoModuleId } from '../types';

interface CourseModuleProps {
  id: DemoModuleId;
  badge: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  onClick: (moduleId: DemoModuleId) => void;
}

const CourseModule: React.FC<CourseModuleProps> = ({ id, badge, icon, title, description, features, onClick }) => {
  return (
    <div
      className="bg-white/5 backdrop-blur-xl rounded-2xl p-10 border border-white/10 transition-all duration-400 ease-in-out cursor-pointer group relative overflow-hidden hover:-translate-y-2 hover:bg-white/[.08] hover:border-yellow-400/30 hover:shadow-2xl hover:shadow-yellow-400/10"
      onClick={() => onClick(id)}
    >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-400"></div>
        <div className="absolute top-6 right-6 bg-yellow-400/20 text-yellow-400 px-4 py-2 rounded-full text-xs font-semibold border border-yellow-400/30">
            {badge}
        </div>
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center mb-6 text-3xl text-black transition-transform duration-400 group-hover:scale-110 group-hover:rotate-6">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4 text-white">{title}</h3>
        <p className="text-white/70 leading-relaxed mb-6">{description}</p>
        <ul className="space-y-2">
            {features.map((feature, index) => (
            <li key={index} className="text-white/60 pl-6 relative before:content-['✦'] before:absolute before:left-0 before:text-yellow-400">
                {feature}
            </li>
            ))}
        </ul>
        {id === 'waves' && (
             <svg className="absolute top-1/2 right-8 -translate-y-1/2 w-24 h-16 opacity-10" viewBox="0 0 100 60">
                <path className="animate-waveMotion" fill="none" stroke="#FFD700" strokeWidth="2" d="M0,30 Q25,10 50,30 T100,30"/>
            </svg>
        )}
    </div>
  );
};

export default CourseModule;
