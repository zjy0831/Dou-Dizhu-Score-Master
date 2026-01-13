import { Project, ProjectTemplate, AuditLog, ProjectEmployee, ProjectContractor, ProjectApplicant, ProjectRequest, ProjectDocument } from './types';

export const mockEmployees: ProjectEmployee[] = [
  {
    id: 'emp-001',
    projectId: 'prj-001',
    name: 'John Doe',
    location: 'Singapore',
    nationality: 'Singaporean',
    category: 'Local',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-02-01',
    contractExpiryDate: '2026-03-01',
    status: 'Active',
    email: 'john.doe@acme.com',
    identityType: 'NRIC',
    identityNo: 'S1234567A',
    visas: [
      {
        type: 'Employment Pass',
        expiryDate: '2026-02-28',
        issueDate: '2023-03-01',
        issuingCountry: 'Singapore'
      }
    ]
  },
  {
    id: 'emp-002',
    projectId: 'prj-001',
    name: 'Jane Smith',
    location: 'Singapore',
    nationality: 'American',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-03-15',
    contractExpiryDate: '2026-02-28',
    visas: [
      {
        type: 'Employment Pass',
        expiryDate: '2026-02-15', // Expiring soon
        issueDate: '2023-03-01',
        issuingCountry: 'Singapore',
        renewalStatus: 'Renewed'
      },
      {
        type: 'Dependent Pass', // Hypothetical scenario where she might have another pass or permit
        expiryDate: '2026-02-20', // Also expiring soon
        issueDate: '2023-03-01',
        issuingCountry: 'Singapore',
        renewalStatus: 'Renewal Cancelled'
      }
    ],
    status: 'Active',
    email: 'jane.smith@acme.com',
    identityType: 'Passport',
    identityNo: 'P12345678'
  },
  {
    id: 'emp-003',
    projectId: 'prj-001',
    name: 'Robert Brown',
    location: 'Singapore',
    nationality: 'British',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-12-01',
    status: 'Onboarding',
    email: 'robert.brown@acme.com',
    identityType: 'Passport',
    identityNo: 'P87654321'
  },
  // Generated Mock Data for Pagination
  {
    id: 'emp-004',
    projectId: 'prj-001',
    name: 'Michael Chen',
    location: 'Singapore',
    nationality: 'Malaysian',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-06-01',
    contractExpiryDate: '2025-06-01',
    status: 'Active',
    email: 'michael.chen@acme.com',
    visas: [{ type: 'Employment Pass', expiryDate: '2025-05-31', issueDate: '2023-06-01', issuingCountry: 'Singapore' }]
  },
  {
    id: 'emp-005',
    projectId: 'prj-001',
    name: 'Sarah Lee',
    location: 'Singapore',
    nationality: 'Singaporean',
    category: 'Local',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-07-15',
    contractExpiryDate: '2026-07-14',
    status: 'Active',
    email: 'sarah.lee@acme.com'
  },
  {
    id: 'emp-006',
    projectId: 'prj-001',
    name: 'David Wilson',
    location: 'Singapore',
    nationality: 'Australian',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-08-01',
    contractExpiryDate: '2025-08-01',
    status: 'Active',
    email: 'david.wilson@acme.com',
    visas: [{ type: 'Employment Pass', expiryDate: '2025-07-31', issueDate: '2023-08-01', issuingCountry: 'Singapore' }]
  },
  {
    id: 'emp-007',
    projectId: 'prj-001',
    name: 'Emily Zhang',
    location: 'Singapore',
    nationality: 'Chinese',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-09-01',
    contractExpiryDate: '2025-09-01',
    status: 'Active',
    email: 'emily.zhang@acme.com',
    visas: [{ type: 'S Pass', expiryDate: '2025-08-31', issueDate: '2023-09-01', issuingCountry: 'Singapore' }]
  },
  {
    id: 'emp-008',
    projectId: 'prj-001',
    name: 'James Kumar',
    location: 'Singapore',
    nationality: 'Indian',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-10-01',
    contractExpiryDate: '2025-10-01',
    status: 'Active',
    email: 'james.kumar@acme.com',
    visas: [{ type: 'Employment Pass', expiryDate: '2025-09-30', issueDate: '2023-10-01', issuingCountry: 'Singapore' }]
  },
  {
    id: 'emp-009',
    projectId: 'prj-001',
    name: 'Lisa Wong',
    location: 'Singapore',
    nationality: 'Singaporean',
    category: 'Local',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2023-11-01',
    contractExpiryDate: '2026-11-01',
    status: 'Active',
    email: 'lisa.wong@acme.com'
  },
  {
    id: 'emp-010',
    projectId: 'prj-001',
    name: 'Tom Baker',
    location: 'Singapore',
    nationality: 'British',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-01-01',
    status: 'Onboarding',
    email: 'tom.baker@acme.com'
  },
  {
    id: 'emp-011',
    projectId: 'prj-001',
    name: 'Maria Garcia',
    location: 'Singapore',
    nationality: 'Spanish',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-01-15',
    status: 'Onboarding',
    email: 'maria.garcia@acme.com'
  },
  {
    id: 'emp-012',
    projectId: 'prj-001',
    name: 'Kevin Park',
    location: 'Singapore',
    nationality: 'Korean',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-02-01',
    status: 'Active',
    email: 'kevin.park@acme.com'
  },
  {
    id: 'emp-013',
    projectId: 'prj-001',
    name: 'Amanda Thomas',
    location: 'Singapore',
    nationality: 'American',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2022-01-01',
    contractExpiryDate: '2024-01-01',
    status: 'Inactive',
    exitDate: '2024-01-01',
    email: 'amanda.thomas@acme.com'
  },
  // Additional Mock Data for Varied Statuses
  {
    id: 'emp-014',
    projectId: 'prj-001',
    name: 'Candidate Draft',
    location: 'Singapore',
    nationality: 'Singaporean',
    category: 'Local',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-03-01',
    status: 'Draft',
    email: 'draft@acme.com'
  },
  {
    id: 'emp-015',
    projectId: 'prj-001',
    name: 'Candidate Created',
    location: 'Singapore',
    nationality: 'Malaysian',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-03-15',
    status: 'Created',
    email: 'created@acme.com'
  },
  {
    id: 'emp-016',
    projectId: 'prj-001',
    name: 'Candidate Withdrawn',
    location: 'Singapore',
    nationality: 'British',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2024-04-01',
    status: 'Withdrawn',
    email: 'withdrawn@acme.com'
  },
  {
    id: 'emp-017',
    projectId: 'prj-001',
    name: 'Inactive Employee',
    location: 'Singapore',
    nationality: 'Indian',
    category: 'Expat',
    entity: 'Acme SG Pte Ltd',
    joinDate: '2022-05-01',
    contractExpiryDate: '2023-05-01',
    status: 'Inactive',
    email: 'inactive@acme.com'
  }
];

