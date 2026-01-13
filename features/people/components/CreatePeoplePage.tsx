import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, Check, User, Users, Briefcase, 
  FileText, CreditCard, Globe, Plus, Trash2, X,
  Building2, ChevronRight, HelpCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ServiceType, ContractRecord, VisaRecord } from '../types';

const FIELD_HELP_TEXT: Record<string, string> = {
  // Context
  client: "Select the client company for whom this person will be working. This determines the available projects.",
  project: "Select the specific project this person will be assigned to.",
  serviceType: "Choose the engagement model: EOR for full employees, Contractor for independent contractors, or Global Visa for visa-only services.",
  
  // Identity
  firstName: "Enter the first name exactly as it appears on the passport/ID.",
  lastName: "Enter the last name exactly as it appears on the passport/ID.",
  fullName: "The full legal name. This is auto-generated but can be edited if needed.",
  email: "The person's personal email address. This will be used for onboarding invitations.",
  nationality: "Select the country of citizenship as shown on the passport.",
  gender: "Select the gender as per official identification documents.",
  dob: "Date of birth as per official identification documents.",
  phone: "Contact phone number including country code (e.g., +1 234...).",
  address: "Current permanent residential address.",
  identityDocumentType: "The type of primary identification document provided.",
  identityDocumentNo: "The unique identification number from the selected document.",
  
  // Engagement (EOR)
  jobTitle: "The official job title for this role.",
  startDate: "The first day of employment.",
  employmentType: "Full-time (standard hours) or Part-time arrangement.",
  category: "Local: Resident of the work country. Expat: Foreign national requiring visa sponsorship.",
  probation: "Duration of the probation period (e.g., '3 months', '6 months').",
  noticePeriod: "Required notice period for termination (e.g., '1 month').",
  department: "The department or business unit this person belongs to.",
  costCenter: "The cost center code for financial allocation.",
  
  // Compensation
  effectiveDate: "The date when this compensation package becomes effective.",
  paymentMethod: "How the salary will be paid.",
  payMode: "The frequency/mode of payment calculation.",
  payType: "The salary structure type.",
  salaryCurrency: "The currency in which the salary is denominated.",
  monthlyGrossSalary: "The total monthly gross salary before deductions.",
  commission: "Any fixed or variable commission components.",
  otherAllowances: "Total value of other fixed allowances.",
  
  // Contractor
  contractorFee: "The agreed fee amount for the services.",
  currency: "The currency for the fee payment.",
  
  // Bank
  bankInfoName: "A reference name for this bank account profile.",
  bankName: "Name of the bank.",
  accountHolderName: "Name of the account holder (must match the person/entity name).",
  accountNumber: "The bank account number.",
  bankCountry: "Country where the bank account is held.",
  accountType: "Type of bank account (Checking/Savings).",
  recipientType: "Individual or Business account.",
  iban: "International Bank Account Number (if applicable).",
  swiftCode: "SWIFT/BIC code for international transfers.",
  bankCurrency: "The currency held in this bank account.",
  branchName: "Name of the specific bank branch.",
  remittanceInfo: "Additional information for remittance purposes.",
  branchAddress: "Physical address of the bank branch.",
  
  // Global Visa
  targetCountry: "The country where the visa application is being made.",
  
  // Contract Modal
  contractNature: "Nature of the contract (Permanent/Fixed-term).",
  contractType: "Specific type of the contract agreement.",
  feeCurrency: "Currency for the contractor fee.",
  paymentDate: "Scheduled date for payment.",
  endDate: "The last day of the contract term.",
  
  // Visa Modal
  identityType: "Type of identity document for the visa.",
  identityNo: "Document number.",
  issuingCountry: "Country that issued the identity document.",
  issueDate: "Date when the document was issued.",
  expireDate: "Date when the document expires.",
};

// --- Types & Interfaces ---

interface FormData {
  // Identity
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  nationality: string;

  // Basic Info (Common)
  gender: string;
  dob: string;
  phone: string;
  address: string;
  identityDocumentType: string;
  identityDocumentNo: string;
  
  // Context
  client: string;
  project: string;
  serviceType: ServiceType;
  
  // Details (EOR)
  jobTitle: string;
  startDate: string;
  entity: string;
  category: 'LOCAL' | 'EXPAT';
  employmentType: string;
  probation: string;
  noticePeriod: string;
  department: string;
  costCenter: string;
  
  // Compensation (EOR)
  effectiveDate: string;
  paymentMethod: string;
  payMode: string;
  payType: string;
  salaryCurrency: string;
  monthlyGrossSalary: string;
  commission: string;
  otherAllowances: string;

  // Global Visa Specific
  targetCountry: string;
  
  // Contract (Multi-record)
  contracts: ContractRecord[];

  // Visa (Multi-record)
  visas: VisaRecord[];
  
  // COR Contract Details
  contractorFee: string;
  currency: string;
  
  // Bank (COR)
  bankInfoName: string;
  bankCountry: string;
  bankName: string;
  accountHolderName: string;
  accountType: string;
  recipientType: string;
  accountNumber: string;
  iban: string;
  swiftCode: string;
  remittanceInfo: string;
  bankCurrency: string;
  branchName: string;
  branchAddress: string;
  bankAttachment: string;
}

