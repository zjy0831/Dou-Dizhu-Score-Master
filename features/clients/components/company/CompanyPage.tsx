import React, { useState } from 'react';
import { CompanyStats } from './CompanyStats';
import { CompanyProfile } from './CompanyProfile';
import { QuickActions } from './QuickActions';
import { RiskManagement } from './RiskManagement';

export const CompanyPage = () => {
  const [activeTab, setActiveTab] = useState('basic');
  const [isEditBasicInfoOpen, setIsEditBasicInfoOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <CompanyProfile 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            isEditBasicInfoOpen={isEditBasicInfoOpen}
            setIsEditBasicInfoOpen={setIsEditBasicInfoOpen}
          >
            <CompanyStats />
          </CompanyProfile>
        </div>
        <div className="xl:col-span-1 space-y-6">
          <QuickActions 
            onViewSecurity={() => setActiveTab('security')}
            onViewEntities={() => setActiveTab('entities')}
            onEditBasicInfo={() => {
              setActiveTab('basic');
              setIsEditBasicInfoOpen(true);
            }}
          />
          <RiskManagement />
        </div>
      </div>
    </div>
  );
};
