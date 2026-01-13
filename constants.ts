import { Employee, Task, CountryTaxRule, ChatMessage, EmployeeDetailData, Project } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'prj_1',
    name: 'DE_EOR_Stripe',
    status: 'Active',
    headcount: 12,
    complianceRate: 92,
    syncStatus: 'Synced 2h ago',
    region: 'Germany',
    serviceType: 'EOR',
    entity: 'Butter Germany GmbH',
    pm: 'Sarah Jenkins',
    talents: [
      { id: 't1', name: 'Hans Müller', type: 'Employee', startDate: '2023-11-01', complianceStatus: 'Compliant' },
      { id: 't2', name: 'Lukas Weber', type: 'Employee', startDate: '2023-10-15', complianceStatus: 'Expired' },
      { id: 't3', name: 'Petra Schmidt', type: 'Contractor', startDate: '2023-12-01', complianceStatus: 'Compliant' },
    ],
    mappings: [
      { externalField: 'workday_id', butterField: 'employee_external_id', status: 'Synced' },
      { externalField: 'legal_name', butterField: 'full_name', status: 'Synced' },
      { externalField: 'cost_center', butterField: 'department', status: 'Manual' },
    ],
    activities: [
      { id: 'a1', event: 'Project Activated', timestamp: '2023-09-01 10:00', actor: 'Alex Morgan' },
      { id: 'a2', event: 'Migrated to Payroll', timestamp: '2023-10-12 14:30', actor: 'System' },
      { id: 'a3', event: 'Sync with Workday successful', timestamp: '2023-10-25 09:00', actor: 'Connector-01' },
    ]
  },
  {
    id: 'prj_2',
    name: 'US_PAY_Vercel',
    status: 'Draft',
    headcount: 0,
    complianceRate: 0,
    syncStatus: 'Never Synced',
    region: 'United States',
    serviceType: 'Payroll',
    entity: 'Butter US Inc.',
    pm: 'Michael Scott',
    talents: [],
    mappings: [],
    activities: [
      { id: 'a4', event: 'Project Created', timestamp: '2023-10-20 16:00', actor: 'Sarah Jenkins' },
    ]
  },
  {
    id: 'prj_3',
    name: 'BR_COR_Canva',
    status: 'Suspended',
    headcount: 5,
    complianceRate: 80,
    syncStatus: 'Synced 1d ago',
    region: 'Brazil',
    serviceType: 'COR',
    entity: 'Butter Brazil Ltda',
    pm: 'Adriana Lima',
    talents: [
      { id: 't4', name: 'Felipe Melo', type: 'Contractor', startDate: '2023-01-01', complianceStatus: 'Compliant' },
    ],
    mappings: [],
    activities: [
      { id: 'a5', event: 'Suspended due to missing funding', timestamp: '2023-10-24 11:00', actor: 'Finance Bot' },
    ]
  }
];

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Senior Product Designer',
    country: 'United States',
    countryCode: '🇺🇸',
    type: 'EOR',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: '6',
    name: 'Hans Müller',
    role: 'Backend Engineer',
    country: 'Germany',
    countryCode: '🇩🇪',
    type: 'Contractor',
    status: 'Onboarding',
    avatarUrl: 'https://picsum.photos/100/100?random=6'
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Frontend Engineer',
    country: 'United Kingdom',
    countryCode: '🇬🇧',
    type: 'Payroll',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: '3',
    name: 'Elena Rossi',
    role: 'Marketing Manager',
    country: 'Italy',
    countryCode: '🇮🇹',
    type: 'Contractor',
    status: 'Onboarding',
    avatarUrl: 'https://picsum.photos/100/100?random=3'
  },
  {
    id: '4',
    name: 'Kenji Tanaka',
    role: 'Backend Developer',
    country: 'Japan',
    countryCode: '🇯🇵',
    type: 'EOR',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=4'
  },
  {
    id: '5',
    name: 'Amara Osei',
    role: 'Customer Success Lead',
    country: 'Nigeria',
    countryCode: '🇳🇬',
    type: 'Contractor',
    status: 'Active',
    avatarUrl: 'https://picsum.photos/100/100?random=5'
  }
];

