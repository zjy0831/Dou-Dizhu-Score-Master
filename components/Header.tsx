
import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';

interface HeaderProps {
  // Changed title from NavItem to string to support display-friendly titles and overrides (e.g., "Clients" vs "Client")
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger could go here */}
        <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-64">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search employees, policies..." 
            className="bg-transparent border-none focus:outline-none text-sm ml-2 w-full text-slate-600 placeholder-gray-400"
          />
        </div>

        <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
};
