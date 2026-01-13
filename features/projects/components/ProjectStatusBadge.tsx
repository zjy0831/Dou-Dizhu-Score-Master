import React from 'react';
import { ProjectStatus } from '../types';

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

export const ProjectStatusBadge: React.FC<ProjectStatusBadgeProps> = ({ status }) => {
  let colorClass = 'bg-gray-100 text-gray-700 border-gray-200';

  if (status === 'Active') {
    colorClass = 'bg-green-50 text-green-700 border-green-200';
  } else if (status === 'Draft') {
    colorClass = 'bg-blue-50 text-blue-700 border-blue-200';
  } else if (['Suspended', 'Closing'].includes(status)) {
    colorClass = 'bg-red-50 text-red-700 border-red-200';
  }

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {status}
    </span>
  );
};
