import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  CreditCard, 
  FileText, 
  Plus, 
  Download, 
  ExternalLink,
  TrendingUp,
  AlertCircle,
  Clock,
  Calendar,
  Settings
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Project } from '../types';

interface ProjectOverviewProps {
  project: Project;
  onNavigateToPeople: (filter: 'visa-expiry' | 'contract-renewal') => void;
  onNavigateToSettings: () => void;
}

const movementData = [
  { month: 'Jan', joiners: 4, leavers: 1 },
  { month: 'Feb', joiners: 3, leavers: 0 },
  { month: 'Mar', joiners: 2, leavers: 2 },
  { month: 'Apr', joiners: 5, leavers: 1 },
  { month: 'May', joiners: 6, leavers: 2 },
  { month: 'Jun', joiners: 4, leavers: 1 },
  { month: 'Jul', joiners: 2, leavers: 3 },
  { month: 'Aug', joiners: 4, leavers: 1 },
  { month: 'Sep', joiners: 3, leavers: 0 },
  { month: 'Oct', joiners: 5, leavers: 2 },
  { month: 'Nov', joiners: 6, leavers: 1 },
  { month: 'Dec', joiners: 4, leavers: 0 },
];

export const ProjectOverview: React.FC<ProjectOverviewProps> = ({ project, onNavigateToPeople, onNavigateToSettings }) => {
  const quickActions = [
    { label: 'Edit Project Info', icon: <Settings className="h-4 w-4" />, action: onNavigateToSettings },
    { label: 'Add Employee', icon: <Plus className="h-4 w-4" />, action: () => console.log('Add Employee') },
    { label: 'Create Payroll Batch', icon: <CreditCard className="h-4 w-4" />, action: () => console.log('Create Payroll') },
    { label: 'View Expiring Visas', icon: <Calendar className="h-4 w-4" />, action: () => onNavigateToPeople('visa-expiry') },
    { label: 'View Expiring Contracts', icon: <FileText className="h-4 w-4" />, action: () => onNavigateToPeople('contract-renewal') },
    { label: 'Download Report', icon: <Download className="h-4 w-4" />, action: () => console.log('Download Report') },
  ];

  const quickResources = [
    { label: 'Service Agreement', type: 'PDF', date: '2023-12-01' },
    { label: 'Employee Handbook', type: 'PDF', date: '2023-11-15' },
    { label: 'Payroll Calendar 2024', type: 'XLSX', date: '2024-01-01' },
    { label: 'Compliance Guidelines', type: 'PDF', date: '2023-10-20' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Row: Stats & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Headcount Analysis */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Headcount Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold">124</div>
                <div className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from last month
                </div>
              </div>
              <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            
            {/* Status Breakdown */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-center border-b pb-4">
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">110</div>
                <div className="text-slate-500">Active</div>
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">8</div>
                <div className="text-slate-500">Onboard</div>
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">6</div>
                <div className="text-slate-500">Offboard</div>
              </div>
            </div>

            {/* Movement Trend Chart */}
            <div className="mt-4">
              <div className="text-xs font-medium text-slate-500 mb-3">Movement Trend</div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={movementData}
                    margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorJoiners" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLeavers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 10, fill: '#94a3b8' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#94a3b8' }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      labelStyle={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}
                      itemStyle={{ fontSize: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="joiners" 
                      name="New Joiners"
                      stroke="#10b981" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorJoiners)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="leavers" 
                      name="Leavers"
                      stroke="#ef4444" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorLeavers)" 
                    />
                    <Legend 
                      iconType="circle"
                      wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Last Payroll Run</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold">$452,120</div>
                <div className="text-xs text-slate-500 mt-1">
                  Paid on Jan 25, 2024
                </div>
              </div>
              <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Net Pay</span>
                <span className="font-medium">$380,000</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Tax & Contributions</span>
                <span className="font-medium">$72,120</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-green-500 h-full" style={{ width: '84%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Pending Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-xs text-orange-600 flex items-center mt-1">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  1 High Priority
                </div>
              </div>
              <div className="h-10 w-10 bg-orange-50 rounded-full flex items-center justify-center">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {/* Item 1 */}
              <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                        <span className="text-xs font-semibold text-blue-700">Contract Review</span>
                    </div>
                </div>
                <div className="text-sm font-medium text-slate-700 mb-2">Jordan Smith</div>
                <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                        Onboarding: <span className="font-medium text-slate-700">2025-12-15</span>
                    </div>
                    <Button size="sm" className="h-6 text-xs px-3 bg-white text-blue-700 border border-blue-200 hover:bg-blue-50 shadow-sm">Review</Button>
                </div>
              </div>

              {/* Item 2 */}
              <div className="p-3 bg-purple-50/50 rounded-lg border border-purple-100">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                        <span className="text-xs font-semibold text-purple-700">G2N Report Review</span>
                    </div>
                    <span className="text-[10px] font-medium text-red-500">Due: 2025-12-26</span>
                </div>
                <div className="text-sm font-medium text-slate-700 mb-2">Dec 2025 Pay Run</div>
                <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                        Pay Date: <span className="font-medium text-slate-700">2025-12-28</span>
                    </div>
                    <Button size="sm" className="h-6 text-xs px-3 bg-white text-purple-700 border border-purple-200 hover:bg-purple-50 shadow-sm">Review</Button>
                </div>
              </div>

              {/* Item 3 */}
              <div className="p-3 bg-orange-50/50 rounded-lg border border-orange-100">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                        <span className="text-xs font-semibold text-orange-700">Work Visa Expiry</span>
                    </div>
                </div>
                <div className="text-sm font-medium text-slate-700 mb-2">Elena Rodriguez</div>
                <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                        Expiry: <span className="font-medium text-slate-700">2026-06-30</span>
                    </div>
                    <Button size="sm" className="h-6 text-xs px-3 bg-white text-orange-700 border border-orange-200 hover:bg-orange-50 shadow-sm">Request</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Actions - Spans 2 columns */}
        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
              <CardDescription>Frequently used operations for this project</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {quickActions.map((action, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    className="h-auto py-6 flex flex-col gap-3 hover:border-primary hover:text-primary transition-all"
                    onClick={action.action}
                  >
                    <div className="p-2 bg-slate-50 rounded-full group-hover:bg-primary/10">
                      {action.icon}
                    </div>
                    <span className="text-xs font-medium">{action.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Resources */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Resources</CardTitle>
              <CardDescription>Quick access files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickResources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <FileText className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors flex-shrink-0" />
                      <div className="truncate">
                        <div className="text-sm font-medium text-slate-700 group-hover:text-slate-900 truncate">{resource.label}</div>
                        <div className="text-xs text-slate-500">{resource.type} • {resource.date}</div>
                      </div>
                    </div>
                    <ExternalLink className="h-3 w-3 text-slate-300 group-hover:text-slate-500" />
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full text-slate-500 mt-2">
                  View All Documents
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
