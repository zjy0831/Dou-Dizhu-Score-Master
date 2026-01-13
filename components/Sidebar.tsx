import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  PieChart, 
  Calculator, 
  BookOpen, 
  Settings, 
  LogOut,
  Building2,
  FolderKanban,
  UserCog,
  FileText,
  Shield,
  CreditCard,
  FileCheck,
  ClipboardList
} from 'lucide-react';
import { NavItem } from '../types';
import { useRole, UserRole } from '../contexts/RoleContext';

interface SidebarProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { role, setRole, portalType } = useRole();

  const getMenuItems = (): { id: NavItem; label: string; icon: React.ReactNode }[] => {
    if (portalType === 'SERVICE') {
      return [
        { id: 'Dashboard' as NavItem, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'People' as NavItem, label: 'People', icon: <Users size={20} /> },
        { id: 'Project' as NavItem, label: 'Projects', icon: <FolderKanban size={20} /> },
        { id: 'Client' as NavItem, label: 'Clients', icon: <Building2 size={20} /> },
        { id: 'Payroll' as NavItem, label: 'Payroll', icon: <DollarSign size={20} /> },
        { id: 'Insights' as NavItem, label: 'Insights', icon: <PieChart size={20} /> },
        { id: 'Tools' as NavItem, label: 'Tools', icon: <Calculator size={20} /> },
        { id: 'Knowledge' as NavItem, label: 'Knowledge Hub', icon: <BookOpen size={20} /> },
        { id: 'Settings' as NavItem, label: 'Settings', icon: <Settings size={20} /> },
      ];
    }

    // Client Portal Common
    const common = [
       { id: 'Dashboard' as NavItem, label: 'Home', icon: <LayoutDashboard size={20} /> },
    ];

    if (role === 'CLIENT_ADMIN') {
        return [
            ...common,
            { id: 'Access' as NavItem, label: 'Access Control', icon: <Shield size={20} /> },
            { id: 'Team' as NavItem, label: 'Team', icon: <Users size={20} /> },
            { id: 'Company' as NavItem, label: 'Company', icon: <Building2 size={20} /> },
            { id: 'Settings' as NavItem, label: 'Settings', icon: <Settings size={20} /> },
        ];
    }

    if (role === 'AUDIT_CONSULTANT') {
        return [
            ...common,
            { id: 'Audit' as NavItem, label: 'Audit', icon: <FileCheck size={20} /> },
            { id: 'Logs' as NavItem, label: 'Logs', icon: <ClipboardList size={20} /> },
            { id: 'Settings' as NavItem, label: 'Settings', icon: <Settings size={20} /> },
        ];
    }

    // HR & HR Leader
    return [
        ...common,
        { id: 'People' as NavItem, label: 'People', icon: <Users size={20} /> },
        { id: 'Payroll' as NavItem, label: 'Payroll', icon: <DollarSign size={20} /> },
        { id: 'Payments' as NavItem, label: 'CoR Payments', icon: <CreditCard size={20} /> },
        { id: 'Requests' as NavItem, label: 'Requests', icon: <FileText size={20} /> },
        { id: 'Project' as NavItem, label: 'Projects', icon: <FolderKanban size={20} /> },
        { id: 'Documents' as NavItem, label: 'Documents', icon: <FileText size={20} /> },
        { id: 'Insights' as NavItem, label: 'Reports', icon: <PieChart size={20} /> },
        { id: 'Compliance' as NavItem, label: 'Compliance', icon: <Shield size={20} /> },
        { id: 'Settings' as NavItem, label: 'Settings', icon: <Settings size={20} /> },
    ];
  };

  const menuItems = getMenuItems();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value as UserRole);
    setActiveTab('Dashboard');
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col h-full sticky top-0 left-0">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
          B
        </div>
        <span className="text-xl font-bold text-slate-900 tracking-tight">Butter</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-150 ${
              activeTab === item.id
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-500 hover:bg-gray-50 hover:text-slate-900'
            }`}
          >
            <span className={activeTab === item.id ? 'text-primary-600' : 'text-slate-400'}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="px-4 pb-4">
           <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
             <UserCog size={12} /> Current Role
           </label>
           <select 
            value={role} 
            onChange={handleRoleChange}
            className="w-full text-sm border-gray-200 rounded-md shadow-sm focus:border-primary-500 focus:ring-primary-500"
           >
             <optgroup label="Service Portal">
               <option value="SD_OC">SD / OC</option>
               <option value="SD_OC_LEADER">SD / OC Leader</option>
               <option value="SUPPORTER">Supporter</option>
             </optgroup>
             <optgroup label="Client Portal">
               <option value="CLIENT_HR">Client HR</option>
               <option value="CLIENT_HR_LEADER">Client HR Leader</option>
               <option value="CLIENT_ADMIN">Client Admin</option>
               <option value="AUDIT_CONSULTANT">Audit Consultant</option>
             </optgroup>
           </select>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-50 pt-4">
          <img 
            src="https://picsum.photos/40/40" 
            alt="Profile" 
            className="w-8 h-8 rounded-full ring-2 ring-white shadow-sm"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-700 truncate">Alex Morgan</p>
            <p className="text-xs text-slate-500 truncate">alex@butter.so</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-2 mt-2 text-sm text-slate-500 hover:text-red-600 transition-colors">
            <LogOut size={16} />
            Sign Out
        </button>
      </div>
    </aside>
  );
};