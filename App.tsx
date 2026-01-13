import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { RoleProvider } from './contexts/RoleContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PeopleList, CreatePeoplePage, PeopleDetail } from './features/people';
import { Calculator } from './components/Calculator';
import { Payroll } from './components/Payroll';
import { Insights } from './components/Insights';
import { Knowledge } from './components/Knowledge';
import { ClientList } from './features/clients/components/ClientList';
import { ClientDetail } from './features/clients/components/ClientDetail';
import { CreateClientPage } from './features/clients/components/CreateClientPage';
import { ProjectList, CreateProjectPage, ProjectDetail } from './features/projects';
import { CompanyPage } from './features/clients/components/company/CompanyPage';
import { AIAssistant } from './components/AIAssistant';
import { NavItem } from './types';
import { Construction } from 'lucide-react';

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<NavItem>('Dashboard');

  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') setActiveTab('Dashboard');
    else if (path.startsWith('/people')) setActiveTab('People');
    else if (path.startsWith('/clients')) setActiveTab('Client');
    else if (path.startsWith('/projects')) setActiveTab('Project');
    else if (path.startsWith('/payroll')) setActiveTab('Payroll');
    else if (path.startsWith('/insights')) setActiveTab('Insights');
    else if (path.startsWith('/tools')) setActiveTab('Tools');
    else if (path.startsWith('/knowledge')) setActiveTab('Knowledge');
    else if (path.startsWith('/settings')) setActiveTab('Settings');
    // Client Portal Routes
    else if (path.startsWith('/payments')) setActiveTab('Payments');
    else if (path.startsWith('/requests')) setActiveTab('Requests');
    else if (path.startsWith('/documents')) setActiveTab('Documents');
    else if (path.startsWith('/compliance')) setActiveTab('Compliance');
    else if (path.startsWith('/access')) setActiveTab('Access');
    else if (path.startsWith('/team')) setActiveTab('Team');
    else if (path.startsWith('/company')) setActiveTab('Company');
    else if (path.startsWith('/audit')) setActiveTab('Audit');
    else if (path.startsWith('/logs')) setActiveTab('Logs');
  }, [location]);

  const handleTabChange = (tab: NavItem) => {
    setActiveTab(tab);
    switch (tab) {
      case 'Dashboard': navigate('/'); break;
      case 'People': navigate('/people'); break;
      case 'Client': navigate('/clients'); break;
      case 'Project': navigate('/projects'); break;
      case 'Payroll': navigate('/payroll'); break;
      case 'Insights': navigate('/insights'); break;
      case 'Tools': navigate('/tools'); break;
      case 'Knowledge': navigate('/knowledge'); break;
      case 'Settings': navigate('/settings'); break;
      // Client Portal Routes
      case 'Payments': navigate('/payments'); break;
      case 'Requests': navigate('/requests'); break;
      case 'Documents': navigate('/documents'); break;
      case 'Compliance': navigate('/compliance'); break;
      case 'Access': navigate('/access'); break;
      case 'Team': navigate('/team'); break;
      case 'Company': navigate('/company'); break;
      case 'Audit': navigate('/audit'); break;
      case 'Logs': navigate('/logs'); break;
      default: navigate('/');
    }
  };

  const ConstructionPage = ({ module }: { module: string }) => (
    <div className="flex flex-col items-center justify-center h-96 text-slate-400 animate-fade-in">
        <Construction size={48} className="mb-4 text-primary-300" />
        <h2 className="text-lg font-medium text-slate-600">This module is under construction</h2>
        <p className="text-sm">Check back later for updates to the {module} module.</p>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={
          activeTab === 'Client' ? 'Clients' : 
          activeTab === 'Project' ? 'Projects' : 
          activeTab === 'Payments' ? 'CoR Payments' :
          activeTab === 'Access' ? 'Access Control' :
          activeTab === 'Knowledge' ? 'Knowledge Hub' :
          activeTab
        } />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-full mx-auto w-full">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/people" element={<PeopleList />} />
              <Route path="/people/create" element={<CreatePeoplePage />} />
              <Route path="/people/:id" element={<PeopleDetail />} />
              <Route path="/clients" element={<ClientList />} />
              <Route path="/clients/create" element={<CreateClientPage />} />
              <Route path="/clients/new" element={<CreateClientPage />} />
              <Route path="/clients/:id" element={<ClientDetail />} />
              <Route path="/projects" element={<ProjectList />} />
              <Route path="/projects/create" element={<CreateProjectPage />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/payroll" element={<Payroll />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/tools" element={<Calculator />} />
              <Route path="/knowledge" element={<Knowledge />} />
              
              {/* Client Portal Routes */}
              <Route path="/payments" element={<ConstructionPage module="CoR Payments" />} />
              <Route path="/requests" element={<ConstructionPage module="Requests" />} />
              <Route path="/documents" element={<ConstructionPage module="Documents" />} />
              <Route path="/compliance" element={<ConstructionPage module="Compliance" />} />
              <Route path="/access" element={<ConstructionPage module="Access Control" />} />
              <Route path="/team" element={<ConstructionPage module="Team" />} />
              <Route path="/company" element={<CompanyPage />} />
              <Route path="/audit" element={<ConstructionPage module="Audit" />} />
              <Route path="/logs" element={<ConstructionPage module="Logs" />} />
              <Route path="/settings" element={<ConstructionPage module="Settings" />} />
              
              <Route path="*" element={<ConstructionPage module={activeTab} />} />
            </Routes>
          </div>
        </main>
      </div>

      <AIAssistant />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <RoleProvider>
        <AppContent />
      </RoleProvider>
    </BrowserRouter>
  );
};

export default App;