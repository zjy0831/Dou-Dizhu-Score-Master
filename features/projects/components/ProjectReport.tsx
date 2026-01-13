import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, DollarSign, ShieldCheck } from 'lucide-react';
import { Project } from '../types';

interface ProjectReportProps {
  project: Project;
}

export const ProjectReport: React.FC<ProjectReportProps> = ({ project }) => {
  const reports = [
    {
      title: 'Headcount Report',
      description: 'Monthly personnel changes (Joiners/Leavers)',
      icon: <Users className="h-5 w-5 text-blue-500" />
    },
    {
      title: 'Payroll Report',
      description: 'Cost breakdown, Gross to Net, Variance Analysis',
      icon: <DollarSign className="h-5 w-5 text-green-500" />
    },
    {
      title: 'Compliance Report',
      description: 'Visa/Contract expiry forecast, Document compliance',
      icon: <ShieldCheck className="h-5 w-5 text-orange-500" />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reports.map((report, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
            <div className="p-2 bg-slate-100 rounded-full">
              {report.icon}
            </div>
            <CardTitle className="text-base font-semibold">
              {report.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="mt-2">
              {report.description}
            </CardDescription>
            <Button variant="ghost" size="sm" className="mt-4 w-full justify-start pl-0 hover:pl-2 transition-all">
              View Report →
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
