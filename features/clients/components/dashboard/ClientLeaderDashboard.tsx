import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { TrendingUp, TrendingDown, Map, PieChart, Users, DollarSign } from 'lucide-react';

export const ClientLeaderDashboard: React.FC = () => {
  return (
    <div className="mb-8 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Global Operational Overview</h2>
        <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Last Updated: Today, 10:00 AM
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500">Net Growth Rate</span>
              <TrendingUp className="text-emerald-500 h-4 w-4" />
            </div>
            <div className="text-2xl font-bold text-slate-900">+12.5%</div>
            <p className="text-xs text-slate-500 mt-1">vs. last quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
             <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500">Avg. NPS Score</span>
              <div className="text-amber-500 h-4 w-4 font-bold text-xs">NPS</div>
            </div>
            <div className="text-2xl font-bold text-slate-900">72</div>
            <p className="text-xs text-emerald-600 mt-1">↑ 4.2 points</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500">Churn Rate</span>
              <TrendingDown className="text-rose-500 h-4 w-4" />
            </div>
            <div className="text-2xl font-bold text-slate-900">1.2%</div>
            <p className="text-xs text-emerald-600 mt-1">↓ 0.5% (Improved)</p>
          </CardContent>
        </Card>
        
        <Card>
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-500">Total Revenue</span>
                <DollarSign className="text-blue-500 h-4 w-4" />
                </div>
                <div className="text-2xl font-bold text-slate-900">$4.2M</div>
                <p className="text-xs text-slate-500 mt-1">Monthly Recurring</p>
            </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="h-80">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Map size={18} className="text-slate-400" />
              Regional Heatmap (Top 5)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {[
                    { country: 'Singapore', count: 142, growth: '+15%', percent: 85 },
                    { country: 'China', count: 89, growth: '+8%', percent: 60 },
                    { country: 'Vietnam', count: 64, growth: '+22%', percent: 45 },
                    { country: 'Australia', count: 45, growth: '+5%', percent: 30 },
                    { country: 'Thailand', count: 32, growth: '+12%', percent: 20 },
                ].map((item) => (
                    <div key={item.country} className="space-y-1">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium text-slate-700">{item.country}</span>
                            <span className="text-slate-500">{item.count} Clients <span className="text-emerald-600 text-xs ml-1">({item.growth})</span></span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${item.percent}%` }} />
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="h-80">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <PieChart size={18} className="text-slate-400" />
              Service Line Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="relative w-48 h-48 rounded-full border-8 border-slate-100 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-indigo-500 border-r-transparent border-b-transparent rotate-45" />
                <div className="text-center">
                    <div className="text-3xl font-bold text-slate-800">65%</div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">EOR Services</div>
                </div>
            </div>
            <div className="ml-8 space-y-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full" />
                    <span className="text-sm text-slate-600">EOR (Employer of Record)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-slate-200 rounded-full" />
                    <span className="text-sm text-slate-600">GPO (Global Payroll)</span>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-400 rounded-full" />
                    <span className="text-sm text-slate-600">Immigration Support</span>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
