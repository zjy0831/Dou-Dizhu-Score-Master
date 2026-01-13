import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Pencil, 
  Plus, 
  UserPlus, 
  FileText, 
  Download, 
  ExternalLink,
  Users,
  AlertCircle,
  Clock,
  CheckCircle2,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell,
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Client } from '../types';

interface ProjectSummary {
  id: string;
  status: string;
  serviceType: string;
  location: string;
}

interface ClientOverviewProps {
  client: Client;
  projects?: ProjectSummary[];
  onEditProfile: () => void;
  onAddEntity: () => void;
  onAddAdmin: () => void;
}

const COLORS = ['#3b82f6', '#22c55e', '#f97316', '#a855f7', '#ef4444', '#eab308', '#06b6d4', '#ec4899'];

const movementData = [
  { month: 'Jan', joiners: 12, leavers: 4 },
  { month: 'Feb', joiners: 8, leavers: 2 },
  { month: 'Mar', joiners: 15, leavers: 5 },
  { month: 'Apr', joiners: 10, leavers: 3 },
  { month: 'May', joiners: 18, leavers: 6 },
  { month: 'Jun', joiners: 14, leavers: 4 },
  { month: 'Jul', joiners: 20, leavers: 8 },
  { month: 'Aug', joiners: 16, leavers: 5 },
  { month: 'Sep', joiners: 22, leavers: 7 },
  { month: 'Oct', joiners: 19, leavers: 6 },
  { month: 'Nov', joiners: 25, leavers: 8 },
  { month: 'Dec', joiners: 15, leavers: 4 },
];

const pendingTasks = [
  { id: 1, title: 'Approve Onboarding for Alice Smith', due: 'Today', type: 'urgent' },
  { id: 2, title: 'Visa Expiry Warning: John Doe', due: '15 days', type: 'warning' },
  { id: 3, title: 'Contract Renewal: Tech Corp', due: '30 days', type: 'info' },
  { id: 4, title: 'New Laptop Request: Sarah Jones', due: '2 days', type: 'normal' },
  { id: 5, title: 'Expense Report Approval: Team B', due: 'Today', type: 'normal' },
];

