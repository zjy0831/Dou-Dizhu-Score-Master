import React from 'react';
import { Users, TrendingUp, Globe, ArrowUpRight, DollarSign } from 'lucide-react';
import { StatsCard } from './StatsCard';

export const Insights: React.FC = () => {
  // Simple CSS Bar Chart Data (Heights in %)
  const costTrend = [
    { label: 'May', height: '45%', value: '$720k' },
    { label: 'Jun', height: '52%', value: '$750k' },
    { label: 'Jul', height: '48%', value: '$740k' },
    { label: 'Aug', height: '65%', value: '$810k' },
    { label: 'Sep', height: '70%', value: '$835k' },
    { label: 'Oct', height: '85%', value: '$890k' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-800">Workforce Insights</h2>
        
        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard 
                title="Avg. Cost Per Head"
                value="$5,938"
                trend="+2.1%"
                trendUp={true}
                icon={<DollarSign size={24} />}
            />
             <StatsCard 
                title="Retention Rate"
                value="96.2%"
                trend="-0.5%"
                trendUp={false}
                icon={<Users size={24} />}
            />
             <StatsCard 
                title="Diversity Score"
                value="78/100"
                trend="+4 pts"
                trendUp={true}
                icon={<Globe size={24} />}
            />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cost Trend Chart */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800">Total Employment Cost</h3>
                    <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium">
                        <TrendingUp size={16} />
                        +12% vs last 6 months
                    </div>
                </div>
                
                {/* CSS Bar Chart */}
                <div className="h-64 flex items-end justify-between gap-4 px-2 pt-8">
                    {costTrend.map((item) => (
                        <div key={item.label} className="flex-1 flex flex-col items-center gap-2 group">
                            <div className="relative w-full max-w-[40px] bg-primary-50 rounded-t-md h-full flex items-end overflow-hidden">
                                <div 
                                    className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-md transition-all duration-700 group-hover:opacity-90 relative"
                                    style={{ height: item.height }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {item.value}
                                    </div>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-slate-500">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                {/* Headcount Distribution */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Headcount by Region</h3>
                    
                    {/* Stacked Bar Visual */}
                    <div className="w-full h-4 bg-gray-100 rounded-full flex overflow-hidden mb-4">
                        <div className="h-full bg-primary-600" style={{ width: '40%' }} title="USA (40%)"></div>
                        <div className="h-full bg-accent-400" style={{ width: '30%' }} title="China (30%)"></div>
                        <div className="h-full bg-emerald-500" style={{ width: '15%' }} title="Brazil (15%)"></div>
                        <div className="h-full bg-slate-300" style={{ width: '15%' }} title="Others (15%)"></div>
                    </div>

                    {/* Legend */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'USA', val: '40%', color: 'bg-primary-600' },
                            { label: 'China', val: '30%', color: 'bg-accent-400' },
                            { label: 'Brazil', val: '15%', color: 'bg-emerald-500' },
                            { label: 'Others', val: '15%', color: 'bg-slate-300' }
                        ].map(region => (
                            <div key={region.label} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${region.color}`}></span>
                                    <span className="text-sm text-slate-600 font-medium">{region.label}</span>
                                </div>
                                <span className="text-sm font-bold text-slate-800">{region.val}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Diversity Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-xl shadow-md text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                <Users size={20} className="text-accent-400" />
                            </div>
                            <span className="text-xs font-bold bg-accent-400 text-slate-900 px-2 py-1 rounded">Q4 GOAL</span>
                        </div>
                        <h4 className="text-slate-300 text-sm font-medium mb-1">Female Leadership Growth</h4>
                        <div className="flex items-end gap-2">
                            <h3 className="text-3xl font-bold">+12%</h3>
                            <span className="text-sm text-green-400 mb-1 flex items-center">
                                <ArrowUpRight size={16} /> Exceeding Target
                            </span>
                        </div>
                    </div>
                    {/* Decorative Blob */}
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-600 rounded-full blur-2xl opacity-50"></div>
                </div>
            </div>
        </div>
    </div>
  );
};