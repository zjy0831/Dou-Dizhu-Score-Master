import React, { useState, useMemo } from 'react';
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
import { 
  Plus, Filter, Download, Search, 
  Users, UserCheck, 
  Globe, Briefcase
} from 'lucide-react';
import { ServiceType } from '../types';
import { MOCK_PEOPLE } from '../data';
import { Pagination } from '@/components/Pagination';

type ScopeType = 'My' | 'Team' | 'Support';
type TabType = 'All' | 'EOR' | 'GPOEmployees' | 'Contractors' | 'VisaApplicants';
type EORSubTabType = 'Candidates' | 'Employees';

export const PeopleList: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('All');
  const [eorSubTab, setEorSubTab] = useState<EORSubTabType>('Candidates');
  const [scope, setScope] = useState<ScopeType>('Support');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const locations = useMemo(() => Array.from(new Set(MOCK_PEOPLE.map(p => p.location))), []);

  // Filter Logic
  const filteredPeople = useMemo(() => {
    return MOCK_PEOPLE.filter(person => {
      // 1. Tab Filter
      if (activeTab === 'All') {
        // Show all
      } else if (activeTab === 'EOR') {
        if (person.serviceType !== 'EOR') return false;
        
        if (eorSubTab === 'Candidates') {
          if (!['Draft', 'Created', 'Onboarding', 'Withdrawn'].includes(person.status)) return false;
        } else {
          // Employees
          if (!['Active', 'Inactive'].includes(person.status)) return false;
        }
      } else if (activeTab === 'GPOEmployees') {
        if (person.serviceType !== 'GPO') return false;
      } else if (activeTab === 'Contractors') {
        if (person.serviceType !== 'COR') return false;
      } else if (activeTab === 'VisaApplicants') {
        if (person.serviceType !== 'GlobalVisa') return false;
      }

      // 2. Search Filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!(
          person.name.toLowerCase().includes(query) ||
          person.email.toLowerCase().includes(query) ||
          person.location.toLowerCase().includes(query)
        )) return false;
      }

      // 3. Location Filter
      if (locationFilter !== 'All' && person.location !== locationFilter) return false;

      // 4. Status Filter
      if (statusFilter !== 'All' && person.status !== statusFilter) return false;
      
      // 5. Scope Filter (Mock logic as we don't have user context)
      // In a real app, 'My' would filter by ownerId, 'Team' by departmentId
      
      return true;
    });
  }, [activeTab, eorSubTab, scope, searchQuery, locationFilter, statusFilter]);

  const handleCreate = () => {
    let serviceType: ServiceType = 'EOR';
    if (activeTab === 'Contractors') serviceType = 'COR';
    if (activeTab === 'VisaApplicants') serviceType = 'GlobalVisa';
    // Default to EOR for All/GPO/EOR tabs for now, or add specific logic
    navigate('/people/create', { state: { serviceType } });
  };

  const handleRowClick = (id: string) => {
    navigate(`/people/${id}`);
  };

  // Pagination Logic
  const totalPages = Math.ceil(filteredPeople.length / pageSize);
  const paginatedPeople = filteredPeople.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Render Functions
  const renderCategoryBadge = (category?: string) => {
    if (!category) return <span className="text-slate-300">—</span>;
    
    const isExpat = category.toUpperCase() === 'EXPAT';
    const classes = isExpat 
      ? 'bg-purple-50 text-purple-700 border border-purple-100'
      : 'bg-white text-slate-600 border border-slate-200';

    return (
      <span className={`px-2 py-0.5 rounded text-[11px] font-bold tracking-wide ${classes}`}>
        {category.toUpperCase()}
      </span>
    );
  };

  const renderStatusBadge = (status: string) => {
    let colorClass = 'bg-gray-100 text-gray-700';
    if (['Active', 'In Service'].includes(status)) colorClass = 'bg-green-50 text-green-700 border-green-200';
    if (['Onboarding', 'Draft'].includes(status)) colorClass = 'bg-blue-50 text-blue-700 border-blue-200';
    if (['Terminated', 'Withdrawn', 'Inactive'].includes(status)) colorClass = 'bg-red-50 text-red-700 border-red-200';

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      
      {/* Navigation Tabs */}
      <div className="flex flex-col gap-4">
        {/* Unified Navigation Bar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-gray-200 pb-2">
          
          {/* Service Type Tabs */}
          <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
            {[
              { id: 'All', label: 'All', icon: Users },
              { id: 'EOR', label: 'EOR Candidate/Employee', icon: UserCheck },
              { id: 'GPOEmployees', label: 'GPO Employees', icon: Users },
              { id: 'Contractors', label: 'Contractors', icon: Briefcase },
              { id: 'VisaApplicants', label: 'Applicants', icon: Globe },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`
                  group inline-flex items-center py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                  ${activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'}
                `}
              >
                <tab.icon className={`
                  -ml-0.5 mr-2 h-5 w-5
                  ${activeTab === tab.id ? 'text-primary-500' : 'text-slate-400 group-hover:text-slate-500'}
                `} />
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Scope Switcher */}
          <div className="flex bg-gray-100 p-1 rounded-lg shrink-0 self-start xl:self-auto">
            {['My', 'Team', 'Support'].map((s) => (
              <button
                key={s}
                onClick={() => setScope(s as ScopeType)}
                className={`
                  px-4 py-1.5 text-sm font-medium rounded-md transition-all
                  ${scope === s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}
                `}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-Tabs for EOR */}
        {activeTab === 'EOR' && (
          <div className="flex gap-2 border-b border-gray-100 pb-2">
            {[
              { id: 'Candidates', label: 'Candidates' },
              { id: 'Employees', label: 'Employees' }
            ].map((subTab) => (
               <button
                key={subTab.id}
                onClick={() => setEorSubTab(subTab.id as EORSubTabType)}
                className={`
                  px-3 py-1 text-sm font-medium rounded-full transition-colors
                  ${eorSubTab === subTab.id
                    ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-200'
                    : 'text-slate-600 hover:bg-slate-50'}
                `}
              >
                {subTab.label}
              </button>
            ))}
          </div>
        )}

        {/* Search & Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
          <div className="flex flex-1 items-center gap-2 flex-wrap">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-0 bottom-0 my-auto text-slate-400" size={16} />
              <Input
                type="text"
                placeholder="Search by name, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 w-full"
              />
            </div>

            <select 
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              <option value="All">All Locations</option>
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>

            <select 
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Onboarding">Onboarding</option>
              <option value="Draft">Draft</option>
              <option value="Inactive">Inactive</option>
              <option value="Terminated">Terminated</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
              <Download size={16} />
              Export
            </button>
            <button 
              onClick={handleCreate}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Plus size={18} />
              Add Person
            </button>
          </div>
        </div>
      </div>

      {/* List Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {/* All / GPO / EOR Employees Columns (Shared similar structure) */}
                {(activeTab === 'All' || activeTab === 'GPOEmployees' || (activeTab === 'EOR' && eorSubTab === 'Employees')) && (
                  <>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nationality</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Entity</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Join Date</th>
                    {activeTab !== 'All' && activeTab !== 'GPOEmployees' && (
                       <>
                         <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contract Exp.</th>
                         <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Visa Exp.</th>
                         <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Exit Date</th>
                       </>
                    )}
                  </>
                )}

                {/* EOR Candidates Columns */}
                {activeTab === 'EOR' && eorSubTab === 'Candidates' && (
                  <>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Candidate</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nationality</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Entity</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Join Date</th>
                  </>
                )}

                {/* Contractors Columns */}
                {activeTab === 'Contractors' && (
                  <>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contractor</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Landing Service Country/Region</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nationality</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contract Start Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contract End Date</th>
                  </>
                )}

                {/* Visa Applicants Columns */}
                {activeTab === 'VisaApplicants' && (
                  <>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Applicant</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Visa Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Issue Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Expire Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Issuing Country/Region</th>
                  </>
                )}

                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Data Hosting</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                {activeTab !== 'GPOEmployees' && (
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedPeople.length > 0 ? (
                paginatedPeople.map((person) => (
                  <tr 
                    key={person.id} 
                    onClick={() => handleRowClick(person.id)}
                    className="hover:bg-primary-50/50 transition-colors cursor-pointer group"
                  >
                    {/* All / GPO / EOR Employees Rows */}
                    {(activeTab === 'All' || activeTab === 'GPOEmployees' || (activeTab === 'EOR' && eorSubTab === 'Employees')) && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                          <div className="flex items-center gap-2">
                             {person.locationFlag ? <span className="text-lg">{person.locationFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">{person.name}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                          <div className="flex items-center gap-2">
                             {person.nationalityFlag ? <span className="text-lg">{person.nationalityFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.nationality}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {renderCategoryBadge(person.category)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.entity || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.joinDate || <span className="text-slate-300">—</span>}</td>
                        {activeTab !== 'All' && activeTab !== 'GPOEmployees' && (
                          <>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.contractExp || <span className="text-slate-300">—</span>}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.visaExp || <span className="text-slate-300">—</span>}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.exitDate || <span className="text-slate-300">—</span>}</td>
                          </>
                        )}
                      </>
                    )}

                    {/* EOR Candidates Rows */}
                    {activeTab === 'EOR' && eorSubTab === 'Candidates' && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                          <div className="flex items-center gap-2">
                             {person.locationFlag ? <span className="text-lg">{person.locationFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">{person.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                          <div className="flex items-center gap-2">
                             {person.nationalityFlag ? <span className="text-lg">{person.nationalityFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.nationality}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {renderCategoryBadge(person.category)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.entity || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.joinDate || <span className="text-slate-300">—</span>}</td>
                      </>
                    )}

                    {/* Contractors Rows */}
                    {activeTab === 'Contractors' && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap">
                           <div className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">{person.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                           <div className="flex items-center gap-2">
                             {person.locationFlag ? <span className="text-lg">{person.locationFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                           <div className="flex items-center gap-2">
                             {person.nationalityFlag ? <span className="text-lg">{person.nationalityFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.nationality}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.contractStart || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.contractEnd || <span className="text-slate-300">—</span>}</td>
                      </>
                    )}

                    {/* Visa Applicants Rows */}
                    {activeTab === 'VisaApplicants' && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-medium">
                           <div className="flex items-center gap-2">
                             {person.locationFlag ? <span className="text-lg">{person.locationFlag}</span> : <Globe size={16} className="text-slate-400" />}
                             {person.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                           <div className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">{person.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.visaName || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.issueDate || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.expireDate || <span className="text-slate-300">—</span>}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.issuingCountry || <span className="text-slate-300">—</span>}</td>
                      </>
                    )}

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{person.dataHosting || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {renderStatusBadge(person.status)}
                    </td>
                    {activeTab !== 'GPOEmployees' && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button 
                          onClick={(e) => { e.stopPropagation(); alert('Request Submitted'); }}
                          className="text-blue-600 hover:text-blue-800 text-sm font-semibold hover:underline"
                        >
                          Submit Request
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={(activeTab === 'EOR' && eorSubTab === 'Employees') ? 12 : activeTab === 'Contractors' ? 8 : 9} className="px-6 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <Search size={32} className="text-slate-300" />
                      <p>No people found matching your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          className="px-6 border-t border-gray-100"
        />
      </div>
    </div>
  );
};
