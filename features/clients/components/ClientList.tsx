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
import { mockClients } from '../data';
import { ClientStatus, ServiceType, Client } from '../types';
import { Search, Filter, Plus, Globe, Briefcase, Calculator, Users, MoreHorizontal, Eye, Edit } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { ClientLeaderDashboard } from './dashboard/ClientLeaderDashboard';
import { Pagination } from '@/components/Pagination';

interface ActionMenuProps {
  client: Client;
  onAction: (action: string, client: Client) => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ client, onAction }) => {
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

  const actions = [
    { label: 'View Details', action: 'view', icon: <Eye className="w-4 h-4 mr-2" /> },
    { label: 'Edit', action: 'edit', icon: <Edit className="w-4 h-4 mr-2" /> },
  ];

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
              className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-slate-100 focus:bg-slate-100"
              onClick={(e) => {
                e.stopPropagation();
                onAction(item.action, client);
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

export const ClientList: React.FC = () => {
  const navigate = useNavigate();
  const { isLeader, role } = useRole();
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'All'>('All');
  const [serviceFilter, setServiceFilter] = useState<ServiceType | 'All'>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const locations = useMemo(() => Array.from(new Set(clients.map(c => c.companyLocation))), [clients]);

  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            client.legalEntities.some(le => le.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === 'All' || client.status === statusFilter;
      const matchesService = serviceFilter === 'All' || client.serviceType.includes(serviceFilter as ServiceType);
      const matchesLocation = locationFilter === 'All' || client.companyLocation === locationFilter;

      return matchesSearch && matchesStatus && matchesService && matchesLocation;
    });
  }, [clients, searchTerm, statusFilter, serviceFilter, locationFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredClients.length / pageSize);
  const paginatedClients = filteredClients.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const renderStatusBadge = (status: string) => {
    let colorClass = 'bg-gray-100 text-gray-700';
    if (['Active'].includes(status)) colorClass = 'bg-green-50 text-green-700 border-green-200';
    if (['Onboarding', 'Draft'].includes(status)) colorClass = 'bg-blue-50 text-blue-700 border-blue-200';
    if (['Terminated', 'Suspended', 'Terminating'].includes(status)) colorClass = 'bg-red-50 text-red-700 border-red-200';

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
        {status}
      </span>
    );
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

  const handleAction = (action: string, client: Client) => {
    if (action === 'view') {
      navigate(`/clients/${client.id}`);
    }
  };

  return (
    <div className="space-y-6">
      
      {isLeader && <ClientLeaderDashboard />}

      <Card>
        <CardHeader>
          
          
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between mb-6">
            <div className="flex flex-1 items-center gap-2 flex-wrap">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-0 bottom-0 my-auto h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search clients or legal entities..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            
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
                <option value="All">All Services</option>
                <option value="EOR">EOR</option>
                <option value="GPO">GPO</option>
                <option value="Global Visa">Global Visa</option>
                <option value="Contractor Service">Contractor Service</option>
              </select>

              <select 
                className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ClientStatus | 'All')}
              >
                <option value="All">All Statuses</option>
                <option value="Draft">Draft</option>
                <option value="Onboarding">Onboarding</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
                <option value="Terminating">Terminating</option>
                <option value="Terminated">Terminated</option>
              </select>
            </div>

            <Button onClick={() => navigate('/clients/new')} className="gap-2 bg-primary-600 hover:bg-primary-700 text-white">
              <Plus className="w-4 h-4" />
              New Client
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Display (Alias) Name</TableHead>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Client Code</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Legal Entities</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedClients.map((client) => (
                  <TableRow 
                    key={client.id} 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => navigate(`/clients/${client.id}`)}
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {client.logoUrl && <img src={client.logoUrl} alt="" className="w-6 h-6 rounded-full" />}
                        {client.name}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">
                        {client.fullName}
                      </span>
                    </TableCell>
                    <TableCell>{client.clientCode}</TableCell>
                    <TableCell>{renderStatusBadge(client.status)}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {client.serviceType.map(s => (
                           <div key={s} className="flex items-center gap-2">
                              {getServiceIcon(s)}
                              <span className="text-sm text-slate-700">{s}</span>
                           </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>{client.companyLocation}</TableCell>
                    <TableCell>
                      <span className="text-muted-foreground text-sm">
                        {client.legalEntities.length} Entities
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <ActionMenu client={client} onAction={handleAction} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </CardContent>
      </Card>
    </div>
  );
};