const INITIAL_DATA: FormData = {
  firstName: '',
  lastName: '',
  fullName: '',
  email: '',
  nationality: '',
  gender: '',
  dob: '',
  phone: '',
  address: '',
  identityDocumentType: '',
  identityDocumentNo: '',
  client: '',
  project: '',
  serviceType: 'EOR',
  jobTitle: '',
  startDate: '',
  entity: '',
  category: 'LOCAL',
  employmentType: 'Full-time',
  probation: '',
  noticePeriod: '',
  department: '',
  costCenter: '',
  effectiveDate: '',
  paymentMethod: '',
  payMode: 'Bank Transfer',
  payType: 'Monthly',
  salaryCurrency: 'USD',
  monthlyGrossSalary: '',
  commission: '',
  otherAllowances: '',
  targetCountry: '',
  contracts: [],
  visas: [],
  contractorFee: '',
  currency: 'USD',
  bankInfoName: '',
  bankCountry: '',
  bankName: '',
  accountHolderName: '',
  accountType: 'Checking',
  recipientType: 'Individual',
  accountNumber: '',
  iban: '',
  swiftCode: '',
  remittanceInfo: '',
  bankCurrency: 'USD',
  branchName: '',
  branchAddress: '',
  bankAttachment: ''
};

type StepId = 'identity' | 'context' | 'details' | 'contract' | 'compensation' | 'bank' | 'visa' | 'review';

interface StepConfig {
  id: StepId;
  label: string;
  icon: React.ElementType;
}

// --- Helper Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h3 className="font-bold text-lg text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

const Label = ({ children, required, className }: { children: React.ReactNode; required?: boolean; className?: string }) => (
  <label className={`block text-sm font-medium text-slate-700 mb-1 ${className || ''}`}>
    {required && <span className="text-red-500 mr-1">*</span>}
    {children}
  </label>
);

// --- Main Component ---

