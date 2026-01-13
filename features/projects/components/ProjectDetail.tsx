import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProjectStatusBadge } from './ProjectStatusBadge';
import { ArrowLeft, Building, Layers, MapPin, Users, CreditCard, Shield, BarChart, FileText, Settings, LayoutDashboard } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { Project, ProjectStatus } from '../types';
import { mockProjects } from '../data';
import { ProjectOverview } from './ProjectOverview';
import { ProjectPeople } from './ProjectPeople';
import { ProjectDocuments } from './ProjectDocuments';
import { ProjectSettings } from './ProjectSettings';
import { ProjectPayrollInfo } from './ProjectPayrollInfo';
import { ProjectStakeholdersPermission } from './ProjectStakeholdersPermission';
import { ProjectReport } from './ProjectReport';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { role } = useRole();
  
  const [project, setProject] = useState<Project | undefined>(mockProjects.find(p => p.id === id));

  useEffect(() => {
    setProject(mockProjects.find(p => p.id === id));
  }, [id]);

  const [activeTab, setActiveTab] = useState('overview');
  const [peopleFilter, setPeopleFilter] = useState<'all' | 'visa-expiry' | 'contract-renewal'>('all');

  if (!project) {
    return <div className="p-6">Project not found</div>;
  }

  const handleNavigateToPeople = (filter: 'visa-expiry' | 'contract-renewal') => {
    setPeopleFilter(filter);
    setActiveTab('people');
  };

  const handleNavigateToSettings = () => {
    setActiveTab('settings');
  };

  const canEdit = role === 'SD_OC' || role === 'SD_OC_LEADER';

  const handleStatusChange = (newStatus: ProjectStatus) => {
    setProject(prev => prev ? ({ ...prev, status: newStatus }) : undefined);
  };

  const getStatusTransitions = (status: ProjectStatus) => {
    switch (status) {
      case 'Draft': 
        return [{ label: 'Activate', next: 'Active' as ProjectStatus, variant: 'default' as const }];
      case 'Active': 
        return [
          { label: 'Suspend', next: 'Suspended' as ProjectStatus, variant: 'destructive' as const },
          { label: 'Terminate', next: 'Closing' as ProjectStatus, variant: 'outline' as const }
        ];
      case 'Suspended': 
        return [
          { label: 'Reactivate', next: 'Active' as ProjectStatus, variant: 'default' as const },
          { label: 'Terminate', next: 'Closing' as ProjectStatus, variant: 'outline' as const }
        ];
      case 'Closing': 
        return [{ label: 'Archive', next: 'Archived' as ProjectStatus, variant: 'secondary' as const }];
      default: return [];
    }
  };

  const transitions = project ? getStatusTransitions(project.status) : [];

  const tabs = [
    'overview',
    ...(project.serviceType !== 'GPO' ? ['people'] : []),
    'payroll info',
    'stakeholders permission',
    'report',
    'documents',
    'settings'
  ];

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'overview': return <LayoutDashboard className="w-4 h-4 mr-2" />;
      case 'people': return <Users className="w-4 h-4 mr-2" />;
      case 'payroll info': return <CreditCard className="w-4 h-4 mr-2" />;
      case 'stakeholders permission': return <Shield className="w-4 h-4 mr-2" />;
      case 'report': return <BarChart className="w-4 h-4 mr-2" />;
      case 'documents': return <FileText className="w-4 h-4 mr-2" />;
      case 'settings': return <Settings className="w-4 h-4 mr-2" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 p-6 pb-20">
      {/* Header */}
      <div className="flex items-start gap-4">
        <button onClick={() => navigate('/projects')} className="mt-1 p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-slate-500" />
        </button>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-800">{project.name}</h1>
                <ProjectStatusBadge status={project.status} />
              </div>
              
              <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                <span className="flex items-center gap-1.5">
                    <Building size={14} className="text-slate-400" /> 
                    {project.clientName}
                </span>
                <span className="flex items-center gap-1.5">
                    <Layers size={14} className="text-slate-400" /> 
                    {project.serviceType}
                </span>
                {project.serviceType !== 'Contractor Service' && (
                    <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" /> 
                        {project.location.country}
                    </span>
                )}
              </div>
            </div>
            
            <div className="flex gap-2">
                {canEdit && transitions.map(t => (
                    <Button 
                        key={t.next} 
                        variant={t.variant} 
                        size="sm" 
                        onClick={() => handleStatusChange(t.next)}
                    >
                        {t.label}
                    </Button>
                ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize
                    ${activeTab === tab
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'}
                  `}
                >
                  {getTabIcon(tab)}
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="pl-14">
        {activeTab === 'overview' && (
            <ProjectOverview 
              project={project} 
              onNavigateToPeople={handleNavigateToPeople}
              onNavigateToSettings={handleNavigateToSettings}
            />
        )}

        {activeTab === 'people' && project.serviceType !== 'GPO' && (
            <ProjectPeople 
                project={project} 
                initialFilter={peopleFilter}
            />
        )}

        {activeTab === 'payroll info' && (
            <ProjectPayrollInfo project={project} />
        )}

        {activeTab === 'stakeholders permission' && (
            <ProjectStakeholdersPermission project={project} />
        )}

        {activeTab === 'report' && (
            <ProjectReport project={project} />
        )}

        {activeTab === 'documents' && (
            <ProjectDocuments project={project} />
        )}

        {activeTab === 'settings' && (
            <ProjectSettings 
                project={project} 
                setProject={(p) => setProject(p)} 
                canEdit={canEdit}
            />
        )}
      </div>
    </div>
  );
};
