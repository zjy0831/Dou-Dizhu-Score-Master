import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, FolderKanban, DollarSign, FileText } from 'lucide-react';

export const CompanyStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Users size={20} />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+2.5%</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Headcount</p>
            <h3 className="text-2xl font-bold text-slate-900">124</h3>
            <p className="text-xs text-slate-400 mt-1">Across 12 Countries</p>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <FolderKanban size={20} />
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-full">Active</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Active Projects</p>
            <h3 className="text-2xl font-bold text-slate-900">8</h3>
            <p className="text-xs text-slate-400 mt-1">3 Pending Start</p>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <DollarSign size={20} />
            </div>
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">+12%</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Spend (Est.)</p>
            <h3 className="text-2xl font-bold text-slate-900">$452k</h3>
            <p className="text-xs text-slate-400 mt-1">Current Month</p>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
             <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <FileText size={20} />
            </div>
            <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">Action Req.</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Pending Requests</p>
            <h3 className="text-2xl font-bold text-slate-900">5</h3>
            <p className="text-xs text-slate-400 mt-1">2 High Priority</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