export const mockContractors: ProjectContractor[] = [
  {
    id: 'cnt-001',
    projectId: 'prj-001', // Moved to prj-001 to show in alerts
    name: 'Mike Developer',
    landingServiceCountry: 'Vietnam',
    nationality: 'Vietnamese',
    contractStartDate: '2025-06-01',
    contractEndDate: '2026-01-30', // Expiring soon
    status: 'In Service',
    email: 'mike@dev.com',
    contractType: 'Service Agreement',
    contractNature: 'IT Services'
  }
];

export const mockApplicants: ProjectApplicant[] = [
  {
    id: 'app-001',
    projectId: 'prj-003',
    name: 'Chen Wei',
    location: 'China',
    visaName: 'Work Permit',
    issuingCountry: 'China',
    status: 'Active',
    email: 'chen.wei@global.com',
    issueDate: '2023-10-01',
    expireDate: '2024-10-01',
    identityType: 'Passport',
    identityNo: 'G12345678'
  }
];

export const mockRequests: ProjectRequest[] = [
  {
    id: 'req-001',
    projectId: 'prj-001',
    requestType: 'Onboarding',
    subjectName: 'Alice New',
    category: 'Local',
    location: 'Singapore',
    joinDate: '2023-11-01',
    status: 'In Progress',
    progress: 60,
    stepCount: '3/5'
  },
  {
    id: 'req-002',
    projectId: 'prj-003',
    requestType: 'Visa Application',
    subjectName: 'Chen Wei',
    location: 'China',
    visaName: 'Work Permit',
    status: 'Pending Approval',
    progress: 40,
    stepCount: '2/4'
  }
];

