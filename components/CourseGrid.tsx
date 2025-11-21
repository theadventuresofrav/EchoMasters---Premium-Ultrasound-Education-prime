
import React from 'react';
import CourseModule from './CourseModule';
import { DemoModuleId } from '../types';
import { COURSE_MODULES } from '../constants';

interface CourseGridProps {
  onModuleClick: (moduleId: DemoModuleId) => void;
}

const CourseGrid: React.FC<CourseGridProps> = ({ onModuleClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8 px-[5%] max-w-7xl mx-auto">
      {COURSE_MODULES.map(module => (
        <CourseModule
          key={module.id}
          id={module.id}
          badge={module.badge}
          icon={module.icon}
          title={module.title}
          description={module.description}
          features={module.features}
          onClick={onModuleClick}
        />
      ))}
    </div>
  );
};

export default CourseGrid;