export const EMPLOYEE_DETAILS_MAP: Record<string, EmployeeDetailData> = {
  '1': {
    email: 'sarah.jenkins@butter.so',
    phone: '+1 (555) 0123-4567',
    startDate: 'Mar 15, 2022',
    entity: 'Butter US Inc.',
    visa: {
      type: 'H-1B Specialty Occupation',
      expiryDate: 'Dec 15, 2023',
      daysRemaining: 45,
      status: 'Warning'
    },
    contract: {
      type: 'Fixed Term (EOR)',
      renewalDate: 'Jan 15, 2024',
      noticePeriod: '30 Days'
    },
    pscRequests: [
      { id: 'psc_1', title: 'Salary Adjustment Q4', date: 'Oct 02, 2023', status: 'Open' },
      { id: 'psc_2', title: 'Address Change', date: 'Aug 10, 2023', status: 'Closed' }
    ]
  },
  '6': {
    email: 'hans.mueller@gmail.com',
    phone: '+49 151 1234 5678',
    startDate: 'Nov 01, 2023',
    entity: 'Butter Germany GmbH',
    onboardingProgress: 60,
    onboardingSteps: [
      { id: 's1', label: 'Offer Signed', status: 'completed', date: 'Oct 01' },
      { id: 's2', label: 'ID Verification', status: 'completed', date: 'Oct 03' },
      { id: 's3', label: 'Bank Details', status: 'current' },
      { id: 's4', label: 'Countersign', status: 'pending' },
      { id: 's5', label: 'Account Setup', status: 'pending' }
    ],
    outstandingTasks: [
      'Waiting for candidate to upload Insurance Proof',
      'Bank Account confirmation pending'
    ],
    activityLog: [
      { text: 'Contract sent to candidate', date: '2 days ago' },
      { text: 'Background check cleared', date: '4 days ago' },
      { text: 'Offer accepted', date: '5 days ago' }
    ]
  }
};

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Approve October Payroll',
    description: 'Final review required for US and SG teams.',
    priority: 'High',
    due: 'Today',
    type: 'Approval'
  },
  {
    id: 't2',
    title: 'Sign Elena Rossi Contract',
    description: 'EOR agreement pending signature.',
    priority: 'High',
    due: 'Tomorrow',
    type: 'Signature'
  },
  {
    id: 't3',
    title: 'Visa Expiry Alert',
    description: 'Kenji Tanaka\'s visa expires in 45 days.',
    priority: 'Medium',
    due: 'Nov 15',
    type: 'Alert'
  }
];

export const TAX_RULES: Record<string, CountryTaxRule> = {
  'China': { country: 'China', taxRate: 0.30, fixedFee: 599, currency: 'CNY' },
  'USA': { country: 'USA', taxRate: 0.15, fixedFee: 299, currency: 'USD' },
  'Singapore': { country: 'Singapore', taxRate: 0.10, fixedFee: 399, currency: 'SGD' },
  'Germany': { country: 'Germany', taxRate: 0.35, fixedFee: 649, currency: 'EUR' },
  'Brazil': { country: 'Brazil', taxRate: 0.20, fixedFee: 450, currency: 'BRL' }
};

export const INITIAL_CHAT_HISTORY: ChatMessage[] = [
  {
    id: 'msg_1',
    sender: 'user',
    text: 'What is the notice period in France?',
    timestamp: new Date(Date.now() - 100000)
  },
  {
    id: 'msg_2',
    sender: 'ai',
    text: 'In France, the notice period depends on seniority, typically between 1 to 3 months for executives. For shorter tenures, it might be 1 month.',
    timestamp: new Date(Date.now() - 80000)
  }
];