export const mockDocuments: ProjectDocument[] = [
  {
    id: 'doc-001',
    projectId: 'prj-001',
    name: 'Master Service Agreement.pdf',
    type: 'Contract',
    uploadDate: '2023-01-15',
    size: '2.4 MB'
  },
  {
    id: 'doc-002',
    projectId: 'prj-001',
    name: 'Employee Handbook SG.pdf',
    type: 'Policy',
    uploadDate: '2023-01-20',
    size: '1.1 MB'
  }
];

export const mockTemplates: ProjectTemplate[] = [
  {
    id: 'tpl-eor-std',
    name: 'EOR Template',
    serviceType: 'EOR',
    description: 'Standard EOR setup for APAC region with monthly payroll.',
    defaultConfig: {
      payrollCycle: { cutoffDay: 20, payDay: 28, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: ['Transport', 'Meal', 'Phone'], complianceLevel: 'Standard' },
      alerts: { visaExpiryDays: 90, contractRenewDays: 60 },
      currency: ['SGD'],
      candidateManagerType: ['Line Manager'],
      visaSettings: { supportedEmploymentVisa: ['EP'], supportedDependantVisa: ['DP'] }
    }
  },
  {
    id: 'tpl-gpo-eu',
    name: 'GPO Template',
    serviceType: 'GPO',
    description: 'Payroll processing only for European entities.',
    defaultConfig: {
      payrollCycle: { cutoffDay: 15, payDay: 25, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: [], complianceLevel: 'Strict' },
      alerts: { visaExpiryDays: 60, contractRenewDays: 45 },
      hrmsSettings: { enabled: false }
    }
  },
  {
    id: 'tpl-visa-global',
    name: 'Global Visa Template',
    serviceType: 'Global Visa',
    description: 'Visa and immigration support services.',
    defaultConfig: {
      payrollCycle: { cutoffDay: 0, payDay: 0, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: [], complianceLevel: 'Strict' },
      alerts: { visaExpiryDays: 90, contractRenewDays: 0 },
      currency: ['USD'],
      visaSettings: { supportedEmploymentVisa: ['EP'], supportedDependantVisa: ['DP'] }
    }
  },
  {
    id: 'tpl-cor-std',
    name: 'Contractor Service (COR) Template',
    serviceType: 'Contractor Service',
    description: 'Independent contractor management and payments.',
    defaultConfig: {
      payrollCycle: { cutoffDay: 25, payDay: 5, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: [], complianceLevel: 'Standard' },
      alerts: { visaExpiryDays: 0, contractRenewDays: 30 },
      supplementaryCountry: ['Singapore', 'China'],
      additionalFeeCurrency: ['USD'],
      invoiceSubmitter: 'Contractor'
    }
  }
];

