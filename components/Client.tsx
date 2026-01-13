import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Plus, 
  MoreHorizontal, 
  FileText, 
  ExternalLink, 
  CreditCard,
  CheckCircle2,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { StatsCard } from './StatsCard';

export const Client: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const clients = [
    { id: 'c1', name: 'Stripe', logo: 'S', contact: 'John Doe', region: 'Americas', tier: 'Enterprise', status: 'Active', employees: 42 },
    { id: 'c2', name: 'Spotify', logo: 'Sp', contact: 'Jane Smith', region: 'EMEA', tier: 'Enterprise', status: 'Active', employees: 128 },
    { id: 'c3', name: 'Canva', logo: 'C', contact: 'Alex Rivera', region: 'APAC', tier: 'Premium', status: 'Onboarding', employees: 15 },
    { id: 'c4', name: 'Vercel', logo: 'V', contact: 'Sarah Chen', region: 'Americas', tier: 'Standard', status: 'Active', employees: 8 },
    { id: 'c5', name: 'Airbnb', logo: 'A', contact: 'Mark Wilson', region: 'Global', tier: 'Enterprise', status: 'Active', employees: 256 },
  ];

  const filteredClients = clients.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Client Management</h2>
          <p className="text-slate-500 mt-1">Manage global business relationships and billing entities.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
            <FileText size={16} />
            Guide
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
            <Plus size={18} />
            Add Client
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Active Clients" 
          value="48" 
          trend="+3 this month" 
          trendUp={true}
          icon={<Building2 size={24} />} 
        />
        <StatsCard 
          title="Avg. Portfolio Health" 
          value="98.2%" 
          trend="Steady" 
          trendUp={true}
          icon={<ShieldCheck size={24} />} 
        />
        <StatsCard 
          title="Pending Onboarding" 
          value="12" 
          trend="-2 from last week" 
          trendUp={false}
          icon={<Clock size={24} />} 
        />
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by company or contact..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
            />
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-green-500" /> Active: 36</span>
            <span className="flex items-center gap-1"><Clock size={14} className="text-amber-500" /> Pending: 12</span>
          </div>
        </div>

        {/* Clients Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Primary Contact</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Tier</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Region</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm border border-slate-200 group-hover:bg-primary-50 group-hover:border-primary-100 transition-colors">
                        {client.logo}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{client.name}</p>
                        <p className="text-xs text-slate-500">{client.employees} Employees</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {client.contact}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight ${
                      client.tier === 'Enterprise' ? 'bg-purple-50 text-purple-700' :
                      client.tier === 'Premium' ? 'bg-blue-50 text-blue-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {client.tier}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {client.region}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      client.status === 'Active' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-amber-50 border-amber-100 text-amber-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'Active' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                      {client.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors" title="Billing">
                        <CreditCard size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors" title="View Portal">
                        <ExternalLink size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Layout Split: Guide & Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-accent-50 rounded-lg text-accent-700">
                <FileText size={20} />
             </div>
             <h3 className="text-lg font-bold text-slate-800">Quick Client Guide</h3>
          </div>
          <div className="prose prose-sm text-slate-600 max-w-none">
            <p className="mb-4">Efficient client management is at the heart of Butter HR. Use the guidelines below to ensure a smooth partnership.</p>
            <ul className="space-y-2 list-disc pl-4 text-xs">
              <li>Always verify <strong>Entity Registration</strong> before triggering MSA signatures.</li>
              <li>Configure <strong>Funding Accounts</strong> at least 14 days before the first payroll run.</li>
              <li>Assign a dedicated <strong>Account Manager</strong> for Enterprise tier clients.</li>
            </ul>
            <button className="mt-6 text-primary-600 font-bold text-sm hover:underline inline-flex items-center gap-1">
              Read full docs/client_guide.md <ExternalLink size={14} />
            </button>
          </div>
        </div>

        <div className="bg-primary-600 p-8 rounded-xl shadow-lg text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
             <h3 className="text-xl font-bold mb-2">Automate Client Billing</h3>
             <p className="text-primary-100 text-sm mb-6 max-w-xs">Reduce manual overhead by 80% with automated invoice generation and SEPA/ACH collections.</p>
             <button className="bg-white text-primary-600 px-6 py-2 rounded-lg font-bold text-sm hover:bg-primary-50 transition-colors">
                Configure Billing
             </button>
          </div>
          <Building2 className="absolute -bottom-4 -right-4 w-48 h-48 text-primary-500 opacity-20 transform -rotate-12" />
        </div>
      </div>
    </div>
  );
};