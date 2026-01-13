import { Client } from './types';

export const mockClients: Client[] = [
  {
    id: 'c1',
    name: 'Acme Corp',
    fullName: 'Acme Corporation',
    clientCode: 'ACM',
    logoUrl: 'https://ui-avatars.com/api/?name=Acme+Corp&background=0D8ABC&color=fff',
    status: 'Active',
    serviceType: ['EOR'],
    companyLocation: 'North America / USA',
    legalEntities: [
      { id: 'le1', name: 'Acme US', entityCode: 'ACM-US', country: 'USA', registrationNumber: 'US123456', address: '123 Tech Blvd, SF' },
      { id: 'le2', name: 'Acme UK', entityCode: 'ACM-UK', country: 'UK', registrationNumber: 'UK654321', address: '456 London Rd, London' }
    ],
    stats: {
      monthlyHires: 5,
      monthlyTerminations: 1,
      pendingRequests: 3,
      complianceAlerts: 0,
      nps: 75,
      revenueShare: 12.5,
      totalEmployees: 45
    },
    riskConfig: {
      ssoEnabled: true,
      force2FA: true,
      msaEffectiveDate: '2024-01-01',
      msaExpiryDate: '2026-01-01',
      msaStatus: 'Valid'
    },
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: '2024-03-15T14:30:00Z',
    contactPerson: { name: 'John Doe', email: 'john@acme.com', phone: '+1 555-0123' }
  },
  {
    id: 'c2',
    name: 'Globex Inc',
    fullName: 'Globex Incorporated',
    clientCode: 'GLB',
    logoUrl: 'https://ui-avatars.com/api/?name=Globex+Inc&background=eb4034&color=fff',
    status: 'Onboarding',
    serviceType: ['GPO'],
    companyLocation: 'Europe / Germany',
    legalEntities: [
      { id: 'le3', name: 'Globex DE', entityCode: 'GLB-DE', country: 'Germany', registrationNumber: 'DE987654', address: '789 Berlin St, Berlin' }
    ],
    stats: {
      monthlyHires: 0,
      monthlyTerminations: 0,
      pendingRequests: 12,
      complianceAlerts: 2,
      nps: 0,
      revenueShare: 8.2,
      totalEmployees: 0
    },
    riskConfig: {
      ssoEnabled: false,
      force2FA: false,
      msaEffectiveDate: '2024-03-01',
      msaExpiryDate: '2025-03-01',
      msaStatus: 'Valid'
    },
    createdAt: '2024-02-20T09:00:00Z',
    updatedAt: '2024-03-10T11:20:00Z',
    contactPerson: { name: 'Hans Gruber', email: 'hans@globex.de', phone: '+49 123 456789' }
  },
  {
    id: 'c3',
    name: 'Soylent Corp',
    fullName: 'Soylent Corporation',
    clientCode: 'SYL',
    logoUrl: 'https://ui-avatars.com/api/?name=Soylent+Corp&background=2e7d32&color=fff',
    status: 'Suspended',
    serviceType: ['EOR', 'Global Visa'],
    companyLocation: 'Asia / Singapore',
    legalEntities: [
      { id: 'le4', name: 'Soylent SG', entityCode: 'SYL-SG', country: 'Singapore', registrationNumber: 'SG112233', address: '1 Raffles Place' }
    ],
    stats: {
      monthlyHires: 0,
      monthlyTerminations: 0,
      pendingRequests: 0,
      complianceAlerts: 5,
      nps: -10,
      revenueShare: 3.1,
      totalEmployees: 12
    },
    riskConfig: {
      ssoEnabled: false,
      force2FA: false,
      msaEffectiveDate: '2023-01-01',
      msaExpiryDate: '2024-01-01',
      msaStatus: 'Expired'
    },
    createdAt: '2023-01-15T08:00:00Z',
    updatedAt: '2024-03-01T16:45:00Z',
    contactPerson: { name: 'Sarah Lee', email: 'sarah@soylent.sg', phone: '+65 9123 4567' }
  },
  {
    id: 'c4',
    name: 'Initech',
    fullName: 'Initech LLC',
    clientCode: 'INI',
    logoUrl: 'https://ui-avatars.com/api/?name=Initech&background=673ab7&color=fff',
    status: 'Active',
    serviceType: ['EOR', 'GPO'],
    companyLocation: 'North America / USA',
    legalEntities: [
      { id: 'le5', name: 'Initech US', country: 'USA', registrationNumber: 'US555555', address: '123 Software Ln' },
      { id: 'le6', name: 'Initech CA', country: 'Canada', registrationNumber: 'CA666666', address: '456 Maple Dr' }
    ],
    stats: {
      monthlyHires: 12,
      monthlyTerminations: 2,
      pendingRequests: 5,
      complianceAlerts: 0,
      nps: 60,
      revenueShare: 15.5,
      totalEmployees: 120
    },
    riskConfig: {
      ssoEnabled: true,
      force2FA: true,
      msaEffectiveDate: '2023-06-01',
      msaExpiryDate: '2025-06-01',
      msaStatus: 'Valid'
    },
    createdAt: '2023-05-10T10:30:00Z',
    updatedAt: '2024-03-14T09:15:00Z',
    contactPerson: { name: 'Peter Gibbons', email: 'peter@initech.com', phone: '+1 555-9999' }
  },
  {
    id: 'c5',
    name: 'Umbrella Corp',
    fullName: 'Umbrella Corporation',
    clientCode: 'UMB',
    logoUrl: 'https://ui-avatars.com/api/?name=Umbrella+Corp&background=d32f2f&color=fff',
    status: 'Terminating',
    serviceType: ['EOR'],
    companyLocation: 'Europe / UK',
    legalEntities: [
      { id: 'le7', name: 'Umbrella UK', country: 'UK', registrationNumber: 'UK777777', address: '777 Bio St' }
    ],
    stats: {
      monthlyHires: 0,
      monthlyTerminations: 50,
      pendingRequests: 1,
      complianceAlerts: 10,
      nps: -50,
      revenueShare: 5.0,
      totalEmployees: 5
    },
    riskConfig: {
      ssoEnabled: true,
      force2FA: true,
      msaEffectiveDate: '2022-01-01',
      msaExpiryDate: '2024-12-31',
      msaStatus: 'Valid'
    },
    createdAt: '2022-01-01T00:00:00Z',
    updatedAt: '2024-03-01T10:00:00Z',
    contactPerson: { name: 'Albert Wesker', email: 'albert@umbrella.com', phone: '+44 20 1234 5678' }
  }
];