export const mockProjects: Project[] = [
  {
    id: 'prj-001',
    name: 'Acme SG EOR Expansion',
    code: 'ACME-SG-01',
    clientId: 'c1',
    clientName: 'Acme Corp',
    legalEntityId: 'le-sg-01',
    legalEntityName: 'Acme SG Pte Ltd',
    templateId: 'tpl-eor-std',
    serviceType: 'EOR',
    status: 'Active',
    location: { region: 'APAC', country: 'Singapore', flag: '🇸🇬' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO Service SG',
    contractSigningParty: 'BIPO SG',
    projectManager: 'Alice PM',
    config: {
      payrollCycle: { cutoffDay: 20, payDay: 28, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: ['Transport'], complianceLevel: 'Standard' },
      alerts: { visaExpiryDays: 90, contractRenewDays: 60 },
      currency: ['SGD'],
      hrmsSettings: { enabled: true, environment: 'Production' }
    },
    stats: {
      headcount: 12,
      monthlyCost: 50000,
      costVariance: 5,
      slaAchievement: 98,
      pendingTasks: 3,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u1', userName: 'Alice PM' },
      { role: 'SD', userId: 'u2', userName: 'Bob SD' }
    ],
    createdAt: '2023-01-01T10:00:00Z',
    updatedAt: '2023-01-10T15:30:00Z'
  },
  {
    id: 'prj-002',
    name: 'Acme UK GPO',
    code: 'ACME-UK-01',
    clientId: 'c1',
    clientName: 'Acme Corp',
    legalEntityId: 'le-uk-01',
    legalEntityName: 'Acme UK Ltd',
    templateId: 'tpl-gpo-eu',
    serviceType: 'GPO',
    status: 'Draft',
    location: { region: 'EMEA', country: 'United Kingdom', flag: '🇬🇧' },
    localService: 'LS-Premium',
    providerEntity: 'BIPO Entity_UK',
    contractSigningParty: 'BIPO UK',
    projectManager: 'Charlie PM',
    config: {
      payrollCycle: { cutoffDay: 15, payDay: 25, frequency: 'Monthly' },
      serviceScope: { allowedAllowances: [], complianceLevel: 'Strict' },
      alerts: { visaExpiryDays: 60, contractRenewDays: 45 }
    },
    stats: {
      headcount: 45,
      monthlyCost: 120000,
      costVariance: 0,
      slaAchievement: 100,
      pendingTasks: 8,
      complianceRisks: 1
    },
    roles: [
      { role: 'Project Manager', userId: 'u3', userName: 'Charlie PM' }
    ],
    createdAt: '2023-09-01T09:00:00Z',
    updatedAt: '2023-09-05T11:00:00Z'
  },
  {
    id: 'prj-003',
    name: 'Global Visa Support - CN',
    code: 'GVS-CN-01',
    clientId: 'c3',
    clientName: 'Global Corp',
    legalEntityId: 'le-cn-01',
    legalEntityName: 'Global CN Ltd',
    serviceType: 'Global Visa',
    status: 'Draft',
    location: { region: 'APAC', country: 'China', flag: '🇨🇳' },
    localService: 'LS-Standard',
    contractSigningParty: 'BIPO Shanghai',
    projectManager: 'David PM',
    config: {
      currency: ['CNY'],
      visaSettings: { supportedEmploymentVisa: ['Work Permit'], supportedDependantVisa: ['S1', 'S2'] }
    },
    stats: {
      headcount: 5,
      monthlyCost: 8000,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 2,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u4', userName: 'David PM' }
    ],
    createdAt: '2023-10-01T09:00:00Z',
    updatedAt: '2023-10-01T09:00:00Z'
  },
  {
    id: 'prj-004',
    name: 'Tech Contractors VN',
    code: 'COR-VN-01',
    clientId: 'c4',
    clientName: 'Tech Solutions',
    legalEntityId: 'le-vn-01',
    legalEntityName: 'Tech VN Ltd',
    templateId: 'tpl-cor-std',
    serviceType: 'Contractor Service',
    status: 'Active',
    location: { region: 'APAC', country: 'Vietnam', flag: '🇻🇳' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO Vietnam',
    contractSigningParty: 'BIPO Vietnam',
    projectManager: 'Evan PM',
    config: {
      payrollCycle: { cutoffDay: 25, payDay: 5, frequency: 'Monthly' },
      currency: ['VND', 'USD']
    },
    stats: {
      headcount: 8,
      monthlyCost: 25000,
      costVariance: 2,
      slaAchievement: 99,
      pendingTasks: 1,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u5', userName: 'Evan PM' }
    ],
    createdAt: '2023-11-15T08:00:00Z',
    updatedAt: '2023-11-20T10:00:00Z'
  },
  {
    id: 'prj-005',
    name: 'Payroll Services TH',
    code: 'PY-TH-01',
    clientId: 'c5',
    clientName: 'Thai Retail Co',
    legalEntityId: 'le-th-01',
    legalEntityName: 'Thai Retail Co Ltd',
    serviceType: 'GPO',
    status: 'Active',
    location: { region: 'APAC', country: 'Thailand', flag: '🇹🇭' },
    localService: 'LS-Basic',
    contractSigningParty: 'BIPO Thailand',
    projectManager: 'Fiona PM',
    config: {
      payrollCycle: { cutoffDay: 20, payDay: 30, frequency: 'Monthly' },
      currency: ['THB']
    },
    stats: {
      headcount: 150,
      monthlyCost: 15000,
      costVariance: 0,
      slaAchievement: 97,
      pendingTasks: 5,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u6', userName: 'Fiona PM' }
    ],
    createdAt: '2023-08-10T11:00:00Z',
    updatedAt: '2023-08-15T14:00:00Z'
  },
  {
    id: 'prj-006',
    name: 'EOR Japan Expansion',
    code: 'EOR-JP-02',
    clientId: 'c2',
    clientName: 'Sushi Tech',
    legalEntityId: 'le-jp-01',
    legalEntityName: 'Sushi Tech JP',
    templateId: 'tpl-eor-std',
    serviceType: 'EOR',
    status: 'Suspended',
    location: { region: 'APAC', country: 'Japan', flag: '🇯🇵' },
    localService: 'LS-Premium',
    providerEntity: 'BIPO Japan',
    contractSigningParty: 'BIPO Japan',
    projectManager: 'George PM',
    config: {
      payrollCycle: { cutoffDay: 15, payDay: 25, frequency: 'Monthly' },
      currency: ['JPY']
    },
    stats: {
      headcount: 3,
      monthlyCost: 45000,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 0,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u7', userName: 'George PM' }
    ],
    createdAt: '2023-06-01T09:00:00Z',
    updatedAt: '2023-12-01T10:00:00Z'
  },
  {
    id: 'prj-007',
    name: 'France GPO Operations',
    code: 'GPO-FR-01',
    clientId: 'c6',
    clientName: 'Fashion Inc',
    legalEntityId: 'le-fr-01',
    legalEntityName: 'Fashion FR SAS',
    templateId: 'tpl-gpo-eu',
    serviceType: 'GPO',
    status: 'Closing',
    location: { region: 'EMEA', country: 'France', flag: '🇫🇷' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO France',
    contractSigningParty: 'BIPO France',
    projectManager: 'Hannah PM',
    config: {
      payrollCycle: { cutoffDay: 18, payDay: 30, frequency: 'Monthly' },
      currency: ['EUR']
    },
    stats: {
      headcount: 20,
      monthlyCost: 80000,
      costVariance: 10,
      slaAchievement: 90,
      pendingTasks: 15,
      complianceRisks: 2
    },
    roles: [
      { role: 'Project Manager', userId: 'u8', userName: 'Hannah PM' }
    ],
    createdAt: '2022-01-15T10:00:00Z',
    updatedAt: '2024-01-05T16:00:00Z'
  },
  {
    id: 'prj-008',
    name: 'Visa Support US',
    code: 'GVS-US-02',
    clientId: 'c7',
    clientName: 'Tech US',
    legalEntityId: 'le-us-01',
    legalEntityName: 'Tech US Inc',
    serviceType: 'Global Visa',
    status: 'Archived',
    location: { region: 'Americas', country: 'United States', flag: '🇺🇸' },
    localService: 'LS-Basic',
    contractSigningParty: 'BIPO US',
    projectManager: 'Ian PM',
    config: {
      currency: ['USD'],
      visaSettings: { supportedEmploymentVisa: ['H1B'], supportedDependantVisa: ['H4'] }
    },
    stats: {
      headcount: 0,
      monthlyCost: 0,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 0,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u9', userName: 'Ian PM' }
    ],
    createdAt: '2022-06-01T09:00:00Z',
    updatedAt: '2023-12-31T23:59:59Z'
  },
  {
    id: 'prj-009',
    name: 'Legacy EOR Project',
    code: 'EOR-SG-OLD',
    clientId: 'c8',
    clientName: 'Old Corp',
    legalEntityId: 'le-sg-old',
    legalEntityName: 'Old Corp SG',
    templateId: 'tpl-eor-std',
    serviceType: 'EOR',
    status: 'Archived',
    location: { region: 'APAC', country: 'Singapore' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO Service SG',
    contractSigningParty: 'BIPO SG',
    projectManager: 'Jack PM',
    config: {
      currency: ['SGD']
    },
    stats: {
      headcount: 0,
      monthlyCost: 0,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 0,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u10', userName: 'Jack PM' }
    ],
    createdAt: '2021-01-01T08:00:00Z',
    updatedAt: '2022-01-01T08:00:00Z'
  },
  {
    id: 'prj-010',
    name: 'New EOR Initiative',
    code: 'EOR-AU-NEW',
    clientId: 'c9',
    clientName: 'Startup AU',
    legalEntityId: 'le-au-01',
    legalEntityName: 'Startup AU Pty Ltd',
    templateId: 'tpl-eor-std',
    serviceType: 'EOR',
    status: 'Draft',
    location: { region: 'APAC', country: 'Australia', flag: '🇦🇺' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO Australia',
    contractSigningParty: 'BIPO Australia',
    projectManager: 'Kelly PM',
    config: {
      currency: ['AUD']
    },
    stats: {
      headcount: 0,
      monthlyCost: 0,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 0,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u11', userName: 'Kelly PM' }
    ],
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-10T09:00:00Z'
  },
    {
    id: 'prj-011',
    name: 'Payroll HK Expansion',
    code: 'PY-HK-02',
    clientId: 'c10',
    clientName: 'FinTech HK',
    legalEntityId: 'le-hk-01',
    legalEntityName: 'FinTech HK Ltd',
    serviceType: 'GPO',
    status: 'Active',
    location: { region: 'APAC', country: 'Hong Kong', flag: '🇭🇰' },
    localService: 'LS-Premium',
    contractSigningParty: 'BIPO Hong Kong',
    projectManager: 'Leo PM',
    config: {
      payrollCycle: { cutoffDay: 25, payDay: 30, frequency: 'Monthly' },
      currency: ['HKD']
    },
    stats: {
      headcount: 80,
      monthlyCost: 200000,
      costVariance: 0,
      slaAchievement: 99,
      pendingTasks: 4,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u12', userName: 'Leo PM' }
    ],
    createdAt: '2023-11-01T10:00:00Z',
    updatedAt: '2023-11-05T14:30:00Z'
  },
  {
    id: 'prj-012',
    name: 'Consulting Services DE',
    code: 'COR-DE-01',
    clientId: 'c11',
    clientName: 'Consulting DE',
    legalEntityId: 'le-de-01',
    legalEntityName: 'Consulting DE GmbH',
    templateId: 'tpl-cor-std',
    serviceType: 'Contractor Service',
    status: 'Draft',
    location: { region: 'EMEA', country: 'Germany', flag: '🇩🇪' },
    localService: 'LS-Standard',
    providerEntity: 'BIPO Germany',
    contractSigningParty: 'BIPO Germany',
    projectManager: 'Mia PM',
    config: {
      payrollCycle: { cutoffDay: 20, payDay: 1, frequency: 'Monthly' },
      currency: ['EUR']
    },
    stats: {
      headcount: 0,
      monthlyCost: 0,
      costVariance: 0,
      slaAchievement: 0,
      pendingTasks: 1,
      complianceRisks: 0
    },
    roles: [
      { role: 'Project Manager', userId: 'u13', userName: 'Mia PM' }
    ],
    createdAt: '2024-01-12T09:00:00Z',
    updatedAt: '2024-01-12T09:00:00Z'
  }
];
