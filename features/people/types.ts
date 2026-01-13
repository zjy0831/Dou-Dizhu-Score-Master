export type ServiceType = 'EOR' | 'COR' | 'GlobalVisa' | 'GPO';

export type EORStatus = 'Draft' | 'Created' | 'Onboarding' | 'Withdrawn' | 'Active' | 'Inactive';
export type CORStatus = 'Pre-Service' | 'In Service' | 'Terminated';
export type VisaStatus = 'Active' | 'Inactive';

export type PersonStatus = EORStatus | CORStatus | VisaStatus;

export interface Person {
  id: string;
  name: string;
  avatarUrl?: string;
  locationFlag?: string;
  nationalityFlag?: string;
  serviceType: ServiceType;
  status: PersonStatus;
  location: string; // Country Code or Name
  nationality: string; // Country Code or Name
  email: string;
  jobTitle?: string;

  // EOR specific
  entity?: string;
  joinDate?: string;
  contractExp?: string;
  visaExp?: string;
  exitDate?: string;
  category?: 'LOCAL' | 'EXPAT';

  // COR specific
  contractStart?: string;
  contractEnd?: string;
  
  // Visa specific
  visaName?: string;
  issueDate?: string;
  expireDate?: string;
  issuingCountry?: string;
  
  // System info
  dataHosting?: string;
}

export interface ServiceRequest {
  id: string;
  type: string;
  status: string;
  assignee?: string;
  date: string;
}

export interface ContractRecord {
  id: string;
  // EOR specific
  contractNature?: string; // Contract Nature
  contractType?: string; // Contract Type
  startDate: string; // Contract Date Start / Contract Start Date
  endDate?: string; // End Date / Contract End Date
  attachment?: string; // Contract Attachment / Independent Contractor Agreement
  
  // COR specific
  paymentDate?: string; // BIPO Payment Date
  feeCurrency?: string; // Fee Currency
  contractorFee?: number; // Contractor Fee
}

export interface VisaRecord {
  id: string;
  identityType: string; // Identity Type
  identityNo: string; // Identity No
  issuingCountry?: string; // Issuing Country/Region
  issueDate: string; // Issue Date
  expireDate: string; // Expire Date
  attachment: string; // Work Visa Attachment
}

export interface BankInfo {
  name: string;
  bankCountry: string;
  bankName: string;
  accountHolder: string;
  accountType?: string;
  recipientType?: string;
  accountNumber: string;
  iban?: string;
  swiftCode?: string;
  remittanceInfo?: string;
  currency?: string;
  branchName?: string;
  branchAddress?: string;
  attachment?: string;
}

export interface PersonDetail extends Person {
  // Personal Info
  dob?: string;
  gender?: string;
  phone?: string;
  address?: string;
  identityDocumentType?: string;
  identityDocumentNo?: string;
  
  // Job Info
  department?: string;
  reportingLine?: string;
  costCenter?: string;
  probation?: string;
  noticePeriod?: string;
  employmentType?: string;
  
  // Compensation
  effectiveDate?: string;
  payMode?: string;
  payType?: string;
  salaryCurrency?: string;
  monthlyGrossSalary?: number;
  paymentMethod?: string;
  commission?: string;
  otherAllowances?: string;
  
  // Lists
  contractRecords?: ContractRecord[];
  visaRecords?: VisaRecord[];
  serviceRequests?: {
    ongoing: ServiceRequest[];
    completed: ServiceRequest[];
  };
  
  // COR
  bankInfo?: BankInfo;
  project?: string;
  client?: string;
  
  // Visa
  applicationStatus?: string;
  sponsorEntity?: string;
}