export const ClientOverview: React.FC<ClientOverviewProps> = ({ 
  client,
  projects = [],
  onEditProfile,
  onAddEntity,
  onAddAdmin
}) => {
  const quickActions = [
    { label: 'Edit Profile', icon: <Pencil className="h-4 w-4" />, action: onEditProfile },
    { label: 'Add Entity', icon: <Plus className="h-4 w-4" />, action: onAddEntity },
    { label: 'Add Admin', icon: <UserPlus className="h-4 w-4" />, action: onAddAdmin },
    { label: 'Create Project', icon: <FileText className="h-4 w-4" />, action: () => console.log('Create Project') },
  ];

  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  
  const serviceTypeStats = projects.reduce((acc, curr) => {
    acc[curr.serviceType] = (acc[curr.serviceType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusStats = projects.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const locationStats = projects.reduce((acc, curr) => {
    acc[curr.location] = (acc[curr.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getServiceColor = (type: string) => {
    switch (type) {
      case 'EOR': return '#3b82f6';
      case 'GPO': return '#22c55e';
      case 'Global Visa': return '#a855f7';
      case 'Contractor Service': return '#f97316';
      default: return '#64748b';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return '#22c55e';
      case 'Draft': return '#94a3b8';
      case 'Suspended': return '#f59e0b';
      case 'Closing': return '#f87171';
      default: return '#cbd5e1';
    }
  };

  const getLocationColor = (index: number) => COLORS[index % COLORS.length];

  const renderAnalysisChart = (stats: Record<string, number>, type: 'service' | 'status' | 'location') => {
    const data = Object.entries(stats).map(([name, value]) => ({ name, value }));
    const total = data.reduce((sum, item) => sum + item.value, 0);

    // Sort data by value desc
    data.sort((a, b) => b.value - a.value);

    const getColor = (name: string, index: number) => {
        if (type === 'service') return getServiceColor(name);
        if (type === 'status') return getStatusColor(name);
        return getLocationColor(index);
    };

    if (total === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-[250px] text-muted-foreground">
          <div className="text-sm">No data available</div>
        </div>
      );
    }

    return (
      <div className="flex flex-col h-full pt-2">
        <div className="h-[180px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getColor(entry.name, index)} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <div className="text-2xl font-bold text-slate-800">{total}</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Projects</div>
             </div>
        </div>
        
        <div className="mt-4 space-y-2 max-h-[120px] overflow-y-auto pr-1 custom-scrollbar">
          {data.map((entry, index) => (
            <div key={entry.name} className="flex items-center justify-between text-xs group">
              <div className="flex items-center gap-2">
                <div 
                    className="w-2.5 h-2.5 rounded-full shrink-0" 
                    style={{ backgroundColor: getColor(entry.name, index) }} 
                />
                <span className="text-slate-600 truncate max-w-[120px]" title={entry.name}>{entry.name}</span>
              </div>
              <div className="flex items-center gap-2">
                 <span className="font-medium text-slate-700">{entry.value}</span>
                 <span className="text-slate-400 text-[10px] w-8 text-right">({Math.round(entry.value / total * 100)}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Row: Analysis & Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Project Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Project Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="service" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-4 bg-slate-100/80 p-1 rounded-lg">
                <TabsTrigger 
                  value="service" 
                  className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all"
                >
                  Service Type
                </TabsTrigger>
                <TabsTrigger 
                  value="status" 
                  className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all"
                >
                  Project Status
                </TabsTrigger>
                <TabsTrigger 
                  value="location" 
                  className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all"
                >
                  Project Location
                </TabsTrigger>
              </TabsList>
              <TabsContent value="service" className="mt-0">
                {renderAnalysisChart(serviceTypeStats, 'service')}
              </TabsContent>
              <TabsContent value="status" className="mt-0">
                {renderAnalysisChart(statusStats, 'status')}
              </TabsContent>
              <TabsContent value="location" className="mt-0">
                {renderAnalysisChart(locationStats, 'location')}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* People Analysis */}
        <Card>
           <CardHeader>
            <CardTitle className="text-lg font-medium">People Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold">342</div>
                <div className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% from last month
                </div>
              </div>
              <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            
            {/* Status Breakdown */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-center border-b pb-4">
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">310</div>
                <div className="text-slate-500">Active</div>
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">24</div>
                <div className="text-slate-500">Onboard</div>
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <div className="font-semibold text-slate-700">8</div>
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

        {/* Pending Tasks */}
        <Card>
           <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-medium">Pending Tasks</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {pendingTasks.map((task) => (
                 <div key={task.id} className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                   {task.type === 'urgent' ? (
                     <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                   ) : task.type === 'warning' ? (
                     <Clock className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
                   ) : (
                     <CheckCircle2 className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
                   )}
                   <div className="flex-1">
                     <div className="text-sm font-medium text-slate-900">{task.title}</div>
                     <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                       <Calendar className="h-3 w-3" /> Due: {task.due}
                     </div>
                   </div>
                   <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                     <ExternalLink className="h-4 w-4 text-slate-400" />
                   </Button>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Actions & Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <Button 
                  key={index}
                  variant="outline" 
                  className="h-auto py-4 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all"
                  onClick={action.action}
                >
                  <div className="p-2 bg-slate-50 rounded-full group-hover:bg-primary/10">
                    {action.icon}
                  </div>
                  <span className="text-xs font-medium text-center">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="ghost" className="w-full justify-start h-auto py-2">
              <FileText className="mr-2 h-4 w-4 text-blue-500" />
              <div className="flex flex-col items-start">
                <span className="font-medium">Master Service Agreement</span>
                <span className="text-xs text-muted-foreground">PDF • 2.4 MB</span>
              </div>
              <Download className="ml-auto h-4 w-4 text-slate-400" />
            </Button>
            <Button variant="ghost" className="w-full justify-start h-auto py-2">
              <FileText className="mr-2 h-4 w-4 text-blue-500" />
              <div className="flex flex-col items-start">
                <span className="font-medium">Rate Card 2024</span>
                <span className="text-xs text-muted-foreground">XLSX • 1.1 MB</span>
              </div>
              <Download className="ml-auto h-4 w-4 text-slate-400" />
            </Button>
            <Button variant="ghost" className="w-full justify-start h-auto py-2">
              <ExternalLink className="mr-2 h-4 w-4 text-purple-500" />
              <div className="flex flex-col items-start">
                <span className="font-medium">Sharepoint Folder</span>
                <span className="text-xs text-muted-foreground">External Link</span>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
