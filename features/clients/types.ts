export type ClientStatus = 
  | 'Draft' 
  | 'Onboarding' 
  | 'Active' 
  | 'Suspended' 
  | 'Terminating' 
  | 'Terminated';

export type ServiceType = 'EOR' | 'GPO' | 'Global Visa' | 'Contractor Service';

export interface LegalEntity {
  id: string;
  name: string;
  entityCode: string;
  country: string;
  address: string;
  registrationNumber?: string;
}

export interface ClientStats {
  monthlyHires: number;
  monthlyTerminations: number;
  pendingRequests: number;
  complianceAlerts: number;
  nps?: number; // Net Promoter Score
  revenueShare?: number; // Percentage
  totalEmployees: number;
}

export interface ClientRiskConfig {
  ssoEnabled: boolean;
  force2FA: boolean;
  msaEffectiveDate: string;
  msaExpiryDate: string;
  msaStatus: 'Valid' | 'Expiring' | 'Expired';
  
  // SSO Details
  ssoPlatform?: 'AAD' | 'Okta' | 'Google';
  ssoProtocol?: 'OIDC' | 'SAML';
  clientContactEmail?: string;
  issuerUri?: string;
  clientId?: string;
  clientSecret?: string;
  expirationDate?: string;
  ssoStatus?: 'Active' | 'Inactive';
}

export interface Client {
  id: string;
  name: string; // Display (Alias) Name
  fullName: string; // Full Name
  clientCode: string;
  logoUrl?: string;
  status: ClientStatus;
  serviceType: ServiceType[];
  companyLocation: string; // Replaces country/Headquarters
  legalEntities: LegalEntity[];
  stats: ClientStats;
  riskConfig: ClientRiskConfig;
  createdAt: string;
  updatedAt: string;
  contactPerson: {
    name: string;
    email: string;
    phone: string;
    phonePrefix?: string;
    effectiveStartDate?: string;
    effectiveEndDate?: string;
    loginBy?: 'SSO' | 'Butter Account';
    allowedSwitchSystem?: 'All' | 'HRMS' | 'Athena';
    location?: string;
    timeZone?: string;
    language?: string;
  };
}
