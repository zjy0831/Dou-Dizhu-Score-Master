import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockClients } from '../data';
import { ClientOverview } from './ClientOverview';
import { ClientStatusBadge } from './ClientStatusBadge';
import { RiskConfig } from './RiskConfig';
import { ClientSecurity } from './ClientSecurity';
import { OffboardingDialog } from './OffboardingDialog';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Building2, Globe, Pencil, Plus, LayoutDashboard, FileText, Shield, Users, Briefcase, AlertTriangle, Calculator, MoreHorizontal } from 'lucide-react';
import { ClientRiskConfig } from '../types';
import { useRole } from '@/contexts/RoleContext';
import { ProjectStatusBadge } from '../../projects/components/ProjectStatusBadge';

import { EditClientDialog } from './EditClientDialog';
import { ManageEntitiesDialog } from './ManageEntitiesDialog';
import { ManageAdminDialog } from './ManageAdminDialog';
import { Client } from '../types';

export const ClientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { canManageRisk } = useRole();
  const [client, setClient] = useState(mockClients.find(c => c.id === id));
  const [activeTab, setActiveTab] = useState('overview');
  const [showOffboarding, setShowOffboarding] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isEntityDialogOpen, setIsEntityDialogOpen] = useState(false);
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [isAdminDialogOpen, setIsAdminDialogOpen] = useState(false);

  if (!client) {
    return <div className="p-6">Client not found</div>;
  }

  const handleUpdateClient = (updatedClient: Client) => {
    setClient(updatedClient);
    // In a real app, we would make an API call here. 
    // For now, we update the local state and the mock data if necessary.
    const index = mockClients.findIndex(c => c.id === updatedClient.id);
    if (index !== -1) {
        mockClients[index] = updatedClient;
    }
  };

  const handleUpdateRisk = (newConfig: ClientRiskConfig) => {
    // Supporter cannot update risk config
    if (!canManageRisk) return;
    setClient({ ...client, riskConfig: newConfig });
  };

  const handleSuspend = () => {
    if (!canManageRisk) return;
    if (confirm('Are you sure you want to suspend this client?')) {
      setClient({ ...client, status: 'Suspended' });
    }
  };

  const handleTerminate = () => {
    if (!canManageRisk) return;
    setShowOffboarding(true);
  };

  const handleConfirmTermination = () => {
    setClient({ ...client, status: 'Terminated' });
    setShowOffboarding(false);
  };

  const tabs = [
    'overview',
    'client-info',
    'security',
    'entity',
    'contacts',
    'projects',
    'people',
    'risk'
  ];

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'overview': return <LayoutDashboard className="w-4 h-4 mr-2" />;
      case 'client-info': return <FileText className="w-4 h-4 mr-2" />;
      case 'security': return <Shield className="w-4 h-4 mr-2" />;
      case 'entity': return <Building2 className="w-4 h-4 mr-2" />;
      case 'contacts': return <Users className="w-4 h-4 mr-2" />;
      case 'projects': return <Briefcase className="w-4 h-4 mr-2" />;
      case 'people': return <Users className="w-4 h-4 mr-2" />;
      case 'risk': return <AlertTriangle className="w-4 h-4 mr-2" />;
      default: return null;
    }
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'EOR': return <Briefcase className="h-4 w-4 text-blue-500" />;
      case 'GPO': return <Calculator className="h-4 w-4 text-green-500" />;
      case 'Global Visa': return <Globe className="h-4 w-4 text-purple-500" />;
      case 'Contractor Service': return <Users className="h-4 w-4 text-orange-500" />;
      default: return <Briefcase className="h-4 w-4" />;
    }
  };

  const projectData = React.useMemo(() => {
    if (!client) return [];
    
    // Mock locations for global projects
    const locations = ['China', 'Singapore', 'USA', 'UK', 'Germany', 'Japan', 'Australia', 'Vietnam', 'Thailand', 'France', 'Brazil', 'Canada'];
    
    // Generate deterministic mock data based on client ID
    // Increase count to 8-12 projects to show more variety
    const baseCount = (client.id.charCodeAt(client.id.length - 1) % 5) + 8; 
    
    return Array.from({ length: baseCount }).map((_, i) => {
      const serviceType = client.serviceType[i % client.serviceType.length];
      const location = locations[(i + client.id.length) % locations.length];
      
      return {
        id: `prj-${client.id}-${i}`,
        code: `${client.clientCode}-P${String(i + 1).padStart(3, '0')}`,
        name: `${client.name} ${serviceType} Project ${location}`,
        serviceType,
        location: location,
        entity: client.legalEntities[i % client.legalEntities.length]?.name || `${client.name} ${location} Entity`,
        headcount: Math.floor((i + 1) * 12.5) + 5,
        status: ['Active', 'Active', 'Draft', 'Active', 'Suspended', 'Closing'][i % 6] as any,
        createdAt: new Date(2023, i % 12, (i * 3) % 28 + 1).toISOString().split('T')[0],
        providerEntity: 'Bipo Service Co.'
      };
    });
  }, [client]);

  return (
    <div className="space-y-6 p-6">
      <Button variant="ghost" className="pl-0" onClick={() => navigate('/clients')}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Clients
      </Button>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          {client.logoUrl && (
            <img src={client.logoUrl} alt={client.name} className="h-16 w-16 rounded-full border" />
          )}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{client.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <ClientStatusBadge status={client.status} />
              <span className="text-muted-foreground mx-2">•</span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Globe className="h-3 w-3" /> {client.companyLocation}
              </span>
              <span className="text-muted-foreground mx-2">•</span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Building2 className="h-3 w-3" /> {client.clientCode}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm capitalize
                ${activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'}
              `}
            >
              {getTabIcon(tab)}
              {tab.replace('-', ' ')}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <ClientOverview 
            client={client}
            projects={projectData}
            onEditProfile={() => setIsEditDialogOpen(true)}
            onAddEntity={() => {
              setSelectedEntityId(null);
              setIsEntityDialogOpen(true);
            }}
            onAddAdmin={() => setIsAdminDialogOpen(true)}
          />
        )}

        {activeTab === 'client-info' && (
          <div className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>Basic Info</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setIsEditDialogOpen(true)}>
                  <Pencil className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Full Name</div>
                    <div className="font-medium">{client.fullName}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Display Name</div>
                    <div className="font-medium">{client.name}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Client Code</div>
                    <div className="font-medium">{client.clientCode}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Location</div>
                    <div className="font-medium">{client.companyLocation}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Service Type</div>
                    <div className="font-medium">{client.serviceType.join(', ')}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Company Code (for Sign in)</div>
                    <div className="font-medium">{client.logoUrl || '-'}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'security' && (
          <ClientSecurity 
            config={client.riskConfig} 
            onUpdate={handleUpdateRisk}
          />
        )}

        {activeTab === 'entity' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Legal Entities</CardTitle>
              <Button size="sm" onClick={() => {
                setSelectedEntityId(null);
                setIsEntityDialogOpen(true);
              }}>
                <Plus className="mr-2 h-4 w-4" /> Add Entity
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Entity Name</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Registration No.</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {client.legalEntities.map((le) => (
                    <TableRow key={le.id}>
                      <TableCell className="font-medium">{le.name}</TableCell>
                      <TableCell>{le.country}</TableCell>
                      <TableCell>{le.registrationNumber || '-'}</TableCell>
                      <TableCell>{le.address}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => {
                            setSelectedEntityId(le.id);
                            setIsEntityDialogOpen(true);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
        
        {activeTab === 'contacts' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Client Contacts</CardTitle>
              <Button size="sm" onClick={() => setIsAdminDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Add Contact
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">{client.contactPerson.name}</TableCell>
                    <TableCell>Client Admin</TableCell>
                    <TableCell>{client.contactPerson.email}</TableCell>
                    <TableCell>{client.contactPerson.phone}</TableCell>
                    <TableCell><span className="text-green-600 text-xs font-medium px-2 py-0.5 bg-green-50 rounded-full border border-green-200">Active</span></TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setIsAdminDialogOpen(true)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {activeTab === 'projects' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Client Projects</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" /> New Project
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project Code</TableHead>
                    <TableHead>Project Name</TableHead>
                    <TableHead>Service Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>People Count</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectData.map((project) => (
                    <TableRow key={project.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-medium">{project.code}</TableCell>
                      <TableCell>
                        <span className="text-blue-600 hover:underline font-medium">
                          {project.name}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getServiceIcon(project.serviceType)}
                          <span>{project.serviceType}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Globe className="h-3 w-3 text-muted-foreground" />
                          {project.location}
                        </div>
                      </TableCell>
                      <TableCell>{project.entity}</TableCell>
                      <TableCell>{project.headcount}</TableCell>
                      <TableCell>
                        <ProjectStatusBadge status={project.status} />
                      </TableCell>
                      <TableCell>{project.createdAt}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {projectData.length === 0 && (
                     <TableRow>
                       <TableCell colSpan={9} className="h-24 text-center text-muted-foreground">
                         No projects found for this client.
                       </TableCell>
                     </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {activeTab === 'people' && (
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6 h-[400px] flex items-center justify-center text-muted-foreground">
             People Management View (Placeholder)
           </div>
        )}

        {activeTab === 'risk' && (
          <RiskConfig 
            config={client.riskConfig} 
            onUpdate={handleUpdateRisk}
            onSuspend={handleSuspend}
            onTerminate={handleTerminate}
          />
        )}

      </div>

      <OffboardingDialog 
        open={showOffboarding} 
        onOpenChange={setShowOffboarding}
        onConfirm={handleConfirmTermination}
        clientName={client.name}
      />

      <EditClientDialog 
        client={client} 
        open={isEditDialogOpen} 
        onOpenChange={setIsEditDialogOpen} 
        onSave={handleUpdateClient} 
      />

      <ManageEntitiesDialog 
        client={client} 
        open={isEntityDialogOpen} 
        onOpenChange={setIsEntityDialogOpen} 
        onSave={handleUpdateClient}
        initialEditEntityId={selectedEntityId}
      />

      <ManageAdminDialog 
        client={client} 
        open={isAdminDialogOpen} 
        onOpenChange={setIsAdminDialogOpen} 
        onSave={handleUpdateClient} 
      />
    </div>
  );
};
