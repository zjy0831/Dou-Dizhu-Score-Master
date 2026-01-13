import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 
  | 'SD_OC' | 'SD_OC_LEADER' | 'SUPPORTER' 
  | 'CLIENT_HR' | 'CLIENT_HR_LEADER' | 'CLIENT_ADMIN' | 'AUDIT_CONSULTANT';

export const getPortalType = (role: UserRole): 'SERVICE' | 'CLIENT' => {
  if (['SD_OC', 'SD_OC_LEADER', 'SUPPORTER'].includes(role)) return 'SERVICE';
  return 'CLIENT';
};

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isLeader: boolean;
  canManageRisk: boolean;
  portalType: 'SERVICE' | 'CLIENT';
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('SD_OC');

  const isLeader = role === 'SD_OC_LEADER' || role === 'CLIENT_HR_LEADER';
  // Supporter cannot manage risk (Suspend/Terminate)
  const canManageRisk = role !== 'SUPPORTER';
  const portalType = getPortalType(role);

  return (
    <RoleContext.Provider value={{ role, setRole, isLeader, canManageRisk, portalType }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
