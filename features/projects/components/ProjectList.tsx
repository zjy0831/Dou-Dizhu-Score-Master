import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockProjects } from '../data';
import { Project, ProjectStatus, ServiceType } from '../types';
import { 
  Search, 
  Plus, 
  Globe, 
  Building2, 
  MoreHorizontal, 
  FileX, 
  Archive, 
  Play, 
  Pause, 
  Trash2, 
  Edit,
  Briefcase,
  Calculator,
  Users,
  Calendar
} from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { format } from 'date-fns';

import { ProjectStatusBadge } from './ProjectStatusBadge';

// --- Custom Dropdown Component (since Radix is missing) ---
interface ActionMenuProps {
  project: Project;
  onAction: (action: string, project: Project) => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ project, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const actions = useMemo(() => {
    const list = [
      { label: 'View Details', action: 'view', icon: null }
    ];

    if (project.status === 'Draft') {
      list.push({ label: 'Edit', action: 'edit', icon: <Edit className="w-4 h-4 mr-2" /> });
      list.push({ label: 'Activate', action: 'activate', icon: <Play className="w-4 h-4 mr-2" /> });
      list.push({ label: 'Delete', action: 'delete', icon: <Trash2 className="w-4 h-4 mr-2" /> });
    } else if (project.status === 'Active') {
      list.push({ label: 'Suspend', action: 'suspend', icon: <Pause className="w-4 h-4 mr-2" /> });
      list.push({ label: 'Terminate', action: 'terminate', icon: <FileX className="w-4 h-4 mr-2" /> });
    } else if (project.status === 'Suspended') {
      list.push({ label: 'Reactivate', action: 'reactivate', icon: <Play className="w-4 h-4 mr-2" /> });
      list.push({ label: 'Terminate', action: 'terminate', icon: <FileX className="w-4 h-4 mr-2" /> });
    } else if (project.status === 'Closing') {
       // Only allow archive if settled (simulated check)
       list.push({ label: 'Archive', action: 'archive', icon: <Archive className="w-4 h-4 mr-2" /> });
    }

    return list;
  }, [project.status]);

