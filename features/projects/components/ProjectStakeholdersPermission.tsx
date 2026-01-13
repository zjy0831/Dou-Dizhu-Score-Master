import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Project } from '../types';

interface ProjectStakeholdersPermissionProps {
  project: Project;
}

export const ProjectStakeholdersPermission: React.FC<ProjectStakeholdersPermissionProps> = ({ project }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stakeholders Permission</CardTitle>
        <CardDescription>
          Manage project stakeholders and their permission configuration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-40 text-slate-500">
          Stakeholders Permission Content Placeholder
        </div>
      </CardContent>
    </Card>
  );
};
