import React, { useState } from 'react';
import { Search, Book, ChevronRight, FileText, Globe, Scale } from 'lucide-react';

export const Knowledge: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const countries = [
    { name: 'France', flag: '🇫🇷', region: 'EMEA', topics: ['CDI Contracts', 'Termination Rules', '35h Work Week'] },
    { name: 'China', flag: '🇨🇳', region: 'APAC', topics: ['Labor Law 2024', 'Social Insurance', 'Housing Fund'] },
    { name: 'Brazil', flag: '🇧🇷', region: 'LATAM', topics: ['13th Month Salary', 'FGTS', 'Vacation Bonus'] },
    { name: 'Germany', flag: '🇩🇪', region: 'EMEA', topics: ['Works Council', 'Sick Leave', 'Data Privacy'] },
    { name: 'USA', flag: '🇺🇸', region: 'NAM', topics: ['At-Will Employment', 'Health Benefits', '401(k) Rules'] },
    { name: 'Singapore', flag: '🇸🇬', region: 'APAC', topics: ['CPF Contributions', 'MOM Guidelines', 'Employment Act'] },
  ];

  const filteredCountries = countries.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="animate-fade-in space-y-8">
        
        {/* Search Hero */}
        <div className="bg-primary-50 rounded-2xl p-10 text-center border border-primary-100">
            <h2 className="text-3xl font-bold text-slate-800 mb-3">Global Knowledge Hub</h2>
            <p className="text-slate-500 mb-8 max-w-xl mx-auto">Access verified hiring guides, tax rules, and compliance checklists for over 100 countries.</p>
            
            <div className="max-w-2xl mx-auto relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                <input 
                    type="text" 
                    placeholder="Search for a country, policy, or tax rule..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 shadow-sm focus:ring-4 focus:ring-primary-100 focus:border-primary-500 focus:outline-none transition-all text-slate-800"
                />
            </div>
        </div>

        {/* Quick Access Categories */}
        <div className="flex flex-wrap gap-4 justify-center">
            {['Hiring Checklists', 'Tax Calculators', 'Contract Templates', 'Visa Guides'].map(tag => (
                <button key={tag} className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-600 hover:border-primary-300 hover:text-primary-600 transition-colors shadow-sm">
                    {tag}
                </button>
            ))}
        </div>

        {/* Country Grid */}
        <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4">Browse by Country</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCountries.map((country) => (
                    <div key={country.name} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-300 hover:shadow-md transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-2xl border border-gray-100 group-hover:scale-110 transition-transform">
                                {country.flag}
                            </div>
                            <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded uppercase tracking-wide">
                                {country.region}
                            </span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-primary-600 transition-colors">
                            {country.name}
                        </h4>
                        
                        <div className="space-y-2 mb-4">
                            {country.topics.map(topic => (
                                <div key={topic} className="flex items-center gap-2 text-sm text-slate-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-400"></div>
                                    {topic}
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center text-sm font-medium text-primary-600 mt-auto">
                            View Guide <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};