  return (
    <div className="relative" ref={menuRef}>
      <Button variant="ghost" size="icon" className="h-8 w-8 p-0" onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}>
        <span className="sr-only">Open menu</span>
        <MoreHorizontal className="h-4 w-4" />
      </Button>
      {isOpen && (
        <div className="absolute right-0 top-8 z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 text-slate-950 shadow-md animate-in fade-in-80 zoom-in-95">
          {actions.map((item) => (
            <div
              key={item.action}
              className={`relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-slate-100 focus:bg-slate-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${item.action === 'delete' ? 'text-red-600 focus:text-red-600' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onAction(item.action, project);
                setIsOpen(false);
              }}
            >
              {item.icon}
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const ProjectList: React.FC = () => {
  const navigate = useNavigate();
  const { role, isLeader } = useRole();
  const [projects, setProjects] = useState(mockProjects);
  const [searchTerm, setSearchTerm] = useState('');
  // Default status filter is 'All' to show all data for verification
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'All'>('All');
  const [serviceFilter, setServiceFilter] = useState<ServiceType | 'All'>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [clientFilter, setClientFilter] = useState<string>('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const locations = useMemo(() => Array.from(new Set(projects.map(p => p.location.country))), [projects]);
  const clients = useMemo(() => Array.from(new Set(projects.map(p => p.clientName))), [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            project.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
      const matchesService = serviceFilter === 'All' || project.serviceType === serviceFilter;
      const matchesLocation = locationFilter === 'All' || project.location.country === locationFilter;
      const matchesClient = clientFilter === 'All' || project.clientName === clientFilter;

      return matchesSearch && matchesStatus && matchesService && matchesLocation && matchesClient;
    });
  }, [projects, searchTerm, statusFilter, serviceFilter, locationFilter, clientFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProjects.length / pageSize);
  const paginatedProjects = filteredProjects.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const canCreateProject = role === 'SD_OC' || role === 'SD_OC_LEADER';

  const handleAction = (action: string, project: Project) => {
    console.log(`Action: ${action} on project: ${project.code}`);
    
    switch (action) {
      case 'view':
        // Draft -> Wizard, Others -> Detail
        if (project.status === 'Draft') {
           navigate(`/projects/create?id=${project.id}`);
        } else {
           navigate(`/projects/${project.id}`);
        }
        break;
      case 'edit':
        if (project.status === 'Draft') {
           navigate(`/projects/create?id=${project.id}`); 
        }
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${project.name}? This action cannot be undone.`)) {
          setProjects(prev => prev.filter(p => p.id !== project.id));
        }
        break;
      case 'activate':
        updateProjectStatus(project.id, 'Active');
        break;
      case 'suspend':
        updateProjectStatus(project.id, 'Suspended');
        break;
      case 'reactivate':
        updateProjectStatus(project.id, 'Active');
        break;
      case 'terminate':
        updateProjectStatus(project.id, 'Closing');
        // In real app, might redirect to a termination workflow page
        break;
      case 'archive':
        updateProjectStatus(project.id, 'Archived');
        break;
    }
  };

  const updateProjectStatus = (projectId: string, newStatus: ProjectStatus) => {
    setProjects(prev => prev.map(p => 
      p.id === projectId ? { ...p, status: newStatus } : p
    ));
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All'); // Reset to default All
    setServiceFilter('All');
    setLocationFilter('All');
    setClientFilter('All');
    setCurrentPage(1);
  };

  const getServiceIcon = (type: ServiceType) => {
    switch (type) {
      case 'EOR': return <Briefcase className="h-4 w-4 text-blue-500" />;
      case 'GPO': return <Calculator className="h-4 w-4 text-green-500" />;
      case 'Global Visa': return <Globe className="h-4 w-4 text-purple-500" />;
      case 'Contractor Service': return <Users className="h-4 w-4 text-orange-500" />;
      default: return <Briefcase className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Projects</h2>
          <p className="text-muted-foreground">Manage service instances and rule engines.</p>
        </div>
        {canCreateProject && (
          <Button onClick={() => navigate('/projects/create')}>
            <Plus className="mr-2 h-4 w-4" /> New Project
          </Button>
        )}
      </div>

      {isLeader && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Headcount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {projects.reduce((sum, p) => sum + p.stats.headcount, 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Risks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {projects.reduce((sum, p) => sum + p.stats.complianceRisks, 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {projects.reduce((sum, p) => sum + p.stats.pendingTasks, 0)}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
         
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center justify-end mb-6">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-0 bottom-0 my-auto h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search projects, clients, or codes..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <select 
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="All">All Locations</option>
                {locations.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select 
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value as ServiceType | 'All')}
              >
                <option value="All">All Service Types</option>
                <option value="EOR">EOR</option>
                <option value="GPO">GPO</option>
                <option value="Contractor Service">Contractor</option>
                <option value="Global Visa">Visa</option>
              </select>

              <select 
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={clientFilter}
                onChange={(e) => setClientFilter(e.target.value)}
              >
                <option value="All">All Clients</option>
                {clients.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select 
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'All')}
              >
                <option value="All">All Statuses</option>
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
                <option value="Closing">Closing</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Code</TableHead>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Client</TableHead>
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
                {paginatedProjects.length > 0 ? (
                  paginatedProjects.map((project) => (
                    <TableRow 
                      key={project.id} 
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleAction('view', project)}
                    >
                      <TableCell className="font-medium">
                        {project.code}
                      </TableCell>
                      <TableCell className="font-medium">
                        <span className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">
                          {project.name}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          {project.clientName}
                        </div>
                      </TableCell>
                      <TableCell>
                         <div className="flex items-center gap-2" title={project.serviceType}>
                            {getServiceIcon(project.serviceType)}
                            <span className="hidden xl:inline">{project.serviceType}</span>
                            <span className="xl:hidden">{project.serviceType.substring(0,3)}</span>
                         </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {project.location.flag ? <span className="text-lg">{project.location.flag}</span> : <Globe className="h-4 w-4 text-slate-400" />}
                          {project.location.country}
                        </div>
                      </TableCell>
                      <TableCell>
                        {(project.serviceType === 'EOR' || project.serviceType === 'GPO') ? project.providerEntity : '-'}
                      </TableCell>
                      <TableCell>{project.stats.headcount}</TableCell>
                      <TableCell>
                        <ProjectStatusBadge status={project.status} />
                      </TableCell>
                      <TableCell>
                        {project.createdAt ? format(new Date(project.createdAt), 'yyyy-MM-dd') : '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <ActionMenu project={project} onAction={handleAction} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                            {projects.length === 0 ? (
                                <>
                                  <p>No projects found.</p>
                                  <Button variant="link" onClick={() => navigate('/projects/create')}>Create your first project</Button>
                                </>
                            ) : (
                                <>
                                  <p>No matching projects found. Try adjusting your filters.</p>
                                  <Button variant="link" onClick={resetFilters}>Clear filters</Button>
                                </>
                            )}
                        </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
             <div className="flex items-center justify-end space-x-2 py-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