export const CreatePeoplePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [maxStepReached, setMaxStepReached] = useState(0);

  const [isFullNameManuallyEdited, setIsFullNameManuallyEdited] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Modals
  const [isContractModalOpen, setIsContractModalOpen] = useState(false);
  const [isVisaModalOpen, setIsVisaModalOpen] = useState(false);
  const [tempContract, setTempContract] = useState<Partial<ContractRecord>>({});
  const [tempVisa, setTempVisa] = useState<Partial<VisaRecord>>({});

  // Persistence
  useEffect(() => {
    const savedData = localStorage.getItem('createPeopleFormData');
    const savedStep = localStorage.getItem('createPeopleStep');
    if (savedData) setFormData(JSON.parse(savedData));
    if (savedStep) {
      const step = parseInt(savedStep);
      setCurrentStepIndex(step);
      setMaxStepReached(Math.max(step, 0));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('createPeopleFormData', JSON.stringify(formData));
    localStorage.setItem('createPeopleStep', currentStepIndex.toString());
  }, [formData, currentStepIndex]);

  // Cleanup on unmount or submit
  const clearStorage = () => {
    localStorage.removeItem('createPeopleFormData');
    localStorage.removeItem('createPeopleStep');
  };

  // Initial Logic
  useEffect(() => {
    if (location.state?.serviceType) {
      updateField('serviceType', location.state.serviceType);
    }
  }, [location.state]);

  // Auto-generate Full Name
  useEffect(() => {
    if (!isFullNameManuallyEdited) {
      setFormData(prev => ({
        ...prev,
        fullName: `${prev.firstName} ${prev.lastName}`.trim()
      }));
    }
  }, [formData.firstName, formData.lastName, isFullNameManuallyEdited]);

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const getInputClass = (fieldName: string) => {
    const hasError = errors[fieldName];
    return `w-full px-3 py-2 border rounded-lg transition-colors ${
      hasError 
        ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200' 
        : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500/20'
    } focus:ring-2 outline-none`;
  };

  // --- Dynamic Steps Configuration ---
  const steps: StepConfig[] = useMemo(() => {
    const baseSteps: StepConfig[] = [
      { id: 'context', label: 'Context Setup', icon: Briefcase },
    ];

    if (formData.serviceType === 'EOR') {
      return [
        ...baseSteps,
        { id: 'details', label: 'Personal & Engagement', icon: FileText },
        { id: 'contract', label: 'Contract Records', icon: FileText },
        { id: 'compensation', label: 'Compensation', icon: CreditCard },
        { id: 'visa', label: 'Visa Records', icon: Globe },
        { id: 'review', label: 'Review & Submit', icon: Check },
      ];
    } else if (formData.serviceType === 'COR') {
      return [
        ...baseSteps,
        { id: 'details', label: 'Personal Details', icon: User },
        { id: 'contract', label: 'Contract Records', icon: FileText },
        { id: 'bank', label: 'Bank Information', icon: Building2 },
        { id: 'review', label: 'Review & Submit', icon: Check },
      ];
    } else { // GlobalVisa
      return [
        ...baseSteps,
        { id: 'details', label: 'Application Details', icon: Globe },
        { id: 'visa', label: 'Visa Records', icon: Globe },
        { id: 'review', label: 'Review & Submit', icon: Check },
      ];
    }
  }, [formData.serviceType]);

  const currentStep = steps[currentStepIndex];

  // --- Validation Logic ---
  const validateStep = (stepId: StepId): boolean => {
    const newErrors: Record<string, boolean> = {};
    let isValid = true;

    const requireField = (field: keyof FormData) => {
      if (!formData[field]) {
        newErrors[field] = true;
        isValid = false;
      }
    };

    switch (stepId) {
      case 'context':
        requireField('client');
        requireField('project');
        requireField('serviceType');
        break;
      case 'details':
        // Identity Fields (Moved from Step 1)
        requireField('firstName');
        requireField('lastName');
        requireField('fullName');
        requireField('email');
        requireField('nationality');

        // Basic Info
        requireField('gender');
        requireField('dob');
        requireField('phone');
        requireField('address');

        if (formData.serviceType === 'EOR') {
          requireField('jobTitle');
          requireField('startDate');
          requireField('category');
        } else if (formData.serviceType === 'GlobalVisa') {
          requireField('targetCountry');
          requireField('identityDocumentType');
          requireField('identityDocumentNo');
        }
        break;
      case 'contract':
        if (formData.contracts.length === 0) {
          newErrors['contracts'] = true;
          isValid = false;
        }
        break;
      case 'compensation':
        requireField('effectiveDate');
        requireField('monthlyGrossSalary');
        requireField('salaryCurrency');
        requireField('payMode');
        requireField('payType');
        break;
      case 'bank':
        requireField('bankName');
        requireField('accountNumber');
        requireField('accountHolderName');
        requireField('bankCountry');
        requireField('accountType');
        requireField('recipientType');
        requireField('bankCurrency');
        break;
      case 'visa':
        if (formData.serviceType === 'GlobalVisa' && formData.visas.length === 0) {
          newErrors['visas'] = true;
          isValid = false;
        }
        break;
      case 'review':
        return true;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentStep.id)) {
      if (currentStepIndex < steps.length - 1) {
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex);
        setMaxStepReached(Math.max(maxStepReached, nextIndex));
        setErrors({}); // Clear errors on step change
      } else {
        handleSubmit();
      }
    } 
    // No alert on validation failure, errors are set in state
  };

  const handleSubmit = () => {
    console.log('Submitting:', formData);
    clearStorage();
    navigate('/people');
  };

  // --- Render Sub-Components ---



  const StepContext = () => (
    <div className="space-y-6 w-full animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Client</Label>
          <select 
            className={getInputClass('client')}
            onFocus={() => setFocusedField('client')}
            value={formData.client} onChange={e => updateField('client', e.target.value)}>
            <option value="">Select Client</option>
            <option value="Acme Corp">Acme Corp</option>
            <option value="Globex">Globex</option>
          </select>
        </div>

        <div>
          <Label required>Project</Label>
          <select 
            className={getInputClass('project')}
            onFocus={() => setFocusedField('project')}
            value={formData.project} onChange={e => updateField('project', e.target.value)}>
            <option value="">Select Project</option>
            <option value="Project Alpha">Project Alpha</option>
            <option value="Expansion EU">Expansion EU</option>
          </select>
        </div>
      </div>

      <div>
        <Label required>Service Type</Label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" onMouseEnter={() => setFocusedField('serviceType')}>
          {['EOR', 'COR', 'GlobalVisa'].map((type) => (
            <button
              key={type}
              onClick={() => updateField('serviceType', type as ServiceType)}
              className={`
                flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all
                ${formData.serviceType === type 
                  ? 'border-primary-500 bg-primary-50 text-primary-700' 
                  : 'border-gray-200 hover:border-gray-300 text-slate-600'}
              `}
            >
              {type === 'EOR' && <Users size={24} />}
              {type === 'COR' && <Briefcase size={24} />}
              {type === 'GlobalVisa' && <Globe size={24} />}
              <span className="font-medium text-sm">
                {type === 'GlobalVisa' ? 'Visa Applicant' : type === 'COR' ? 'Contractor' : 'EOR Employee'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const StepDetails = () => (
    <div className="space-y-8 w-full animate-fade-in">
      {/* Basic Info - Common for all */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 border-b pb-2">Basic Information</h3>
        
        <div className="grid grid-cols-2 gap-4">
            <div>
            <Label required>First Name</Label>
            <input type="text" className={getInputClass('firstName')}
                onFocus={() => setFocusedField('firstName')}
                value={formData.firstName} onChange={e => updateField('firstName', e.target.value)} />
            </div>
            <div>
            <Label required>Last Name</Label>
            <input type="text" className={getInputClass('lastName')}
                onFocus={() => setFocusedField('lastName')}
                value={formData.lastName} onChange={e => updateField('lastName', e.target.value)} />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
            <Label required>Full Name</Label>
            <input type="text" className={getInputClass('fullName')}
                onFocus={() => setFocusedField('fullName')}
                value={formData.fullName} 
                onChange={e => { updateField('fullName', e.target.value); setIsFullNameManuallyEdited(true); }} />
            </div>
            <div>
            <Label required>Personal Email</Label>
            <input type="email" className={getInputClass('email')}
                onFocus={() => setFocusedField('email')}
                value={formData.email} 
                onChange={e => updateField('email', e.target.value)} />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
            <Label required>Nationality</Label>
            <select className={getInputClass('nationality')}
                onFocus={() => setFocusedField('nationality')}
                value={formData.nationality} onChange={e => updateField('nationality', e.target.value)}>
                <option value="">Select Country</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Singapore">Singapore</option>
                <option value="Germany">Germany</option>
                <option value="China">China</option>
            </select>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div>
            <Label required>Gender</Label>
            <select className={getInputClass('gender')}
              onFocus={() => setFocusedField('gender')}
              value={formData.gender} onChange={e => updateField('gender', e.target.value)}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div>
            <Label required>Date of Birth</Label>
            <input type="date" className={getInputClass('dob')}
              onFocus={() => setFocusedField('dob')}
              value={formData.dob} onChange={e => updateField('dob', e.target.value)} />
          </div>
          <div>
            <Label required>Phone Number</Label>
            <input type="tel" className={getInputClass('phone')}
              onFocus={() => setFocusedField('phone')}
              value={formData.phone} onChange={e => updateField('phone', e.target.value)} />
          </div>
          <div>
            <Label required>Residence Address</Label>
            <input type="text" className={getInputClass('address')}
              onFocus={() => setFocusedField('address')}
              value={formData.address} onChange={e => updateField('address', e.target.value)} />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required={formData.serviceType === 'GlobalVisa'}>Identity Doc Type</Label>
             <select className={getInputClass('identityDocumentType')}
              onFocus={() => setFocusedField('identityDocumentType')}
              value={formData.identityDocumentType} onChange={e => updateField('identityDocumentType', e.target.value)}>
              <option value="">Select Type</option>
              <option value="Passport">Passport</option>
              <option value="National ID">National ID</option>
            </select>
          </div>
          <div>
            <Label required={formData.serviceType === 'GlobalVisa'}>Identity Doc No</Label>
            <input type="text" className={getInputClass('identityDocumentNo')}
              onFocus={() => setFocusedField('identityDocumentNo')}
              value={formData.identityDocumentNo} onChange={e => updateField('identityDocumentNo', e.target.value)} />
          </div>
        </div>
      </div>

      {formData.serviceType === 'EOR' && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 border-b pb-2">Engagement Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Job Title</Label>
              <input type="text" className={getInputClass('jobTitle')}
                onFocus={() => setFocusedField('jobTitle')}
                value={formData.jobTitle} onChange={e => updateField('jobTitle', e.target.value)} />
            </div>
            <div>
              <Label required>Start Date</Label>
              <input type="date" className={getInputClass('startDate')}
                onFocus={() => setFocusedField('startDate')}
                value={formData.startDate} onChange={e => updateField('startDate', e.target.value)} />
            </div>
            <div>
              <Label>Employment Type</Label>
              <select className={getInputClass('employmentType')}
                onFocus={() => setFocusedField('employmentType')}
                value={formData.employmentType} onChange={e => updateField('employmentType', e.target.value)}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
            <div>
               <Label required>Category</Label>
               <select className={getInputClass('category')}
                onFocus={() => setFocusedField('category')}
                value={formData.category} onChange={e => updateField('category', e.target.value)}>
                <option value="LOCAL">Local</option>
                <option value="EXPAT">Expat</option>
              </select>
            </div>
             <div>
              <Label>Probation Period</Label>
              <input type="text" placeholder="e.g. 3 months" className={getInputClass('probation')}
                onFocus={() => setFocusedField('probation')}
                value={formData.probation} onChange={e => updateField('probation', e.target.value)} />
            </div>
             <div>
              <Label>Notice Period</Label>
              <input type="text" placeholder="e.g. 1 month" className={getInputClass('noticePeriod')}
                onFocus={() => setFocusedField('noticePeriod')}
                value={formData.noticePeriod} onChange={e => updateField('noticePeriod', e.target.value)} />
            </div>
             <div>
              <Label>Department</Label>
              <input type="text" className={getInputClass('department')}
                onFocus={() => setFocusedField('department')}
                value={formData.department} onChange={e => updateField('department', e.target.value)} />
            </div>
             <div>
              <Label>Cost Center</Label>
              <input type="text" className={getInputClass('costCenter')}
                onFocus={() => setFocusedField('costCenter')}
                value={formData.costCenter} onChange={e => updateField('costCenter', e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {formData.serviceType === 'GlobalVisa' && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 border-b pb-2">Application Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Target Country</Label>
              <select className={getInputClass('targetCountry')}
                  onFocus={() => setFocusedField('targetCountry')}
                  value={formData.targetCountry} onChange={e => updateField('targetCountry', e.target.value)}>
                  <option value="">Select Target Country</option>
                  <option value="United States">United States</option>
                  <option value="Singapore">Singapore</option>
                  <option value="United Kingdom">United Kingdom</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const StepContract = () => (
    <div className="space-y-6 max-w-2xl animate-fade-in">
      <div className="flex justify-between items-center">
         <h3 className="font-bold text-slate-800">Contract Records</h3>
         <button onClick={() => { setTempContract({}); setIsContractModalOpen(true); }}
           className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1">
           <Plus size={16} /> Add Contract
         </button>
      </div>
      
      {formData.contracts.length === 0 && (
        <div className={`text-center p-8 border-2 border-dashed rounded-xl bg-gray-50 ${errors['contracts'] ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
          <FileText className={`mx-auto mb-2 ${errors['contracts'] ? 'text-red-400' : 'text-slate-400'}`} size={32} />
          <p className={`${errors['contracts'] ? 'text-red-600 font-medium' : 'text-slate-500'}`}>No contract records added.</p>
          <p className={`text-xs ${errors['contracts'] ? 'text-red-500' : 'text-slate-400'}`}>At least one contract record is required.</p>
        </div>
      )}

      <div className="space-y-3">
        {formData.contracts.map((contract) => (
          <div key={contract.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center">
            <div>
              <p className="font-medium text-slate-800">
                {formData.serviceType === 'EOR' ? contract.contractNature || 'Contract' : 'Contractor Agreement'}
              </p>
              <p className="text-xs text-slate-500">
                {contract.startDate} - {contract.endDate || 'Indefinite'}
              </p>
            </div>
            <button onClick={() => updateField('contracts', formData.contracts.filter(c => c.id !== contract.id))}
              className="text-gray-400 hover:text-red-500 p-2">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const StepCompensation = () => (
    <div className="space-y-6 w-full animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
         <div>
          <Label required>Effective Date</Label>
          <input type="date" className={getInputClass('effectiveDate')}
            onFocus={() => setFocusedField('effectiveDate')}
            value={formData.effectiveDate} onChange={e => updateField('effectiveDate', e.target.value)} />
        </div>
        <div>
          <Label required>Monthly Gross Salary</Label>
          <div className="flex gap-2">
            <select className={`w-24 px-2 py-2 border rounded-lg ${errors['salaryCurrency'] ? 'border-red-500' : 'border-gray-300'}`}
              onFocus={() => setFocusedField('salaryCurrency')}
              value={formData.salaryCurrency} onChange={e => updateField('salaryCurrency', e.target.value)}>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="SGD">SGD</option>
            </select>
            <input type="number" className={`flex-1 px-3 py-2 border rounded-lg ${errors['monthlyGrossSalary'] ? 'border-red-500' : 'border-gray-300'}`}
              onFocus={() => setFocusedField('monthlyGrossSalary')}
              value={formData.monthlyGrossSalary} onChange={e => updateField('monthlyGrossSalary', e.target.value)} />
          </div>
        </div>
         <div>
          <Label>Pay Mode</Label>
          <select className={getInputClass('payMode')}
            onFocus={() => setFocusedField('payMode')}
            value={formData.payMode} onChange={e => updateField('payMode', e.target.value)}>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>
         <div>
          <Label>Pay Type</Label>
          <select className={getInputClass('payType')}
            onFocus={() => setFocusedField('payType')}
            value={formData.payType} onChange={e => updateField('payType', e.target.value)}>
            <option value="Monthly">Monthly</option>
            <option value="Hourly">Hourly</option>
          </select>
        </div>
        <div>
          <Label>Payment Method</Label>
           <select className={getInputClass('paymentMethod')}
            onFocus={() => setFocusedField('paymentMethod')}
            value={formData.paymentMethod} onChange={e => updateField('paymentMethod', e.target.value)}>
            <option value="">Select Method</option>
            <option value="Direct Deposit">Direct Deposit</option>
            <option value="Cash">Cash</option>
          </select>
        </div>
         <div>
          <Label>Commission / Bonus</Label>
          <input type="number" className={getInputClass('commission')}
            onFocus={() => setFocusedField('commission')}
            value={formData.commission} onChange={e => updateField('commission', e.target.value)} />
        </div>
         <div>
          <Label>Other Allowances</Label>
          <input type="number" className={getInputClass('otherAllowances')}
            onFocus={() => setFocusedField('otherAllowances')}
            value={formData.otherAllowances} onChange={e => updateField('otherAllowances', e.target.value)} />
        </div>
      </div>
    </div>
  );

  const StepBank = () => (
    <div className="space-y-6 max-w-2xl animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
         <div>
           <Label>Bank Info Name</Label>
           <input type="text" placeholder="e.g. Primary Account" className={getInputClass('bankInfoName')}
             onFocus={() => setFocusedField('bankInfoName')}
             value={formData.bankInfoName} onChange={e => updateField('bankInfoName', e.target.value)} />
         </div>
        <div>
          <Label required>Bank Country/Region</Label>
          <input type="text" className={getInputClass('bankCountry')}
            onFocus={() => setFocusedField('bankCountry')}
            value={formData.bankCountry} onChange={e => updateField('bankCountry', e.target.value)} />
        </div>
        <div>
           <Label required>Bank Name</Label>
           <input type="text" className={getInputClass('bankName')}
             onFocus={() => setFocusedField('bankName')}
             value={formData.bankName} onChange={e => updateField('bankName', e.target.value)} />
         </div>
         <div>
           <Label required>Account Holder Name</Label>
           <input type="text" className={getInputClass('accountHolderName')}
             onFocus={() => setFocusedField('accountHolderName')}
             value={formData.accountHolderName} onChange={e => updateField('accountHolderName', e.target.value)} />
         </div>
          <div>
           <Label>Account Type</Label>
           <select className={getInputClass('accountType')}
             onFocus={() => setFocusedField('accountType')}
             value={formData.accountType} onChange={e => updateField('accountType', e.target.value)}>
             <option value="Checking">Checking</option>
             <option value="Savings">Savings</option>
           </select>
         </div>
          <div>
           <Label>Recipient Type</Label>
           <select className={getInputClass('recipientType')}
             onFocus={() => setFocusedField('recipientType')}
             value={formData.recipientType} onChange={e => updateField('recipientType', e.target.value)}>
             <option value="Individual">Individual</option>
             <option value="Business">Business</option>
           </select>
         </div>
         <div>
           <Label required>Account Number</Label>
           <input type="text" className={getInputClass('accountNumber')}
             onFocus={() => setFocusedField('accountNumber')}
             value={formData.accountNumber} onChange={e => updateField('accountNumber', e.target.value)} />
         </div>
          <div>
           <Label>IBAN</Label>
           <input type="text" className={getInputClass('iban')}
             onFocus={() => setFocusedField('iban')}
             value={formData.iban} onChange={e => updateField('iban', e.target.value)} />
         </div>
         <div>
           <Label>SWIFT Code</Label>
           <input type="text" className={getInputClass('swiftCode')}
             onFocus={() => setFocusedField('swiftCode')}
             value={formData.swiftCode} onChange={e => updateField('swiftCode', e.target.value)} />
         </div>
          <div>
           <Label>Currency</Label>
           <select className={getInputClass('bankCurrency')}
               onFocus={() => setFocusedField('bankCurrency')}
               value={formData.bankCurrency} onChange={e => updateField('bankCurrency', e.target.value)}>
               <option value="USD">USD</option>
               <option value="EUR">EUR</option>
               <option value="CNY">CNY</option>
               <option value="SGD">SGD</option>
           </select>
         </div>
          <div>
           <Label>Branch Name</Label>
           <input type="text" className={getInputClass('branchName')}
             onFocus={() => setFocusedField('branchName')}
             value={formData.branchName} onChange={e => updateField('branchName', e.target.value)} />
         </div>
          <div>
           <Label>Remittance Info</Label>
           <input type="text" className={getInputClass('remittanceInfo')}
             onFocus={() => setFocusedField('remittanceInfo')}
             value={formData.remittanceInfo} onChange={e => updateField('remittanceInfo', e.target.value)} />
         </div>
          <div className="col-span-2">
            <Label>Bank Branch Address</Label>
            <input type="text" className={getInputClass('branchAddress')}
              onFocus={() => setFocusedField('branchAddress')}
              value={formData.branchAddress} onChange={e => updateField('branchAddress', e.target.value)} />
          </div>
          <div className="col-span-2">
            <Label>Bank Details Copy Attachment</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-slate-500 hover:bg-gray-50 transition-colors cursor-pointer">
              <p>Click to upload bank proof document</p>
            </div>
          </div>
      </div>
    </div>
  );

  const StepVisa = () => (
    <div className="space-y-6 w-full animate-fade-in">
       <div className="flex justify-between items-center">
         <h3 className="font-bold text-slate-800">Visa Records</h3>
         <button onClick={() => { setTempVisa({}); setIsVisaModalOpen(true); }}
           className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1">
           <Plus size={16} /> Add Visa
         </button>
      </div>

      {formData.visas.length === 0 && (
        <div className={`text-center p-8 border-2 border-dashed rounded-xl bg-gray-50 ${errors['visas'] ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
          <Globe className={`mx-auto mb-2 ${errors['visas'] ? 'text-red-400' : 'text-slate-400'}`} size={32} />
          <p className={`${errors['visas'] ? 'text-red-600 font-medium' : 'text-slate-500'}`}>No visa records added.</p>
          {formData.serviceType === 'GlobalVisa' && (
            <p className={`text-xs ${errors['visas'] ? 'text-red-500' : 'text-slate-400'}`}>At least one record is required.</p>
          )}
        </div>
      )}

      <div className="space-y-3">
        {formData.visas.map((visa) => (
          <div key={visa.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center">
            <div>
               <p className="font-medium text-slate-800">{visa.identityType} - {visa.identityNo}</p>
               <p className="text-xs text-slate-500">Expires: {visa.expireDate}</p>
            </div>
            <button onClick={() => updateField('visas', formData.visas.filter(v => v.id !== visa.id))}
              className="text-gray-400 hover:text-red-500 p-2">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const StepReview = () => (
    <div className="space-y-6 w-full animate-fade-in">
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center space-y-4">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
          <Check size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ready to Submit?</h2>
          <p className="text-slate-500 mt-2">
            You are about to create a new <strong>{formData.serviceType}</strong> profile for <strong>{formData.fullName}</strong>.
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg text-left text-sm space-y-2 max-w-md mx-auto">
           <div className="flex justify-between">
             <span className="text-slate-500">Email:</span>
             <span className="font-medium">{formData.email}</span>
           </div>
           <div className="flex justify-between">
             <span className="text-slate-500">Client:</span>
             <span className="font-medium">{formData.client || 'N/A'}</span>
           </div>
           <div className="flex justify-between">
             <span className="text-slate-500">Project:</span>
             <span className="font-medium">{formData.project || 'N/A'}</span>
           </div>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'context': return <StepContext />;
      case 'details': return <StepDetails />;
      case 'contract': return <StepContract />;
      case 'compensation': return <StepCompensation />;
      case 'bank': return <StepBank />;
      case 'visa': return <StepVisa />;
      case 'review': return <StepReview />;
      default: return null;
    }
  };

  const saveContract = () => {
    if (!tempContract.startDate) return;
    const newContract: ContractRecord = {
      id: Date.now().toString(),
      startDate: tempContract.startDate || '',
      endDate: tempContract.endDate,
      contractNature: tempContract.contractNature,
      contractType: tempContract.contractType,
      attachment: tempContract.attachment,
      paymentDate: tempContract.paymentDate,
      feeCurrency: tempContract.feeCurrency,
      contractorFee: tempContract.contractorFee,
    };
    updateField('contracts', [...formData.contracts, newContract]);
    setIsContractModalOpen(false);
  };

  const saveVisa = () => {
    if (!tempVisa.identityType || !tempVisa.identityNo) return;
    const newVisa: VisaRecord = {
      id: Date.now().toString(),
      identityType: tempVisa.identityType || '',
      identityNo: tempVisa.identityNo || '',
      issueDate: tempVisa.issueDate || '',
      expireDate: tempVisa.expireDate || '',
      issuingCountry: tempVisa.issuingCountry,
      attachment: tempVisa.attachment || '',
    };
    updateField('visas', [...formData.visas, newVisa]);
    setIsVisaModalOpen(false);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-gray-50">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
        <div className="p-6 border-b border-gray-100">
           <button 
             onClick={() => navigate('/people')}
             className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-4 text-sm font-medium"
           >
             <ArrowLeft size={16} />
             Back to People
           </button>
           <h1 className="text-xl font-bold text-slate-800">Add Person</h1>
           <p className="text-slate-500 text-xs mt-1">Create a new profile</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex;
            const isCompleted = index < currentStepIndex;
            const isAccessible = index <= maxStepReached;

            return (
              <button
                key={step.id}
                onClick={() => isAccessible && setCurrentStepIndex(index)}
                disabled={!isAccessible}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all relative
                  ${isActive 
                    ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' 
                    : isAccessible 
                      ? 'text-slate-600 hover:bg-gray-50' 
                      : 'text-slate-400 cursor-not-allowed opacity-60'}
                `}
              >
                {/* Progress Line */}
                {index !== steps.length - 1 && (
                  <div className={`absolute left-6 top-10 bottom-[-14px] w-0.5 z-0
                    ${isCompleted ? 'bg-green-200' : 'bg-gray-100'}
                  `} />
                )}
                
                <div className={`
                  relative z-10 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border
                  ${isActive ? 'border-primary-600 bg-primary-600 text-white' : 
                    isCompleted ? 'border-green-500 bg-green-500 text-white' : 
                    'border-gray-300 bg-white'}
                `}>
                  {isCompleted ? <Check size={12} /> : <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-gray-300'}`} />}
                </div>
                
                <div className="flex-1">
                  <span className="block text-sm">{step.label}</span>
                </div>
                
                {isCompleted && <Check size={16} className="text-green-500" />}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-gray-50/50">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
               <h2 className="text-2xl font-bold text-slate-800">{currentStep.label}</h2>
               <p className="text-slate-500 text-sm mt-1">Step {currentStepIndex + 1} of {steps.length}</p>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-8 min-h-[400px]">
                {renderStepContent()}
              </div>

              {/* Help Panel */}
              <div className="hidden xl:block w-80 shrink-0 sticky top-0">
                <Card className="border-blue-100 shadow-sm bg-blue-50/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base text-blue-700">
                      <HelpCircle size={18} />
                      Field Guide
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 leading-relaxed">
                    {focusedField && FIELD_HELP_TEXT[focusedField] ? (
                      <div className="animate-fade-in">
                        <p className="font-medium text-slate-900 mb-1 capitalize">{focusedField.replace(/([A-Z])/g, ' $1').trim()}</p>
                        {FIELD_HELP_TEXT[focusedField]}
                      </div>
                    ) : (
                      <p className="text-slate-400 italic">
                        Focus on any input field to see specific instructions and requirements here.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-white border-t border-gray-200 p-4 px-8 flex justify-between items-center shrink-0">
          <button 
            onClick={() => setCurrentStepIndex(prev => Math.max(0, prev - 1))}
            disabled={currentStepIndex === 0}
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-slate-600 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          <button 
            onClick={handleNext}
            className="px-8 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 shadow-sm shadow-primary-500/20 flex items-center gap-2 transition-all"
          >
            {currentStepIndex === steps.length - 1 ? (
              <>Submit <Check size={18} /></>
            ) : (
              <>Next Step <ChevronRight size={18} /></>
            )}
          </button>
        </div>
      </main>

      {/* Contract Modal */}
      <Modal isOpen={isContractModalOpen} onClose={() => setIsContractModalOpen(false)} title="Add Contract Record">
        <div className="space-y-4">
          {formData.serviceType === 'EOR' ? (
            <>
              <div>
                <Label>Contract Nature</Label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  onFocus={() => setFocusedField('contractNature')}
                  value={tempContract.contractNature || ''}
                  onChange={e => setTempContract({...tempContract, contractNature: e.target.value})}>
                   <option value="">Select Nature</option>
                   <option value="Permanent">Permanent</option>
                   <option value="Fixed-term">Fixed-term</option>
                </select>
              </div>
              <div>
                <Label>Contract Type</Label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  onFocus={() => setFocusedField('contractType')}
                  value={tempContract.contractType || ''}
                  onChange={e => setTempContract({...tempContract, contractType: e.target.value})}>
                   <option value="">Select Type</option>
                   <option value="Employment Contract">Employment Contract</option>
                   <option value="Secondment Agreement">Secondment Agreement</option>
                </select>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <Label>Contractor Fee</Label>
                 <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                   onFocus={() => setFocusedField('contractorFee')}
                   value={tempContract.contractorFee || ''}
                   onChange={e => setTempContract({...tempContract, contractorFee: Number(e.target.value)})} />
               </div>
               <div>
                 <Label>Currency</Label>
                 <select className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                   onFocus={() => setFocusedField('feeCurrency')}
                   value={tempContract.feeCurrency || 'USD'}
                   onChange={e => setTempContract({...tempContract, feeCurrency: e.target.value})}>
                   <option value="USD">USD</option>
                   <option value="EUR">EUR</option>
                 </select>
               </div>
               <div className="col-span-2">
                  <Label>Payment Date</Label>
                  <input type="text" placeholder="e.g. 25th of each month" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    onFocus={() => setFocusedField('paymentDate')}
                    value={tempContract.paymentDate || ''}
                    onChange={e => setTempContract({...tempContract, paymentDate: e.target.value})} />
               </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Start Date</Label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('startDate')}
                value={tempContract.startDate || ''}
                onChange={e => setTempContract({...tempContract, startDate: e.target.value})} />
            </div>
            <div>
              <Label>End Date</Label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('endDate')}
                value={tempContract.endDate || ''}
                onChange={e => setTempContract({...tempContract, endDate: e.target.value})} />
            </div>
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <button onClick={() => setIsContractModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={saveContract} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Add Record</button>
          </div>
        </div>
      </Modal>

      {/* Visa Modal */}
      <Modal isOpen={isVisaModalOpen} onClose={() => setIsVisaModalOpen(false)} title="Add Visa Record">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Identity Type</Label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('identityType')}
                value={tempVisa.identityType || ''}
                onChange={e => setTempVisa({...tempVisa, identityType: e.target.value})}>
                <option value="">Select Type</option>
                <option value="Passport">Passport</option>
                <option value="Work Permit">Work Permit</option>
              </select>
            </div>
            <div>
              <Label required>Identity No</Label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('identityNo')}
                value={tempVisa.identityNo || ''}
                onChange={e => setTempVisa({...tempVisa, identityNo: e.target.value})} />
            </div>
          </div>
          
          <div>
            <Label>Issuing Country</Label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              onFocus={() => setFocusedField('issuingCountry')}
              value={tempVisa.issuingCountry || ''}
              onChange={e => setTempVisa({...tempVisa, issuingCountry: e.target.value})}>
              <option value="">Select Country</option>
              <option value="United States">United States</option>
              <option value="Singapore">Singapore</option>
              <option value="China">China</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label required>Issue Date</Label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('issueDate')}
                value={tempVisa.issueDate || ''}
                onChange={e => setTempVisa({...tempVisa, issueDate: e.target.value})} />
            </div>
            <div>
              <Label required>Expire Date</Label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                onFocus={() => setFocusedField('expireDate')}
                value={tempVisa.expireDate || ''}
                onChange={e => setTempVisa({...tempVisa, expireDate: e.target.value})} />
            </div>
          </div>

           <div>
            <Label required>Work Visa Attachment</Label>
             <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center text-slate-500 hover:bg-gray-50 transition-colors cursor-pointer">
               <p className="text-sm">Click to upload visa document</p>
             </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button onClick={() => setIsVisaModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={saveVisa} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Add Record</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
