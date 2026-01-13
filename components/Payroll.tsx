import React from 'react';
import { Check, ChevronRight, AlertCircle, TrendingUp, Calendar, ArrowRight } from 'lucide-react';

interface Variance {
  label: string;
  value: string;
  isPositive: boolean; // visual indicator (e.g. green vs amber)
}

interface PayCycle {
  id: string;
  country: string;
  flag: string;
  period: string;
  totalCost: string;
  status: 'Data Input' | 'Review' | 'Approval' | 'Pay Day';
  progressIndex: number; // 0-3
  dueDate: string;
  variances: Variance[];
}

export const Payroll: React.FC = () => {
  const cycles: PayCycle[] = [
    {
      id: '1',
      country: 'China',
      flag: '🇨🇳',
      period: 'October 2023 (Monthly)',
      totalCost: '¥ 452,000',
      status: 'Review',
      progressIndex: 1,
      dueDate: 'Due in 2 days',
      variances: [
        { label: 'New Hires', value: '+2 Employees', isPositive: true },
        { label: 'Salary Adjustments', value: '+¥ 15,000', isPositive: false }
      ]
    },
    {
      id: '2',
      country: 'United States',
      flag: '🇺🇸',
      period: 'Oct 1 - Oct 15 (Bi-Weekly)',
      totalCost: '$ 124,500',
      status: 'Approval',
      progressIndex: 2,
      dueDate: 'Due Today',
      variances: [
        { label: 'Commissions', value: '+$ 4,200', isPositive: true },
        { label: 'Terminations', value: '-1 Employee', isPositive: false }
      ]
    }
  ];

  const steps = ['Data Input', 'Review', 'Approval', 'Pay Day'];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Global Payroll</h2>
            <p className="text-slate-500 mt-1">Review variances and approve pay cycles for your global team.</p>
        </div>
        <button className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700">
            View Past Cycles <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid gap-6">
        {cycles.map((cycle) => (
          <div key={cycle.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            
            {/* Card Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-2xl border border-gray-100">
                  {cycle.flag}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{cycle.country} Payroll</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar size={14} />
                    {cycle.period}
                  </div>
                </div>
              </div>
              <div className="text-right">
                 <p className="text-sm text-slate-500 mb-1">Estimated Total</p>
                 <p className="text-2xl font-bold text-slate-900">{cycle.totalCost}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full z-0"></div>
                {/* Active bar width calculation: 0=10%, 1=38%, 2=65%, 3=100% approximate */}
                <div 
                    className="absolute top-1/2 left-0 h-1 bg-primary-600 -translate-y-1/2 rounded-full z-0 transition-all duration-500"
                    style={{ width: `${(cycle.progressIndex / 3) * 100}%` }}
                ></div>
                
                <div className="relative z-10 flex justify-between">
                    {steps.map((step, idx) => {
                        const isCompleted = idx <= cycle.progressIndex;
                        const isCurrent = idx === cycle.progressIndex;
                        return (
                            <div key={step} className="flex flex-col items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors bg-white ${
                                    isCompleted 
                                        ? 'border-primary-600 text-primary-600' 
                                        : 'border-gray-200 text-gray-300'
                                } ${isCurrent ? 'ring-4 ring-primary-50' : ''}`}>
                                    {isCompleted ? <Check size={14} strokeWidth={3} /> : idx + 1}
                                </div>
                                <span className={`text-xs font-medium ${isCurrent ? 'text-primary-700' : 'text-gray-400'}`}>
                                    {step}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Variance & Actions */}
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Variance Analysis Box */}
                <div className="flex-1 bg-slate-50 rounded-lg p-4 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <TrendingUp size={14} /> Variance Analysis
                    </h4>
                    <div className="space-y-2">
                        {cycle.variances.map((v, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                                <span className="text-slate-600">{v.label}</span>
                                <span className={`font-medium px-2 py-0.5 rounded ${
                                    v.isPositive 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-amber-100 text-amber-700'
                                }`}>
                                    {v.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Action Box */}
                <div className="flex flex-col justify-between items-end gap-4 min-w-[200px]">
                    <div className="flex items-center gap-2 text-sm font-medium text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                        <AlertCircle size={16} />
                        {cycle.dueDate}
                    </div>
                    <button className="w-full lg:w-auto px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm shadow-primary-200">
                        Review & Approve
                    </button>
                </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};