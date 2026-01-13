import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Project } from '../types';

interface ProjectPayrollInfoProps {
  project: Project;
}

export const ProjectPayrollInfo: React.FC<ProjectPayrollInfoProps> = ({ project }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payroll Info</CardTitle>
        <CardDescription>
          Show project related payroll cycle, payday countdown and historical payroll record overview.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-40 text-slate-500">
          Payroll Info Content Placeholder
        </div>
      </CardContent>
    </Card>
  );
};
