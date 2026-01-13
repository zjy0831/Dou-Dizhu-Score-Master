export type ProjectStatus = 'Draft' | 'Active' | 'Suspended' | 'Closing' | 'Archived';
export type ServiceType = 'EOR' | 'GPO' | 'Contractor Service' | 'Global Visa';

export interface ProjectTemplate {
  id: string;
  name: string;
  serviceType: ServiceType;
  description: string;
  defaultConfig: ProjectConfig;
}

export interface HRMSConfig {
  enabled: boolean;
  environment?: 'UAT' | 'Production';
  entityIntegration?: {
    companyCode: string;
    displayInPayroll: boolean;
  };
  businessSettings?: {
    contractLetterCode?: string;
    offerLetterCode?: string;
    pscLetterCode?: string;
    contractRenewalLetterCode?: string;
    resignationLetterCode?: string;
    employeeWebRoleCode: string;
    visaAttachmentTypeCode: string;
    offerAttachmentTypeCode: string;
    dependantVisaAttachmentTypeCode: string;
    timeZone: string;
    ssoUrl?: string;
  };
  payrollSettings?: {
    enabled: boolean;
    payGroupCode?: string;
    companyCode?: string;
  };
}

export interface ProjectConfig {
  payrollCycle?: {
    cutoffDay: number; // e.g., 20th of the month
    payDay: number;    // e.g., 28th of the month
    frequency: 'Monthly' | 'Bi-weekly';
  };
  currency?: string[];
  candidateManagerType?: string[];
  visaSettings?: {
    supportedEmploymentVisa?: string[];
    supportedDependantVisa?: string[];
  };
  serviceScope?: {
    allowedAllowances: string[]; // e.g., ['Transport', 'Meal']
    complianceLevel: 'Standard' | 'Strict';
  };
  alerts?: {
    visaExpiryDays: number; // e.g., 90 days
    contractRenewDays: number;
  };
  hrmsSettings?: HRMSConfig;
  supplementaryCountry?: string[];
  additionalFeeCurrency?: string[];
  invoiceSubmitter?: string;
}

export interface ProjectStats {
  headcount: number;
  monthlyCost: number;
  costVariance: number; // Percentage vs last month
  slaAchievement: number; // Percentage
  pendingTasks: number;
  complianceRisks: number;
}

export interface ProjectRoleAssignment {
  role: 'Project Manager' | 'SD' | 'OC' | 'HR' | 'Auditor';
  userId: string;
  userName: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  clientId: string;
  clientName: string; // Denormalized for display
  legalEntityId: string;
  legalEntityName: string;
  templateId?: string;
  serviceType: ServiceType;
  status: ProjectStatus;
  location: {
    region: string;
    country: string;
    flag?: string;
  };
  localService?: string;
  providerEntity?: string;
  contractSigningParty?: string;
  projectManager?: string;
  config: ProjectConfig;
  stats: ProjectStats;
  roles: ProjectRoleAssignment[];
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  projectId: string;
  action: string; // e.g., 'Status Change', 'Config Update'
  actorName: string;
  actorRole: string;
  timestamp: string;
  details: string;
  snapshot?: any; // JSON snapshot of config
}

export interface Visa {
  type: string;
  number?: string;
  issueDate?: string;
  expiryDate: string;
  issuingCountry?: string;
  renewalStatus?: 'Renewed' | 'Renewal Cancelled';
}

export interface ProjectEmployee {
  id: string;
  projectId: string;
  name: string;
  location: string;
  nationality: string;
  category: 'Local' | 'Expat';
  entity: string;
  joinDate: string;
  contractExpiryDate?: string;
  visas?: Visa[];
  exitDate?: string;
  status: 'Active' | 'Onboarding' | 'Terminated' | 'Inactive' | 'Draft' | 'Created' | 'Withdrawn';
  email: string;
  identityType?: string;
  identityNo?: string;
}

export interface ProjectContractor {
  id: string;
  projectId: string;
  name: string;
  landingServiceCountry: string;
  nationality: string;
  contractStartDate: string;
  contractEndDate: string;
  status: 'In Service' | 'Terminated' | 'Pre-Service';
  email: string;
  contractType?: string;
  contractNature?: string;
}

export interface ProjectApplicant {
  id: string;
  projectId: string;
  name: string;
  location: string;
  visaName: string;
  issueDate?: string;
  expireDate?: string;
  issuingCountry: string;
  status: 'Active' | 'Inactive';
  email: string;
  identityType?: string;
  identityNo?: string;
}

export interface ProjectRequest {
  id: string;
  projectId: string;
  requestType: string;
  subjectName: string; // Employee/Candidate/Contractor/Applicant name
  category?: 'Local' | 'Expat';
  location: string;
  joinDate?: string;
  contractExpiryDate?: string;
  visaName?: string;
  visaExpiryDate?: string;
  contractStartDate?: string;
  contractEndDate?: string;
  issueDate?: string;
  exitDate?: string;
  status: string; // e.g. "Pending Approval", "In Progress"
  progress: number; // 0-100
  stepCount: string; // e.g. "3/5"
}

export interface ProjectDocument {
  id: string;
  projectId: string;
  name: string;
  type: 'Contract' | 'Policy' | 'Invoice' | 'Other';
  uploadDate: string;
  size: string;
}
