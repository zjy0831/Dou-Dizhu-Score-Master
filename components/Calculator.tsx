import React, { useState } from 'react';
import { Calculator as CalcIcon, Info, ChevronDown } from 'lucide-react';
import { TAX_RULES } from '../constants';

export const Calculator: React.FC = () => {
  const [country, setCountry] = useState('Singapore');
  const [salary, setSalary] = useState<number>(60000);
  const [type, setType] = useState('EOR');

  const rule = TAX_RULES[country] || TAX_RULES['Singapore'];
  
  // Simple Mock Logic
  const taxAmount = salary * rule.taxRate;
  const platformFee = rule.fixedFee * 12; // Annualize monthly fee
  const totalCost = salary + taxAmount + platformFee;
  
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: rule.currency,
        maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
        <div className="text-center mb-10">
            <div className="inline-flex p-3 bg-primary-100 rounded-full text-primary-600 mb-4">
                <CalcIcon size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Global Employment Cost Estimator</h2>
            <p className="text-slate-500 mt-2 max-w-lg mx-auto">Get an instant estimate of the total cost to employ someone in a new country, including local taxes, benefits, and platform fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Input Card */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Employment Details</h3>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Country</label>
                        <div className="relative">
                            <select 
                                className="w-full appearance-none bg-gray-50 border border-gray-200 text-slate-800 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-3 pr-10"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                            >
                                {Object.keys(TAX_RULES).map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Employment Type</label>
                        <div className="grid grid-cols-2 gap-3">
                            {['EOR', 'Contractor'].map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setType(t)}
                                    className={`py-3 px-4 text-sm font-medium rounded-lg border transition-all ${
                                        type === t 
                                        ? 'bg-primary-50 border-primary-600 text-primary-700' 
                                        : 'bg-white border-gray-200 text-slate-600 hover:bg-gray-50'
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Annual Base Salary ({rule.currency})</label>
                        <input 
                            type="number"
                            value={salary}
                            onChange={(e) => setSalary(Number(e.target.value))}
                            className="w-full bg-white border border-gray-200 text-slate-800 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-3"
                        />
                    </div>
                </div>
            </div>

            {/* Result Card */}
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
                {/* Decorative blob - Pop with Accent Color */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-400 opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <div>
                    <p className="text-slate-400 font-medium text-sm uppercase tracking-wide mb-2">Total Cost to Company</p>
                    <h3 className="text-4xl font-bold text-white mb-1">{formatCurrency(totalCost)}</h3>
                    <p className="text-slate-400 text-sm">per year</p>
                </div>

                <div className="space-y-4 mt-8 border-t border-slate-700 pt-8">
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-300">Base Salary</span>
                        <span className="font-medium">{formatCurrency(salary)}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-300 flex items-center gap-2">
                            Estimated Taxes & Contributions
                            <Info size={14} className="text-slate-500" />
                        </span>
                        <span className="font-medium text-red-300">+{formatCurrency(taxAmount)}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-300">Butter Platform Fees</span>
                        <span className="font-medium text-accent-400">+{formatCurrency(platformFee)}</span>
                    </div>
                </div>

                <button className="w-full mt-8 bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg">
                    Hire in {country}
                </button>
            </div>
        </div>
    </div>
  );
};