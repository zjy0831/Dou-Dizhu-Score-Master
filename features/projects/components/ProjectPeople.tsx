import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { X, MoreHorizontal, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { 
  mockEmployees, 
  mockContractors, 
  mockApplicants 
} from '../data';

interface ProjectPeopleProps {
  project: Project;
  initialFilter?: 'all' | 'visa-expiry' | 'contract-renewal';
}

export const ProjectPeople: React.FC<ProjectPeopleProps> = ({ 
  project,
  initialFilter = 'all'
}) => {
  const [activeTab, setActiveTab] = React.useState<'employee' | 'candidate'>('employee');
  const [quickFilter, setQuickFilter] = useState<'all' | 'visa-expiry' | 'contract-renewal'>(initialFilter);
  const [nameSearch, setNameSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [actionMenuOpenId, setActionMenuOpenId] = useState<string | null>(null);

  // Filter resources
  const employees = mockEmployees.filter(e => e.projectId === project.id);
  const contractors = mockContractors.filter(c => c.projectId === project.id);
  const applicants = mockApplicants.filter(a => a.projectId === project.id);

  // Filtered lists
  const displayEmployees = employees.filter(e => {
      // Tab filter for EOR
      if (project.serviceType === 'EOR') {
          const isCandidateStatus = ['Draft', 'Created', 'Onboarding', 'Withdrawn'].includes(e.status);
          if (activeTab === 'candidate' && !isCandidateStatus) return false;
          if (activeTab === 'employee' && isCandidateStatus) return false;
      }

      // Name search
      if (nameSearch && !e.name.toLowerCase().includes(nameSearch.toLowerCase())) return false;

      // Status filter
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;

      // Quick filter (Employee tab only)
      if (project.serviceType === 'EOR' && activeTab === 'employee') {
          if (quickFilter === 'visa-expiry') {
              if (!e.visas || e.visas.length === 0) return false;
              return e.visas.some(v => {
                  const days = Math.ceil((new Date(v.expiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                  return days <= (project.config.alerts?.visaExpiryDays || 90);
              });
          }
          if (quickFilter === 'contract-renewal') {
              if (!e.contractExpiryDate) return false;
              const days = Math.ceil((new Date(e.contractExpiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
              return days <= (project.config.alerts?.contractRenewDays || 60);
          }
      }

      return true;
  });

  const displayContractors = contractors.filter(c => {
      if (nameSearch && !c.name.toLowerCase().includes(nameSearch.toLowerCase())) return false;
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      return true;
  });

  const displayApplicants = applicants;

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedEmployees = displayEmployees.slice(startIndex, endIndex);
  const totalPages = Math.ceil(displayEmployees.length / pageSize);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, quickFilter, nameSearch, statusFilter]);

  if (project.serviceType === 'GPO') return null;

  const isExpiring = (dateStr?: string, daysThreshold: number = 60) => {
      if (!dateStr) return false;
      const days = Math.ceil((new Date(dateStr).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
      return days <= daysThreshold && days >= 0;
  };

  const getStatusColor = (status: string) => {
      switch (status) {
          case 'Active': return 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100';
          case 'Inactive': return 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200';
          case 'Onboarding': return 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100';
          case 'Draft': return 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100';
          case 'Created': return 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100';
          case 'Withdrawn': return 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100';
          case 'Terminated': return 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100';
          case 'In Service': return 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100';
          default: return 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
      }
  };

  const toggleActionMenu = (id: string) => {
      if (actionMenuOpenId === id) {
          setActionMenuOpenId(null);
      } else {
          setActionMenuOpenId(id);
      }
  };

  return (
    <Card className="min-h-[500px]" onClick={() => setActionMenuOpenId(null)}>
        <CardContent className="pt-6">
            {project.serviceType === 'EOR' && (
                <div className="flex border-b border-slate-200 mb-6">
                    <button
                        onClick={() => { setActiveTab('employee'); setQuickFilter('all'); }}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === 'employee' 
                                ? 'border-blue-600 text-blue-600' 
                                : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        Employees
                    </button>
                    <button
                        onClick={() => { setActiveTab('candidate'); setQuickFilter('all'); }}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === 'candidate' 
                                ? 'border-blue-600 text-blue-600' 
                                : 'border-transparent text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        Candidates
                    </button>
                </div>
            )}

            <div className="flex items-center gap-4 mb-6">
                <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        placeholder="Search by name..." 
                        value={nameSearch}
                        onChange={(e) => setNameSearch(e.target.value)}
                        className="pl-8"
                    />
                </div>
                
                <select 
                    className="h-10 w-[180px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Onboarding">Onboarding</option>
                    <option value="Draft">Draft</option>
                    <option value="Created">Created</option>
                    <option value="Withdrawn">Withdrawn</option>
                    <option value="Terminated">Terminated</option>
                </select>

                {project.serviceType === 'EOR' && activeTab === 'employee' && (
                    <div className="flex gap-2 ml-auto">
                        <Button 
                            variant={quickFilter === 'visa-expiry' ? 'secondary' : 'outline'} 
                            size="sm"
                            onClick={() => setQuickFilter(quickFilter === 'visa-expiry' ? 'all' : 'visa-expiry')}
                            className={quickFilter === 'visa-expiry' ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : ''}
                        >
                            Expiring Visa
                        </Button>
                        <Button 
                            variant={quickFilter === 'contract-renewal' ? 'secondary' : 'outline'} 
                            size="sm"
                            onClick={() => setQuickFilter(quickFilter === 'contract-renewal' ? 'all' : 'contract-renewal')}
                            className={quickFilter === 'contract-renewal' ? 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100' : ''}
                        >
                            Expiring Contract
                        </Button>
                    </div>
                )}
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Location</TableHead>
                        {(project.serviceType === 'EOR') && (
                            <>
                                <TableHead>Category</TableHead>
                                <TableHead>Entity</TableHead>
                                <TableHead>Join Date</TableHead>
                            </>
                        )}
                        {(project.serviceType === 'Contractor Service') && (
                            <>
                                <TableHead>Nationality</TableHead>
                                <TableHead>Start Date</TableHead>
                            </>
                        )}
                        <TableHead>Status</TableHead>
                        {project.serviceType === 'EOR' && <TableHead>Visa Expiry</TableHead>}
                        {(project.serviceType === 'EOR') && <TableHead>Contract Expiry</TableHead>}
                        {project.serviceType === 'Contractor Service' && <TableHead>Contract End</TableHead>}
                        {project.serviceType === 'Global Visa' && (
                            <>
                                <TableHead>Visa Name</TableHead>
                                <TableHead>Expiry Date</TableHead>
                            </>
                        )}
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {/* EOR Employees */}
                    {(project.serviceType === 'EOR') && paginatedEmployees.map(e => (
                        <TableRow key={e.id}>
                            <TableCell className="font-medium">
                                <Button variant="link" className="p-0 h-auto font-medium text-blue-600" onClick={() => console.log('Navigate to', e.id)}>
                                    {e.name}
                                </Button>
                            </TableCell>
                            <TableCell>{e.location}</TableCell>
                            <TableCell>{e.category}</TableCell>
                            <TableCell>{e.entity}</TableCell>
                            <TableCell>{e.joinDate}</TableCell>
                            <TableCell><Badge variant="outline" className={getStatusColor(e.status)}>{e.status}</Badge></TableCell>
                            {project.serviceType === 'EOR' && (
                                <TableCell>
                                    {e.visas && e.visas.length > 0 ? (
                                        <div className="flex flex-col gap-1">
                                            {e.visas.map((v, i) => {
                                                const expiring = isExpiring(v.expiryDate, project.config.alerts?.visaExpiryDays || 90);
                                                return (
                                                    <div key={i} className={`text-xs whitespace-nowrap ${expiring ? 'text-red-600 font-medium' : ''}`}>
                                                        <span className="font-medium">{v.type}:</span> {v.expiryDate}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : '-'}
                                </TableCell>
                            )}
                            {(project.serviceType === 'EOR') && (
                                <TableCell className={isExpiring(e.contractExpiryDate, project.config.alerts?.contractRenewDays || 60) ? 'text-red-600 font-medium' : ''}>
                                    {e.contractExpiryDate || '-'}
                                </TableCell>
                            )}
                            <TableCell className="text-right relative">
                                <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="h-8 w-8 p-0"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        toggleActionMenu(e.id);
                                    }}
                                >
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                                {actionMenuOpenId === e.id && (
                                    <div className="absolute right-0 top-8 w-48 bg-white border border-slate-200 rounded-md shadow-lg z-50 flex flex-col py-1">
                                        {activeTab === 'employee' ? (
                                            <>
                                                <button className="text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">Work Visa Renew</button>
                                                <button className="text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">Work Visa Cancel Renew</button>
                                                <button className="text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">Contract Renew</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className="text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">Submit Request</button>
                                                <button className="text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">Onboard</button>
                                                <button className="text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full">Delete</button>
                                            </>
                                        )}
                                    </div>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                    
                    {/* Contractors */}
                    {project.serviceType === 'Contractor Service' && displayContractors.map(c => (
                        <TableRow key={c.id}>
                            <TableCell className="font-medium">{c.name}</TableCell>
                            <TableCell>{c.landingServiceCountry}</TableCell>
                            <TableCell>{c.nationality}</TableCell>
                            <TableCell>{c.contractStartDate}</TableCell>
                            <TableCell><Badge variant="outline">{c.status}</Badge></TableCell>
                            <TableCell className={isExpiring(c.contractEndDate, project.config.alerts?.contractRenewDays || 30) ? 'text-red-600 font-medium' : ''}>
                                {c.contractEndDate}
                            </TableCell>
                            <TableCell className="text-right"><Button size="sm" variant="ghost">View</Button></TableCell>
                        </TableRow>
                    ))}

                    {/* Applicants */}
                    {project.serviceType === 'Global Visa' && displayApplicants.map(a => (
                        <TableRow key={a.id}>
                            <TableCell className="font-medium">
                                <div>{a.name}</div>
                                <div className="text-xs text-muted-foreground">Issuing: {a.issuingCountry}</div>
                            </TableCell>
                            <TableCell>{a.location}</TableCell>
                            <TableCell><Badge variant="outline" className={getStatusColor(a.status)}>{a.status}</Badge></TableCell>
                            <TableCell>{a.visaName}</TableCell>
                            <TableCell className={isExpiring(a.expireDate, 60) ? 'text-red-600 font-medium' : ''}>
                                {a.expireDate || '-'}
                            </TableCell>
                            <TableCell className="text-right"><Button size="sm" variant="ghost">View</Button></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            
            {project.serviceType === 'EOR' && totalPages > 1 && (
                <div className="flex items-center justify-end space-x-2 py-4 border-t border-slate-100 mt-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                    </Button>
                    <div className="text-sm text-slate-500">
                        Page {currentPage} of {totalPages}
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                </div>
            )}
        </CardContent>
    </Card>
  );
};

