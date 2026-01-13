export type NavItem = 
  | 'Dashboard' | 'People' | 'Payroll' | 'Insights' | 'Tools' | 'Knowledge' | 'Client' | 'Project' | 'Settings'
  | 'Payments' | 'Requests' | 'Documents' | 'Compliance' | 'Access' | 'Team' | 'Company' | 'Audit' | 'Logs';

export type ProjectStatus = 'Draft' | 'Active' | 'Suspended' | 'Terminating' | 'Terminated' | 'Discarded';

export interface Talent {
  id: string;
  name: string;
  type: 'Employee' | 'Contractor';
  startDate: string;
  complianceStatus: 'Compliant' | 'Missing' | 'Expired';
}

export interface FieldMapping {
  externalField: string;
  butterField: string;
  status: 'Synced' | 'Manual';
}

export interface ProjectActivity {
  id: string;
  event: string;
  timestamp: string;
  actor: string;
}

export interface Project {
  id: string;
  name: string; // Region_Service_Client
  status: ProjectStatus;
  headcount: number;
  complianceRate: number;
  syncStatus: string;
  region: string;
  serviceType: 'EOR' | 'COR' | 'Payroll';
  entity: string;
  pm: string;
  talents: Talent[];
  mappings: FieldMapping[];
  activities: ProjectActivity[];
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  country: string;
  countryCode: string;
  type: 'EOR' | 'Payroll' | 'Contractor';
  status: 'Active' | 'Onboarding' | 'Offboarding';
  avatarUrl: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  due: string;
  type: 'Approval' | 'Signature' | 'Alert';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface CountryTaxRule {
  country: string;
  taxRate: number; 
  fixedFee: number;
  currency: string;
}

export interface OnboardingStep {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
}

export interface VisaDetails {
  type: string;
  expiryDate: string;
  daysRemaining: number;
  status: 'Good' | 'Warning' | 'Critical';
}

export interface PSCRequest {
  id: string;
  title: string;
  date: string;
  status: 'Open' | 'Closed';
}

export interface EmployeeDetailData {
  email: string;
  phone: string;
  startDate: string;
  entity: string;
  onboardingProgress?: number;
  onboardingSteps?: OnboardingStep[];
  outstandingTasks?: string[];
  activityLog?: { text: string; date: string }[];
  visa?: VisaDetails;
  contract?: { type: string; renewalDate: string; noticePeriod: string };
  pscRequests?: PSCRequest[];
}