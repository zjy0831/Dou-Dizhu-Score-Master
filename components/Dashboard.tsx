import React from 'react';
import { Users, DollarSign, Briefcase, ChevronRight, Clock, AlertCircle, FileText } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { MOCK_TASKS } from '../constants';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Good Morning, Alex</h2>
          <p className="text-slate-500 mt-1">Here's what's happening with your global team today.</p>
        </div>
        <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                View Reports
            </button>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
                Run Payroll
            </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Headcount" 
          value="142" 
          trend="+4 this month" 
          trendUp={true}
          icon={<Users size={24} />} 
        />
        <StatsCard 
          title="Monthly Payroll" 
          value="$843,200" 
          trend="+1.2%" 
          trendUp={true}
          icon={<DollarSign size={24} />} 
        />
        <StatsCard 
          title="Active Contracts" 
          value="38" 
          trend="2 expiring soon" 
          trendUp={false}
          icon={<Briefcase size={24} />} 
        />
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Payroll Calendar & Activity (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Payroll Status */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-800">October Payroll</h3>
                    <span className="text-sm text-accent-800 font-medium bg-accent-200 px-3 py-1 rounded-full">Due in 3 days</span>
                </div>

                {/* Stepper */}
                <div className="relative">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full z-0"></div>
                    <div className="absolute top-1/2 left-0 w-1/3 h-1 bg-primary-600 -translate-y-1/2 rounded-full z-0"></div>
                    
                    <div className="relative z-10 flex justify-between w-full">
                        {['Data Input', 'Review', 'Approval', 'Pay Day'].map((step, idx) => {
                            const isActive = idx <= 1;
                            const isCurrent = idx === 1;
                            return (
                                <div key={step} className="flex flex-col items-center gap-2">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                                        isActive 
                                            ? 'bg-primary-600 border-primary-600 text-white' 
                                            : 'bg-white border-gray-200 text-gray-400'
                                    }`}>
                                        {idx + 1}
                                    </div>
                                    <span className={`text-xs font-medium ${isCurrent ? 'text-slate-800' : 'text-gray-400'}`}>{step}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Recent Activity / Graph Placeholder */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                 <h3 className="text-lg font-bold text-slate-800 mb-4">Cost Projection</h3>
                 <div className="h-64 flex items-end justify-between gap-4 px-2">
                    {[65, 59, 80, 81, 56, 95, 72].map((h, i) => (
                        <div key={i} className="w-full bg-primary-50 rounded-t-lg relative group">
                            <div 
                                className="absolute bottom-0 left-0 right-0 bg-primary-400 rounded-t-lg transition-all duration-500 group-hover:bg-primary-600"
                                style={{ height: `${h}%` }}
                            ></div>
                        </div>
                    ))}
                 </div>
                 <div className="flex justify-between mt-4 text-xs text-slate-400">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                 </div>
            </div>
        </div>

        {/* Right Column: Action Center (1/3 width) */}
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800">Action Center</h3>
            {MOCK_TASKS.map(task => (
                <div key={task.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                        <div className={`p-2 rounded-lg ${
                            task.type === 'Approval' ? 'bg-blue-50 text-blue-600' :
                            task.type === 'Signature' ? 'bg-purple-50 text-purple-600' :
                            'bg-orange-50 text-orange-600'
                        }`}>
                            {task.type === 'Approval' && <Clock size={18} />}
                            {task.type === 'Signature' && <FileText size={18} />}
                            {task.type === 'Alert' && <AlertCircle size={18} />}
                        </div>
                        <span className="text-xs font-medium text-slate-400">{task.due}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 mb-1 group-hover:text-primary-600 transition-colors">{task.title}</h4>
                    <p className="text-xs text-slate-500">{task.description}</p>
                    <div className="mt-3 flex items-center text-xs font-medium text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Take Action <ChevronRight size={14} className="ml-1" />
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};