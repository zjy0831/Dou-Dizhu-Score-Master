import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, CreditCard, FileText, Clock, Download, Plus, Zap, Edit, UserX, UserPlus, FileCheck, Save, X, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PersonDetail as PersonDetailType } from '../types';
import { MOCK_PEOPLE } from '../data';
import { useRole } from '@/contexts/RoleContext';

export const PeopleDetail: React.FC = () => {
  const { role } = useRole();
  const canManagePeople = ['SD_OC', 'SD_OC_LEADER', 'CLIENT_HR', 'CLIENT_HR_LEADER'].includes(role);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [profileSubTab, setProfileSubTab] = useState('Identity');
  const [showAllRequests, setShowAllRequests] = useState(false);

  // Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [person, setPerson] = useState<PersonDetailType | null>(null);
  const [editForm, setEditForm] = useState<PersonDetailType | null>(null);

  // Initialize Data
  useEffect(() => {
    const personBase = MOCK_PEOPLE.find(p => p.id === id);
    if (personBase) {
      const fullPerson: PersonDetailType = {
        ...personBase,
        dob: '1990-05-15',
        gender: 'Female',
        phone: '+1 (555) 123-4567',
        address: '123 Market St, San Francisco, CA 94103',
        department: 'Product',
        reportingLine: 'Michael Scott',
        costCenter: 'CC-PROD-001',
        effectiveDate: '2023-01-01',
        payMode: 'Bank Transfer',
        payType: 'Monthly',
        salaryCurrency: 'USD',
        monthlyGrossSalary: 8500,
        contractRecords: [
          { id: 'c1', contractNature: 'Permanent', contractType: 'Employment Contract', startDate: '2023-01-15', attachment: 'contract.pdf' }
        ],
        visaRecords: [
           { id: 'v1', identityType: 'H-1B', identityNo: 'H12345678', issueDate: '2023-01-01', expireDate: '2026-01-01', attachment: 'visa.pdf' }
        ],
        serviceRequests: {
          ongoing: [
            { id: 'sr1', type: 'Work Visa Renew', status: 'In Progress', assignee: 'Alex Morgan', date: '2023-10-01' },
            { id: 'sr3', type: 'Contract Renew', status: 'New Required', assignee: 'Jacky Chen', date: '2023-10-05' },
            { id: 'sr4', type: 'Personnel Change Status', status: 'Overdue', assignee: 'System', date: '2023-09-01' }
          ],
          completed: [
            { id: 'sr2', type: 'Onboarding', status: 'Completed', assignee: 'System', date: '2023-01-15' }
          ]
        },
        bankInfo: {
          name: 'Primary Account',
          bankCountry: 'United States',
          bankName: 'Chase Bank',
          accountHolder: personBase.name,
          accountNumber: '**** 1234'
        }
      };
      setPerson(fullPerson);
      setEditForm(fullPerson);
    }
  }, [id]);

  if (!person || !editForm) {
    return <div className="p-8 text-center">Person not found</div>;
  }

  const handleSave = () => {
    setPerson(editForm);
    setIsEditing(false);
    // Here you would typically make an API call to save the data
    console.log('Saved:', editForm);
  };

  const handleCancel = () => {
    setEditForm(person);
    setIsEditing(false);
  };

  const updateField = (field: keyof PersonDetailType, value: any) => {
    setEditForm(prev => prev ? ({ ...prev, [field]: value }) : null);
  };

  const updateBankField = (field: string, value: any) => {
    setEditForm(prev => prev ? ({ 
      ...prev, 
      bankInfo: { ...prev.bankInfo!, [field]: value } 
    }) : null);
  };


  // --- Tab Content Components ---

  const OverviewTab = () => {
    let timelineSteps: { label: string; date: string; status: string }[] = [];

    if (person.serviceType === 'EOR') {
      timelineSteps = [
        { label: 'Joined', date: person.joinDate || 'Jan 15, 2023', status: 'completed' },
        { label: 'Salary Rev', date: 'Sep 01, 2023', status: 'completed' },
        { label: 'Contract Renew', date: 'Jan 15, 2024', status: 'upcoming' },
        { label: 'Visa Renew', date: 'Jan 01, 2026', status: 'upcoming' },
        { label: 'Exit', date: '-', status: 'upcoming' }
      ];
    } else if (person.serviceType === 'COR') {
      timelineSteps = [
        { label: 'Start Date', date: person.contractStart || 'Nov 01, 2023', status: 'completed' },
        { label: 'Renewal', date: person.contractEnd || 'Oct 31, 2024', status: 'upcoming' },
        { label: 'End Service', date: '-', status: 'upcoming' }
      ];
    }
    // GlobalVisa: empty array

    // Common Operations
    const commonOperations = [
      { 
        label: 'View Contracts', 
        icon: <FileText size={16} />, 
        action: () => { setActiveTab('Profile'); setProfileSubTab('Visa & Contracts'); }
      },
      { 
        label: 'View Job Info', 
        icon: <Briefcase size={16} />, 
        action: () => { setActiveTab('Profile'); setProfileSubTab('Job Details'); }
      },
      { 
        label: 'View Payslips', 
        icon: <CreditCard size={16} />, 
        action: () => { setActiveTab('Profile'); setProfileSubTab('Compensation'); }
      }
    ];

    // Request Actions Logic
    const requestActions = (() => {
      if (!canManagePeople) return [];
      if (person.status === 'Draft') {
        return [{ label: 'Initiate Onboarding', icon: <UserPlus size={16} />, color: 'text-blue-600 bg-blue-50' }];
      }
      if (person.serviceType === 'EOR' && person.status === 'Active') {
        return [
          { label: 'Initiate Visa Renewal', icon: <FileCheck size={10} />, color: 'text-orange-600 bg-orange-50' },
          { label: 'Initiate Offboarding', icon: <UserX size={10} />, color: 'text-red-600 bg-red-50' }
        ];
      }
      if (person.serviceType === 'COR' && person.status === 'In Service') {
        return [
          { label: 'Initiate Contract Renewal', icon: <FileText size={16} />, color: 'text-green-600 bg-green-50' },
          { label: 'Initiate Termination', icon: <UserX size={16} />, color: 'text-red-600 bg-red-50' }
        ];
      }
      return [];
    })();

    return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Row: Timeline & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline (Milestones) - Only show if steps exist */}
        {timelineSteps.length > 0 ? (
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Clock size={18} className="text-primary-500" />
            Milestones
          </h3>
          <div className="relative flex items-start justify-between w-full px-4 mt-2">
            <div className="absolute top-2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
            {timelineSteps.map((step, i) => (
               <div key={i} className="relative z-10 flex flex-col items-center gap-4 group cursor-default">
                 <div className={`
                   w-4 h-4 rounded-full border-2 transition-colors duration-300 ring-4 ring-white
                   ${step.status === 'completed' ? 'bg-green-500 border-green-500' : 'bg-white border-gray-300'}
                 `}></div>
                 <div className="flex flex-col items-center">
                   <span className={`text-xs font-bold ${step.status === 'completed' ? 'text-slate-800' : 'text-slate-400'}`}>{step.label}</span>
                   <span className="text-[10px] text-slate-500">{step.date}</span>
                 </div>
               </div>
            ))}
          </div>
        </div>
        ) : (
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center text-slate-400">
             <p>No timeline available for {person.serviceType} applicants</p>
          </div>
        )}

        {/* Common Operations */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
           <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Zap size={18} className="text-blue-500" />
            Quick Operations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {commonOperations.map((op, i) => (
              <button 
                key={i} 
                onClick={op.action}
                className="flex flex-col items-center justify-center gap-2 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 hover:border-primary-100 transition-all group h-full"
              >
                <div className="p-2 bg-blue-50 text-blue-600 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  {op.icon}
                </div>
                <span className="text-xs font-medium text-slate-600 text-center group-hover:text-slate-900">{op.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Requests */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col h-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Briefcase size={18} className="text-orange-500" />
              Requests
            </h3>
            <button 
              onClick={() => setShowAllRequests(!showAllRequests)}
              className="text-xs text-primary-600 font-medium hover:underline"
            >
              {showAllRequests ? 'View Less' : 'View All'}
            </button>
          </div>
          
          <div className="flex-1 space-y-3">
            {(() => {
              const allRequests = [
                ...(person.serviceRequests?.ongoing || []),
                ...(person.serviceRequests?.completed || [])
              ];
              const statusPriority: Record<string, number> = { 'Overdue': 0, 'New Required': 1, 'In Progress': 2, 'Completed': 3 };
              const visibleRequests = (showAllRequests 
                ? allRequests 
                : allRequests.filter(req => ['New Required', 'In Progress', 'Overdue'].includes(req.status))
              ).sort((a, b) => {
                const pA = statusPriority[a.status] ?? 99;
                const pB = statusPriority[b.status] ?? 99;
                return pA - pB;
              });

              if (visibleRequests.length === 0) {
                 return (
                  <div className="flex flex-col items-center justify-center h-32 text-slate-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                    <p className="text-sm">No requests found</p>
                  </div>
                 );
              }

              return visibleRequests.map(req => (
                <div key={req.id} className="group flex items-center justify-between p-4 bg-white rounded-lg border border-l-4 border-gray-200 hover:shadow-md transition-all cursor-pointer">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800 text-sm">{req.type}</span>
                      <span className={`px-2 py-0.5 text-xs rounded font-medium ${
                        req.status === 'Completed' ? 'bg-green-50 text-green-600' :
                        req.status === 'New Required' ? 'bg-orange-50 text-orange-600' :
                        req.status === 'Overdue' ? 'bg-red-100 text-red-800' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Assigned to: {req.assignee} • {req.date}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="text-xs font-medium text-primary-600 hover:text-primary-700 hover:underline transition-colors">
                      View Detail
                    </button>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>

        {/* Right Column: Common Operations & Request Actions */}
        <div className="flex flex-col gap-6">


          {/* Request Actions */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col flex-1">
             <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Zap size={18} className="text-yellow-500" />
              Request Actions
            </h3>
            {requestActions.length > 0 ? (
              <div className="space-y-3">
                {requestActions.map((action, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors text-left group">
                    <div className={`p-2 rounded ${action.color}`}>
                      {action.icon}
                    </div>
                    <span className="font-medium text-slate-700 group-hover:text-primary-600 transition-colors">{action.label}</span>
                  </button>
                ))}
              </div>
            ) : (
               <div className="flex flex-col items-center justify-center h-32 text-slate-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  <p className="text-sm">No actions available</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
  };

  const ProfileTab = () => {
    // const [subTab, setSubTab] = useState('Identity');
    
    const displayData = isEditing ? editForm! : person!;

    const SectionHeader = ({ title, onEdit, onSave, onCancel }: any) => (
      <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-3">
        <h3 className="font-bold text-slate-800">{title}</h3>
        {canManagePeople && (
          <div className="flex gap-2">
            {!isEditing ? (
              <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            ) : (
              <>
                <Button variant="outline" size="sm" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button size="sm" onClick={handleSave}>
                  Save
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    );

    const subTabs = [
      'Identity',
      'Contact',
      'Job Details',
      'Compensation',
      'Bank Info',
      'Visa & Contracts'
    ];

    const renderContent = () => {
      switch (profileSubTab) {
        case 'Identity':
          return (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
              <SectionHeader 
                title="Identity Information" 
                onEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {!isEditing && (
                   <>
                     <DetailItem label="First Name" value={displayData.name.split(' ')[0]} />
                     <DetailItem label="Last Name" value={displayData.name.split(' ')[1]} />
                   </>
                 )}
                 <DetailItem 
                   label="Full Name" 
                   value={displayData.name} 
                   field="name"
                   onChange={(v) => updateField('name', v)}
                 />
                 <DetailItem 
                   label="Date of Birth" 
                   value={displayData.dob} 
                   field="dob"
                   type="date"
                   onChange={(v) => updateField('dob', v)}
                 />
                 <DetailItem 
                   label="Gender" 
                   value={displayData.gender} 
                   field="gender"
                   options={['Male', 'Female', 'Other']}
                   onChange={(v) => updateField('gender', v)}
                 />
                 <DetailItem 
                   label="Nationality" 
                   value={displayData.nationality} 
                   field="nationality"
                   onChange={(v) => updateField('nationality', v)}
                 />
                 <DetailItem label="Marital Status" value="Single" />
                 <DetailItem label="ID Type" value="Passport" />
                 <DetailItem label="ID Number" value="********" isMasked />
              </div>
            </div>
          );
        case 'Contact':
          return (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
              <SectionHeader 
                title="Contact Details" 
                onEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DetailItem 
                  label="Personal Email" 
                  value={displayData.email} 
                  icon={<Mail size={14} />} 
                  field="email"
                  onChange={(v) => updateField('email', v)}
                />
                <DetailItem 
                  label="Phone Number" 
                  value={displayData.phone} 
                  icon={<Phone size={14} />} 
                  field="phone"
                  onChange={(v) => updateField('phone', v)}
                />
                <div className="md:col-span-2">
                  <DetailItem 
                    label="Residence Address" 
                    value={displayData.address} 
                    icon={<MapPin size={14} />} 
                    field="address"
                    onChange={(v) => updateField('address', v)}
                  />
                </div>
                <div className="md:col-span-2">
                  <DetailItem label="Emergency Contact" value="John Doe (+1 555-0199)" />
                </div>
              </div>
            </div>
          );
        case 'Job Details':
          return (
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
              <SectionHeader 
                title="Employment Information" 
                onEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <DetailItem 
                  label="Job Title" 
                  value={displayData.jobTitle} 
                  field="jobTitle"
                  onChange={(v) => updateField('jobTitle', v)}
                />
                <DetailItem 
                  label="Department" 
                  value={displayData.department} 
                  field="department"
                  onChange={(v) => updateField('department', v)}
                />
                <DetailItem 
                  label="Reporting Line" 
                  value={displayData.reportingLine} 
                  field="reportingLine"
                  onChange={(v) => updateField('reportingLine', v)}
                />
                <DetailItem label="Entity" value={displayData.entity} />
                <DetailItem label="Client" value={displayData.client || 'Acme Corp'} />
                <DetailItem label="Project" value={displayData.project || 'Project Alpha'} />
                <DetailItem 
                  label="Cost Center" 
                  value={displayData.costCenter} 
                  field="costCenter"
                  onChange={(v) => updateField('costCenter', v)}
                />
                <DetailItem label="Category" value={displayData.category} />
                <DetailItem label="Join Date" value={displayData.joinDate} />
                <DetailItem label="Probation End" value="2023-04-15" />
                <DetailItem label="Notice Period" value="2 Months" />
                <DetailItem label="Employment Type" value="Full-time" />
              </div>
            </div>
          );
        case 'Compensation':
          return (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
               <SectionHeader 
                title="Salary & Compensation" 
                onEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
               {displayData.serviceType === 'EOR' ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   <DetailItem 
                     label="Monthly Gross Salary" 
                     value={isEditing ? displayData.monthlyGrossSalary : `${displayData.salaryCurrency} ${displayData.monthlyGrossSalary}`} 
                     field="monthlyGrossSalary"
                     type="number"
                     onChange={(v) => updateField('monthlyGrossSalary', v)}
                   />
                   <DetailItem 
                     label="Pay Mode" 
                     value={displayData.payMode} 
                     field="payMode"
                     onChange={(v) => updateField('payMode', v)}
                   />
                   <DetailItem 
                     label="Pay Type" 
                     value={displayData.payType} 
                     field="payType"
                     onChange={(v) => updateField('payType', v)}
                   />
                   <DetailItem 
                     label="Effective Date" 
                     value={displayData.effectiveDate} 
                     field="effectiveDate"
                     type="date"
                     onChange={(v) => updateField('effectiveDate', v)}
                   />
                   <DetailItem label="Overtime Eligible" value="Yes" />
                   <DetailItem label="Tax Status" value="Resident" />
                 </div>
               ) : (
                 <div className="text-slate-500 italic">Not applicable for {displayData.serviceType}</div>
               )}
            </div>
          );
        case 'Bank Info':
          return (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
              <SectionHeader 
                title="Bank Account Details" 
                onEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DetailItem 
                  label="Bank Name" 
                  value={displayData.bankInfo?.bankName} 
                  field="bankName"
                  onChange={(v) => updateBankField('bankName', v)}
                />
                <DetailItem 
                  label="Account Holder" 
                  value={displayData.bankInfo?.accountHolder} 
                  field="accountHolder"
                  onChange={(v) => updateBankField('accountHolder', v)}
                />
                <DetailItem 
                  label="Account Number" 
                  value={displayData.bankInfo?.accountNumber} 
                  isMasked={!isEditing} 
                  field="accountNumber"
                  onChange={(v) => updateBankField('accountNumber', v)}
                />
                <DetailItem 
                  label="Bank Country" 
                  value={displayData.bankInfo?.bankCountry} 
                  field="bankCountry"
                  onChange={(v) => updateBankField('bankCountry', v)}
                />
                <DetailItem label="SWIFT / BIC" value="CHASUS33" />
                <DetailItem label="IBAN" value="US123456789" />
              </div>
            </div>
          );
         case 'Visa & Contracts':
          return (
            <div className="space-y-6 animate-fade-in">
               {/* Contracts */}
               <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                 <h3 className="font-bold text-slate-800 mb-4">Contract Records</h3>
                 <div className="overflow-x-auto">
                   <table className="w-full text-left text-sm">
                     <thead>
                       <tr className="bg-gray-50 border-b border-gray-200">
                         <th className="px-4 py-2 font-medium text-slate-500">Nature / Type</th>
                         <th className="px-4 py-2 font-medium text-slate-500">Start Date</th>
                         <th className="px-4 py-2 font-medium text-slate-500">End Date</th>
                         <th className="px-4 py-2 font-medium text-slate-500">Attachment</th>
                       </tr>
                     </thead>
                     <tbody>
                       {person.contractRecords?.map(c => (
                         <tr key={c.id} className="border-b border-gray-100 last:border-0">
                           <td className="px-4 py-3">
                             <span className="block font-medium">{c.contractNature || 'N/A'}</span>
                             <span className="text-xs text-slate-500">{c.contractType || 'N/A'}</span>
                           </td>
                           <td className="px-4 py-3">{c.startDate}</td>
                           <td className="px-4 py-3">{c.endDate || '-'}</td>
                           <td className="px-4 py-3">
                             <button className="flex items-center gap-1 text-primary-600 hover:underline">
                               <FileText size={14} /> View
                             </button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               </div>
               
               {/* Visas */}
               <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                 <h3 className="font-bold text-slate-800 mb-4">Work Visa Records</h3>
                 <div className="overflow-x-auto">
                   <table className="w-full text-left text-sm">
                     <thead>
                       <tr className="bg-gray-50 border-b border-gray-200">
                         <th className="px-4 py-2 font-medium text-slate-500">Identity Type</th>
                         <th className="px-4 py-2 font-medium text-slate-500">No</th>
                         <th className="px-4 py-2 font-medium text-slate-500">Issue Date</th>
                         <th className="px-4 py-2 font-medium text-slate-500">Expire Date</th>
                         <th className="px-4 py-2 font-medium text-slate-500">Attachment</th>
                       </tr>
                     </thead>
                     <tbody>
                       {person.visaRecords?.map(v => (
                         <tr key={v.id} className="border-b border-gray-100 last:border-0">
                           <td className="px-4 py-3">{v.identityType}</td>
                           <td className="px-4 py-3">{v.identityNo}</td>
                           <td className="px-4 py-3">{v.issueDate}</td>
                           <td className="px-4 py-3">{v.expireDate}</td>
                           <td className="px-4 py-3">
                             <button className="flex items-center gap-1 text-primary-600 hover:underline">
                               <FileText size={14} /> View
                             </button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               </div>
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Secondary Navigation (Sidebar style for Profile) */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden sticky top-6">
             <div className="p-4 bg-gray-50 border-b border-gray-200">
               <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wide">Profile Sections</h4>
             </div>
             <nav className="flex flex-col p-2">
               {subTabs.map(tab => (
                 <button
                   key={tab}
                   onClick={() => setProfileSubTab(tab)}
                   className={`
                     text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors
                     ${profileSubTab === tab 
                       ? 'bg-primary-50 text-primary-700' 
                       : 'text-slate-600 hover:bg-gray-50'}
                   `}
                 >
                   {tab}
                 </button>
               ))}
             </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    );
  };

  const DocumentsTab = () => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
       <div className="flex justify-between items-center mb-6">
         <h3 className="font-bold text-slate-800">Documents</h3>
         {canManagePeople && (
           <button className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100">
             <Plus size={16} /> Upload New
           </button>
         )}
       </div>
       
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         {['Employment Contract', 'NDA', 'Passport Copy', 'Visa Document'].map((doc, i) => (
           <div key={i} className="group flex flex-col p-4 border border-gray-200 rounded-lg hover:border-primary-200 hover:shadow-md transition-all bg-white">
             <div className="flex items-start justify-between mb-3">
               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                 <FileText size={24} />
               </div>
               <button className="text-slate-300 hover:text-slate-600">•••</button>
             </div>
             
             <div className="mb-4">
               <p className="text-sm font-bold text-slate-800 group-hover:text-primary-600 transition-colors mb-1">{doc}</p>
               <p className="text-xs text-slate-500">PDF • 2.4 MB • Uploaded Oct 2023</p>
             </div>

             <div className="flex gap-2 mt-auto">
                <button className="flex-1 py-1.5 text-xs font-medium text-slate-600 bg-gray-50 hover:bg-gray-100 rounded border border-gray-200">
                  Preview
                </button>
                <button className="flex-1 py-1.5 text-xs font-medium text-slate-600 bg-gray-50 hover:bg-gray-100 rounded border border-gray-200 flex items-center justify-center gap-1">
                  <Download size={12} /> Download
                </button>
             </div>
           </div>
         ))}
       </div>
    </div>
  );

  const HistoryTab = () => (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800">Audit Log & History</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-white border border-gray-200 rounded-lg text-slate-600 hover:bg-gray-50">Export Log</button>
        </div>
      </div>

       <div className="space-y-4">
       {[
         { action: 'Salary Adjustment', date: '2023-09-01 10:00', user: 'Sarah HR', type: 'change', changes: { field: 'Monthly Gross Salary', old: '8000 USD', new: '8500 USD' } },
         { action: 'Contract Renewal', date: '2023-08-15 14:30', user: 'System', type: 'system', details: 'Automatic renewal for 1 year' },
         { action: 'Address Update', date: '2023-06-20 09:15', user: 'Sarah Jenkins', type: 'change', changes: { field: 'Residence Address', old: '456 Old St...', new: '123 Market St...' } },
         { action: 'Onboarding Completed', date: '2023-01-15 09:00', user: 'Alex Morgan', type: 'milestone', details: 'All checks passed' },
       ].map((log, i) => (
         <div key={i} className="flex gap-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-primary-200 transition-colors">
           <div className="flex flex-col items-center">
             <div className={`
               w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
               ${log.type === 'change' ? 'bg-blue-100 text-blue-600' : 
                 log.type === 'milestone' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}
             `}>
               {log.type === 'change' ? '✎' : log.type === 'milestone' ? '★' : '⚙'}
             </div>
             {i !== 3 && <div className="w-px h-full bg-gray-200 my-2"></div>}
           </div>
           
           <div className="flex-1">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-bold text-slate-800">{log.action}</p>
                 <p className="text-xs text-slate-500 mt-0.5">{log.date} • by {log.user}</p>
               </div>
             </div>
             
             <div className="mt-3">
               {log.changes ? (
                 <div className="bg-gray-50 rounded-lg p-3 text-sm border border-gray-100">
                   <div className="text-slate-500 text-xs mb-1 uppercase font-bold tracking-wider">{log.changes.field}</div>
                   <div className="flex items-center gap-3">
                     <span className="text-red-500 line-through bg-red-50 px-1 rounded opacity-70">{log.changes.old}</span>
                     <span className="text-slate-400">→</span>
                     <span className="text-green-600 font-medium bg-green-50 px-1 rounded">{log.changes.new}</span>
                   </div>
                 </div>
               ) : (
                 <p className="text-sm text-slate-600 bg-gray-50 rounded-lg p-2 border border-gray-100">{log.details}</p>
               )}
             </div>
           </div>
         </div>
       ))}
       </div>
    </div>
  );

  const DetailItem = ({ 
    label, 
    value, 
    icon, 
    isMasked, 
    field, 
    onChange,
    options,
    type = 'text'
  }: { 
    label: string, 
    value?: string | number, 
    icon?: React.ReactNode, 
    isMasked?: boolean,
    field?: string,
    onChange?: (val: any) => void,
    options?: string[],
    type?: string
  }) => {
    if (isEditing && field && onChange) {
      return (
        <div>
          <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
            {icon} {label}
          </p>
          {options ? (
            <select
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full p-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            >
              <option value="">Select {label}</option>
              {options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              className="w-full p-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          )}
        </div>
      );
    }

    return (
      <div>
        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
          {icon} {label}
        </p>
        <p className="text-sm font-medium text-slate-900">
          {isMasked ? '••••••••' : (value || '-')}
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-start gap-4">
        <button onClick={() => navigate('/people')} className="mt-1 p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-slate-500" />
        </button>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <img src={person.avatarUrl} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{person.name}</h1>
                <div className="flex items-center gap-3 mt-1 text-sm text-slate-600">
                  <span className="flex items-center gap-1"><Briefcase size={14} /> {person.jobTitle || 'No Title'}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {person.location}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border bg-green-50 text-green-700 border-green-200`}>
                    {person.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
               {canManagePeople && (
                 <>
                   <button className="px-4 py-2 bg-white border border-gray-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-gray-50">
                     Initiate Change
                   </button>
                   <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 shadow-sm">
                     Actions
                   </button>
                 </>
               )}
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['Overview', 'Profile', 'Documents', 'History'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                    ${activeTab === tab
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'}
                  `}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="pl-14"> {/* Indent to align with header content */}
        {activeTab === 'Overview' && <OverviewTab />}
        {activeTab === 'Profile' && <ProfileTab />}
        {activeTab === 'Documents' && <DocumentsTab />}
        {activeTab === 'History' && <HistoryTab />}
      </div>
    </div>
  );
};
