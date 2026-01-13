import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockTemplates, mockProjects } from '../data';
import { mockClients } from '../../clients/data';
import { ProjectTemplate, Project, ServiceType, HRMSConfig } from '../types';
import { ArrowLeft, Check, ChevronRight, FileText, Users, Server, Info, X, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const CURRENCY_OPTIONS = [
  { label: 'USD - US Dollar', value: 'USD' },
  { label: 'SGD - Singapore Dollar', value: 'SGD' },
  { label: 'CNY - Chinese Yuan', value: 'CNY' },
  { label: 'EUR - Euro', value: 'EUR' }
];

const CANDIDATE_MANAGER_OPTIONS = [
  { label: 'Line Manager', value: 'Line Manager' },
  { label: 'HR Manager', value: 'HR Manager' },
  { label: 'Department Head', value: 'Department Head' },
  { label: 'Recruiter', value: 'Recruiter' }
];

const ALLOWANCE_OPTIONS = [
  { label: 'Arrears Basic Pay', value: 'Arrears Basic Pay' },
  { label: 'Transport', value: 'Transport' },
  { label: 'Meal', value: 'Meal' },
  { label: 'Housing', value: 'Housing' },
  { label: 'Fixed Bonus', value: 'Fixed Bonus' }
];

const VISA_EMPLOYMENT_OPTIONS = [
  { label: 'Employment Pass', value: 'EP' },
  { label: 'S Pass', value: 'SP' },
  { label: 'Work Permit', value: 'WP' }
];

const VISA_DEPENDANT_OPTIONS = [
  { label: 'Dependant\'s Pass', value: 'DP' },
  { label: 'LTVP', value: 'LTVP' }
];

const SUPPLEMENTARY_COUNTRY_OPTIONS = [
  { label: 'Aruba', value: 'Aruba' },
  { label: 'Australia', value: 'Australia' },
  { label: 'Austria', value: 'Austria' },
  { label: 'China', value: 'China' },
  { label: 'France', value: 'France' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Hong Kong', value: 'Hong Kong' },
  { label: 'India', value: 'India' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'United States', value: 'United States' }
];

const INVOICE_SUBMITTER_OPTIONS = [
  { label: 'Contractor', value: 'Contractor' },
  { label: 'Client', value: 'Client' },
  { label: 'BIPO', value: 'BIPO' }
];

const LOCATION_TREE: Record<string, string[]> = {
  'APAC': ['Singapore', 'China', 'Hong Kong', 'Japan', 'India', 'Australia', 'Malaysia', 'Vietnam', 'Thailand', 'Philippines', 'Indonesia'],
  'EMEA': ['United Kingdom', 'France', 'Germany', 'Austria', 'Netherlands', 'Ireland', 'Spain', 'Italy', 'Switzerland', 'Belgium', 'Sweden', 'Norway', 'Denmark'],
  'Americas': ['USA', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Chile', 'Colombia']
};

const parseClientLocation = (locationStr: string) => {
  if (!locationStr) return { region: '', country: '' };
  
  // Handle "Region / Country" format from mock data
  if (locationStr.includes('/')) {
    const [regionPart, countryPart] = locationStr.split('/').map(s => s.trim());
    
    // Map mock regions to standard regions
    let region = regionPart;
    if (regionPart === 'North America' || regionPart === 'South America') region = 'Americas';
    if (regionPart === 'Europe') region = 'EMEA';
    if (regionPart === 'Asia') region = 'APAC';
    
    return { region, country: countryPart };
  }
  
  return { region: 'APAC', country: locationStr }; // Default fallback
};

interface MultiSelectProps {
  label: React.ReactNode;
  value: string[];
  options: { label: string; value: string }[];
  onChange: (value: string[]) => void;
  description?: string;
  onHelpTextChange?: (text: string | null) => void;
}

const MultiSelectField: React.FC<MultiSelectProps> = ({ label, value, options, onChange, description, onHelpTextChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isClicking = useRef(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (onHelpTextChange && description) {
      if (isOpen) {
        onHelpTextChange(description);
      } else {
        // We only clear if this specific field is closing.
        // In a real scenario, we might want to check if another field opened, 
        // but for now, clearing on close is the expected behavior for "focus" based help.
        onHelpTextChange(null);
      }
    }
  }, [isOpen, description, onHelpTextChange]);

  const handleSelect = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter(v => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
    setSearchTerm('');
    inputRef.current?.focus();
  };

  const handleRemove = (valueToRemove: string) => {
    onChange(value.filter(v => v !== valueToRemove));
  };

  const filteredOptions = options.filter(o => 
    o.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-2" ref={containerRef}>
      <Label className="flex items-center gap-1">{label}</Label>
      <div className="relative">
        <div 
            className="relative min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 cursor-text"
            onMouseDown={(e) => {
              // Prevent default focus behavior on container click to handle toggle logic manually
              if (e.target !== inputRef.current) {
                e.preventDefault();
              }
              isClicking.current = true;
            }}
            onClick={() => {
              setIsOpen(prev => !prev);
              if (!isOpen) {
                inputRef.current?.focus();
              }
              // Reset clicking flag after a short delay to allow focus event to check it
              setTimeout(() => {
                isClicking.current = false;
              }, 100);
            }}
        >
            <div className="flex flex-wrap gap-2 pr-6">
            {value.map(v => {
                const optionLabel = options.find(o => o.value === v)?.label || v;
                return (
                <Badge key={v} variant="secondary" className="gap-1 pr-1 hover:bg-secondary/80">
                    {optionLabel} 
                    <div 
                    className="rounded-full hover:bg-secondary-foreground/20 p-0.5 cursor-pointer transition-colors"
                    onClick={(e) => { e.stopPropagation(); handleRemove(v); }}
                    >
                    <X className="h-3 w-3" />
                    </div>
                </Badge>
                );
            })}
            <input
                ref={inputRef}
                type="text"
                className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground min-w-[80px] h-6"
                placeholder={value.length === 0 ? "Select..." : ""}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => {
                  if (!isClicking.current) {
                    setIsOpen(true);
                  }
                }}
            />
            </div>
            
            <div className="absolute right-3 top-3 pointer-events-none">
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
        </div>

        {isOpen && (
            <div className="absolute top-full left-0 mt-2 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95 z-50 max-h-[200px] overflow-y-auto">
            {filteredOptions.length === 0 ? (
                <div className="p-2 text-muted-foreground text-sm text-center">No results found.</div>
            ) : (
                filteredOptions.map(option => {
                const isSelected = value.includes(option.value);
                return (
                    <div 
                    key={option.value}
                    className={`
                        relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none 
                        hover:bg-accent hover:text-accent-foreground transition-colors
                        ${isSelected ? 'bg-accent/50' : ''}
                    `}
                    onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(option.value);
                    }}
                    >
                    <span className="flex-1 truncate">{option.label}</span>
                    {isSelected && (
                        <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                        </span>
                    )}
                    </div>
                );
                })
            )}
            </div>
        )}
      </div>
    </div>
  );
};


const STEPS = [
  { id: 'template', title: 'Select Template' },
  { id: 'basic', title: 'Basic Info' },
  { id: 'assignee', title: 'Assignee Settings' },
  { id: 'config', title: 'Business Settings' },
  { id: 'hrms', title: 'HRMS Integration' },
  { id: 'payroll', title: 'Payroll Cycle' },
  { id: 'review', title: 'Review' }
];

export const CreateProjectPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('id');

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<ProjectTemplate | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    code: '',
    clientId: '',
    location: { region: '', country: '' },
    serviceType: 'EOR',
    status: 'Draft',
    roles: [],
    config: {
      hrmsSettings: { enabled: false }
    }
  });

  // Load project data if editing a draft
  useEffect(() => {
    if (projectId) {
      const project = mockProjects.find(p => p.id === projectId);
      if (project) {
        setFormData(project);
        
        // Skip to Basic Info step for drafts
        setCurrentStep(1);

        // Find and set template if exists
        if (project.templateId) {
          const template = mockTemplates.find(t => t.id === project.templateId);
          if (template) {
            setSelectedTemplate(template);
          }
        } else {
            // Try to match template by service type for visual consistency
            const template = mockTemplates.find(t => t.serviceType === project.serviceType);
            if (template) {
                setSelectedTemplate(template);
            }
        }
      }
    }
  }, [projectId]);

  const [helpText, setHelpText] = useState<string | null>(null);

  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string>('');

  const LocationSelector = ({ 
    value, 
    onChange 
  }: { 
    value: { region: string, country: string }, 
    onChange: (val: { region: string, country: string }) => void 
  }) => {
    return (
      <div className="relative">
        <div 
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer hover:bg-accent hover:text-accent-foreground"
          onClick={() => setIsLocationOpen(!isLocationOpen)}
        >
          {value.region && value.country ? (
            <span>{value.region} / <span className="font-medium text-primary">{value.country}</span></span>
          ) : (
            <span className="text-muted-foreground">Select Location</span>
          )}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </div>
        
        {isLocationOpen && (
          <>
            <div className="fixed inset-0 z-50" onClick={() => setIsLocationOpen(false)} />
            <div className="absolute top-full left-0 mt-2 w-[400px] rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95 z-50 flex h-[300px] overflow-hidden">
              {/* Regions Column */}
              <div className="w-1/3 border-r overflow-y-auto bg-muted/20">
                {Object.keys(LOCATION_TREE).map(region => (
                  <div 
                    key={region}
                    className={`
                      flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground
                      ${(selectedRegion === region || value.region === region) ? 'bg-accent text-accent-foreground font-medium' : ''}
                    `}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRegion(region);
                    }}
                    onMouseEnter={() => setSelectedRegion(region)}
                  >
                    {region}
                    <ChevronRight className="h-3 w-3 opacity-50" />
                  </div>
                ))}
              </div>
              
              {/* Countries Column */}
              <div className="flex-1 overflow-y-auto p-1">
                {(selectedRegion || value.region) ? (
                  (LOCATION_TREE[selectedRegion || value.region] || []).map(country => (
                    <div 
                      key={country}
                      className={`
                        flex items-center px-3 py-2 text-sm rounded-sm cursor-pointer hover:bg-accent hover:text-accent-foreground
                        ${value.country === country ? 'bg-accent/50 text-accent-foreground' : ''}
                      `}
                      onClick={() => {
                        onChange({ region: selectedRegion || value.region, country });
                        setIsLocationOpen(false);
                      }}
                    >
                      {value.country === country && <Check className="mr-2 h-3 w-3 text-primary" />}
                      <span className={value.country === country ? 'font-medium' : 'pl-5'}>{country}</span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                    Select a region
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  const getSteps = () => {
    let steps = STEPS;
    if (formData.serviceType !== 'EOR' && formData.serviceType !== 'GPO') {
      steps = steps.filter(step => step.id !== 'hrms');
    }
    if (formData.serviceType === 'GPO') {
      steps = steps.filter(step => step.id !== 'config');
    }
    
    // Show Payroll Cycle only for EOR/GPO when HRMS is disabled
    const isEorOrGpo = formData.serviceType === 'EOR' || formData.serviceType === 'GPO';
    const isHrmsEnabled = formData.config?.hrmsSettings?.enabled;
    
    if (!isEorOrGpo || isHrmsEnabled) {
      steps = steps.filter(step => step.id !== 'payroll');
    }
    
    return steps;
  };

  const steps = getSteps();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit
      console.log('Creating project:', { ...formData, templateId: selectedTemplate?.id });
      navigate('/projects');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/projects');
    }
  };

  const handleTemplateSelect = (template: ProjectTemplate) => {
    setSelectedTemplate(template);
    setFormData(prev => ({
      ...prev,
      serviceType: template.serviceType,
      config: {
        ...template.defaultConfig,
        hrmsSettings: { enabled: false }
      }
    }));
  };

  const updateHRMSConfig = (updates: Partial<HRMSConfig>) => {
    setFormData(prev => ({
      ...prev,
      config: {
        ...prev.config!,
        hrmsSettings: {
          ...prev.config?.hrmsSettings!,
          ...updates
        }
      }
    }));
  };

  const updateEntityIntegration = (updates: Partial<HRMSConfig['entityIntegration']>) => {
    setFormData(prev => ({
      ...prev,
      config: {
        ...prev.config!,
        hrmsSettings: {
          ...prev.config?.hrmsSettings!,
          entityIntegration: {
            ...(prev.config?.hrmsSettings?.entityIntegration || { companyCode: '', displayInPayroll: false }),
            ...updates
          }
        }
      }
    }));
  };

  const updateBusinessSettings = (updates: Partial<HRMSConfig['businessSettings']>) => {
    setFormData(prev => ({
      ...prev,
      config: {
        ...prev.config!,
        hrmsSettings: {
          ...prev.config?.hrmsSettings!,
          businessSettings: {
            ...(prev.config?.hrmsSettings?.businessSettings || { 
              employeeWebRoleCode: 'WEB_ROLE',
              visaAttachmentTypeCode: 'AT_VISA',
              offerAttachmentTypeCode: 'AT_OFFER',
              dependantVisaAttachmentTypeCode: 'DEPENDANT_VISA',
              timeZone: 'Asia/Singapore'
            }),
            ...updates
          }
        }
      }
    }));
  };

  const updatePayrollSettings = (updates: Partial<HRMSConfig['payrollSettings']>) => {
    setFormData(prev => ({
      ...prev,
      config: {
        ...prev.config!,
        hrmsSettings: {
          ...prev.config?.hrmsSettings!,
          payrollSettings: {
            ...(prev.config?.hrmsSettings?.payrollSettings || { enabled: false }),
            ...updates
          }
        }
      }
    }));
  };

  const renderStepContent = () => {
    switch (steps[currentStep].id) {
      case 'template': // Select Template
        return (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-right-4 duration-300">
            {mockTemplates.map(template => (
              <Card 
                key={template.id} 
                className={`cursor-pointer transition-all hover:border-primary ${selectedTemplate?.id === template.id ? 'border-primary ring-2 ring-primary/20' : ''}`}
                onClick={() => handleTemplateSelect(template)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    {template.name}
                    {selectedTemplate?.id === template.id && <Check className="h-4 w-4 text-primary" />}
                  </CardTitle>
                  <CardDescription>{template.serviceType}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'basic': // Basic Info
        const generateProjectCode = (clientName: string, country: string, serviceType: string) => {
          if (!clientName || !country || !serviceType) return '';
          const clientCode = clientName.substring(0, 4).toUpperCase();
          const countryCode = country.substring(0, 2).toUpperCase();
          const serviceCode = serviceType.substring(0, 3).toUpperCase();
          const randomSuffix = Math.floor(Math.random() * 100).toString().padStart(2, '0');
          return `${clientCode}-${countryCode}-${serviceCode}-${randomSuffix}`;
        };

        const updateFormDataWithCode = (updates: Partial<Project>) => {
          const newData = { ...formData, ...updates };
          const newCode = generateProjectCode(
            newData.clientName || '',
            newData.location?.country || '',
            newData.serviceType || ''
          );
          setFormData({ ...newData, code: newCode });
        };

        return (
          <div className="space-y-6 max-w-3xl animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Basic Project Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label><span className="text-red-500 mr-1">*</span>Client</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.clientId}
                  onChange={(e) => {
                    const client = mockClients.find(c => c.id === e.target.value);
                    const location = parseClientLocation(client?.companyLocation || '');
                    updateFormDataWithCode({
                      clientId: e.target.value,
                      clientName: client?.name || '',
                      legalEntityId: client?.legalEntities[0]?.id || '',
                      legalEntityName: client?.legalEntities[0]?.name || '',
                      location: location
                    });
                  }}
                >
                  <option value="">Select Client</option>
                  {mockClients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

               <div className="space-y-2">
                  <Label>Service Type</Label>
                  <Input value={formData.serviceType} disabled />
                </div>

                {formData.serviceType !== 'Contractor Service' && (
                  <div className="space-y-2">
                      <Label>Location</Label>
                      <LocationSelector 
                        value={formData.location || { region: '', country: '' }}
                        onChange={(val) => updateFormDataWithCode({ location: val })}
                      />
                  </div>
                )}

              <div className="space-y-2">
                <Label><span className="text-red-500 mr-1">*</span>Project Name</Label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. Acme SG EOR Expansion" 
                />
              </div>

              <div className="space-y-2">
                <Label><span className="text-red-500 mr-1">*</span>Project Code</Label>
                <Input 
                  value={formData.code}  
                  disabled
                  className="bg-muted text-muted-foreground font-mono"
                  placeholder="Auto-generated" 
                />
                <p className="text-xs text-muted-foreground">Generated based on Client, Location, and Service Type.</p>
              </div>
            </div>

            {/* Local Service Info */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-medium text-lg text-slate-800">Local Service Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Local Service</Label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.localService || ''}
                    onChange={(e) => setFormData({...formData, localService: e.target.value})}
                  >
                    <option value="">Select Local Service</option>
                    <option value="LS-Jelena">LS-Jelena</option>
                    <option value="LS-Standard">LS-Standard</option>
                    <option value="LS-Premium">LS-Premium</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Entity Info */}
            {formData.serviceType !== 'Global Visa' && formData.serviceType !== 'Contractor Service' && (
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-medium text-lg text-slate-800">Entity Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Entity</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={formData.providerEntity || ''}
                      onChange={(e) => setFormData({...formData, providerEntity: e.target.value})}
                    >
                      <option value="">Select Entity</option>
                      <option value="BIPO Entity_Singapore">BIPO Entity_Singapore</option>
                      <option value="BIPO Entity_HongKong">BIPO Entity_HongKong</option>
                      <option value="BIPO Entity_China">BIPO Entity_China</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* BIPO Info */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-medium text-lg text-slate-800">BIPO Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label><span className="text-red-500 mr-1">*</span>Contract Signing Parties</Label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.contractSigningParty || ''}
                    onChange={(e) => setFormData({...formData, contractSigningParty: e.target.value})}
                  >
                    <option value="">Select Party</option>
                    <option value="BIPO Singapore">BIPO Singapore</option>
                    <option value="BIPO Hong Kong">BIPO Hong Kong</option>
                    <option value="BIPO Shanghai">BIPO Shanghai</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>BIPO Project Manager</Label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.projectManager || ''}
                    onChange={(e) => setFormData({...formData, projectManager: e.target.value})}
                  >
                    <option value="">Please select</option>
                    <option value="PM-Alice">Alice Chen</option>
                    <option value="PM-Bob">Bob Smith</option>
                    <option value="PM-Carol">Carol Zhang</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payroll': // Payroll Cycle
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             <Card>
                <CardHeader>
                  <CardTitle className="text-base">Payroll Cycle</CardTitle>
                  <CardDescription>Configure when payroll is processed.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Frequency</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={formData.config?.payrollCycle?.frequency}
                      onChange={(e) => setFormData({
                        ...formData, 
                        config: { ...formData.config, payrollCycle: { ...formData.config?.payrollCycle!, frequency: e.target.value as any } }
                      })}
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Bi-weekly">Bi-weekly</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Cut-off Day</Label>
                    <Input 
                      type="number"
                      value={formData.config?.payrollCycle?.cutoffDay}
                      onChange={(e) => setFormData({
                        ...formData, 
                        config: { ...formData.config, payrollCycle: { ...formData.config?.payrollCycle!, cutoffDay: parseInt(e.target.value) } }
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Pay Day</Label>
                    <Input 
                      type="number"
                      value={formData.config?.payrollCycle?.payDay}
                      onChange={(e) => setFormData({
                        ...formData, 
                        config: { ...formData.config, payrollCycle: { ...formData.config?.payrollCycle!, payDay: parseInt(e.target.value) } }
                      })}
                    />
                  </div>
                </CardContent>
              </Card>
          </div>
        );

      case 'assignee': // Assignee Settings
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
             {/* Assignee Settings (Empty for now) */}
          </div>
        );

      case 'config': // Configuration
        const updateConfig = (updates: any) => {
          setFormData(prev => ({
            ...prev,
            config: { ...prev.config!, ...updates }
          }));
        };

        const updateVisaSettings = (updates: any) => {
          setFormData(prev => ({
            ...prev,
            config: {
              ...prev.config!,
              visaSettings: { ...(prev.config?.visaSettings || {}), ...updates }
            }
          }));
        };

        const updateAlerts = (updates: any) => {
          setFormData(prev => ({
            ...prev,
            config: {
              ...prev.config!,
              alerts: { ...(prev.config?.alerts || { visaExpiryDays: 0, contractRenewDays: 0 }), ...updates }
            }
          }));
        };
        
        const updateServiceScope = (updates: any) => {
          setFormData(prev => ({
            ...prev,
            config: {
              ...prev.config!,
              serviceScope: { ...(prev.config?.serviceScope || { complianceLevel: 'Standard', allowedAllowances: [] }), ...updates }
            }
          }));
        };

        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-9 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Business Settings</CardTitle>
                    <CardDescription>Configure operational settings for this project.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Contractor Service Fields */}
                    {formData.serviceType === 'Contractor Service' && (
                        <div className="grid grid-cols-2 gap-4">
                            <MultiSelectField
                                label="Supplementary Country/Region"
                                value={formData.config?.supplementaryCountry || []}
                                options={SUPPLEMENTARY_COUNTRY_OPTIONS}
                                onChange={(val) => updateConfig({ supplementaryCountry: val })}
                                description="Select the supplementary countries or regions for the contractor service."
                                onHelpTextChange={setHelpText}
                            />
                            <MultiSelectField
                                label="Additional Contractor Fee Currency"
                                value={formData.config?.additionalFeeCurrency || []}
                                options={CURRENCY_OPTIONS}
                                onChange={(val) => updateConfig({ additionalFeeCurrency: val })}
                                description="Select the currency for additional contractor fees."
                                onHelpTextChange={setHelpText}
                            />
                            <div className="space-y-2">
                                <Label className="flex items-center gap-1"><span className="text-red-500 mr-1">*</span>Invoice Submitter</Label>
                                <select 
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                    value={formData.config?.invoiceSubmitter || ''}
                                    onChange={(e) => updateConfig({ invoiceSubmitter: e.target.value })}
                                    onFocus={() => setHelpText('Select who will submit the invoice.')}
                                    onBlur={() => setHelpText(null)}
                                >
                                    <option value="">Select...</option>
                                    {INVOICE_SUBMITTER_OPTIONS.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Non-Contractor Service Fields */}
                    {formData.serviceType !== 'Contractor Service' && (
                    <>
                    {/* Row 1 */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Currency */}
                        <MultiSelectField
                            label="Currency Setting"
                            value={formData.config?.currency || []}
                            options={CURRENCY_OPTIONS}
                            onChange={(val) => updateConfig({ currency: val })}
                            description="The 'Currency' field options used for setting candidate information. If not configured here, all currency options will be available in the candidate information."
                            onHelpTextChange={setHelpText}
                        />

                        {/* Candidate Manager Type */}
                        {formData.serviceType !== 'Global Visa' && (
                          <MultiSelectField
                              label="Candidate Manager Type"
                              value={formData.config?.candidateManagerType || []}
                              options={CANDIDATE_MANAGER_OPTIONS}
                              onChange={(val) => updateConfig({ candidateManagerType: val })}
                              description="This field is used to filter the manager types in candidate manager information. If not filled in, all manager types will be displayed."
                              onHelpTextChange={setHelpText}
                          />
                        )}

                        {/* Allowance Type */}
                        {formData.serviceType !== 'Global Visa' && (
                          <MultiSelectField
                              label="Allowance Type"
                              value={formData.config?.serviceScope?.allowedAllowances || []}
                              options={ALLOWANCE_OPTIONS}
                              onChange={(val) => updateServiceScope({ allowedAllowances: val })}
                              description="Please configure the applicable HRMS allowance items for candidates in this project. Configure this field only after setting up the HRMS integration information."
                              onHelpTextChange={setHelpText}
                          />
                        )}
                    </div>

                    {/* Visa Settings */}
                    <div className="space-y-4 pt-4 border-t">
                        <h3 className="font-medium text-sm text-slate-900">Visa Settings</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="flex items-center gap-1">Work Visa Renew Reminder</Label>
                                <div className="relative">
                                    <Input 
                                        type="number" 
                                        value={formData.config?.alerts?.visaExpiryDays || ''}
                                        onChange={(e) => updateAlerts({ visaExpiryDays: parseInt(e.target.value) || 0 })}
                                        onFocus={() => setHelpText('Set the number of days before visa expiration for renewal reminder.')}
                                        onBlur={() => setHelpText(null)}
                                    />
                                    <span className="absolute right-3 top-2.5 text-sm text-muted-foreground">days</span>
                                </div>
                            </div>
                            <MultiSelectField
                                label="Supported Employment Visa"
                                value={formData.config?.visaSettings?.supportedEmploymentVisa || []}
                                options={VISA_EMPLOYMENT_OPTIONS}
                                onChange={(val) => updateVisaSettings({ supportedEmploymentVisa: val })}
                                description="Select the supported employment visa types."
                                onHelpTextChange={setHelpText}
                            />
                            <MultiSelectField
                                label="Supported Dependant Visa"
                                value={formData.config?.visaSettings?.supportedDependantVisa || []}
                                options={VISA_DEPENDANT_OPTIONS}
                                onChange={(val) => updateVisaSettings({ supportedDependantVisa: val })}
                                description="Select the supported dependant visa types."
                                onHelpTextChange={setHelpText}
                            />
                        </div>
                    </div>

                    {/* Contract Renewal Settings */}
                    {formData.serviceType !== 'Global Visa' && (
                      <div className="space-y-4 pt-4 border-t">
                          <h3 className="font-medium text-sm text-slate-900">Contract Renewal Settings</h3>
                          <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                  <Label>Contract Renewal Reminder</Label>
                                  <div className="relative">
                                      <Input 
                                          type="number" 
                                          value={formData.config?.alerts?.contractRenewDays || ''}
                                          onChange={(e) => updateAlerts({ contractRenewDays: parseInt(e.target.value) || 0 })}
                                      />
                                      <span className="absolute right-3 top-2.5 text-sm text-muted-foreground">days</span>
                                  </div>
                              </div>
                          </div>
                      </div>
                    )}
                    </>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Help Panel */}
              <div className="hidden lg:block sticky top-6 lg:col-span-3">
                {helpText && (
                  <Card className="bg-muted/50 border-dashed animate-in fade-in slide-in-from-left-4 duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Info className="h-4 w-4 text-primary" />
                        Field Guide
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {helpText}
                      </p>
                    </CardContent>
                  </Card>
                )}
                {!helpText && (
                  <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground border-2 border-dashed rounded-lg h-[200px]">
                    <Info className="h-8 w-8 mb-3 opacity-20" />
                    <p className="text-sm">Hover or focus on a field to see its description here.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'hrms': // HRMS Integration
        const hrms = formData.config?.hrmsSettings || { enabled: false };
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5 text-primary" />
                  HRMS Integration Status
                </CardTitle>
                <CardDescription>Connect this project to the central HRMS for data synchronization.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50">
                  <div className="space-y-0.5">
                    <Label className="text-base font-medium">Enable Integration</Label>
                    <div className="text-sm text-muted-foreground">Turn on to configure connection settings.</div>
                  </div>
                  <Switch
                    checked={hrms.enabled}
                    onCheckedChange={(checked) => updateHRMSConfig({ enabled: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            {hrms.enabled && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Environment & Entity</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>Environment</Label>
                      <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={hrms.environment}
                        onChange={(e) => updateHRMSConfig({ environment: e.target.value as any })}
                      >
                        <option value="">Select Environment</option>
                        <option value="UAT">UAT</option>
                        <option value="Production">Production</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>HRMS Company Code</Label>
                      <Input 
                        value={hrms.entityIntegration?.companyCode}
                        onChange={(e) => updateEntityIntegration({ companyCode: e.target.value })}
                        placeholder="e.g. CH01"
                      />
                    </div>
                    <div className="flex items-center space-x-2 pt-8">
                      <Switch 
                        id="display-payroll"
                        checked={hrms.entityIntegration?.displayInPayroll}
                        onCheckedChange={(checked) => updateEntityIntegration({ displayInPayroll: checked })}
                      />
                      <Label htmlFor="display-payroll">Display in Payroll Business</Label>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Business Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Contract Letter Code</Label>
                      <Input 
                        value={hrms.businessSettings?.contractLetterCode}
                        onChange={(e) => updateBusinessSettings({ contractLetterCode: e.target.value })}
                        placeholder="e.g. CH01"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Offer Letter Code</Label>
                      <Input 
                        value={hrms.businessSettings?.offerLetterCode}
                        onChange={(e) => updateBusinessSettings({ offerLetterCode: e.target.value })}
                        placeholder="e.g. hk_offer01"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>Employee Web Role Code</Label>
                      <Input 
                        value={hrms.businessSettings?.employeeWebRoleCode}
                        onChange={(e) => updateBusinessSettings({ employeeWebRoleCode: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>Visa Attachment Type Code</Label>
                      <Input 
                        value={hrms.businessSettings?.visaAttachmentTypeCode}
                        onChange={(e) => updateBusinessSettings({ visaAttachmentTypeCode: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>HRMS Time Zone</Label>
                      <Input 
                        value={hrms.businessSettings?.timeZone}
                        onChange={(e) => updateBusinessSettings({ timeZone: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">HRMS Payroll Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-medium">Payroll From HRMS</Label>
                      <Switch 
                        checked={hrms.payrollSettings?.enabled}
                        onCheckedChange={(checked) => updatePayrollSettings({ enabled: checked })}
                      />
                    </div>
                    {hrms.payrollSettings?.enabled && (
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label><span className="text-red-500 mr-1">*</span>HRMS Pay Group Code</Label>
                          <Input 
                            value={hrms.payrollSettings?.payGroupCode}
                            onChange={(e) => updatePayrollSettings({ payGroupCode: e.target.value })}
                            placeholder="e.g. CH01"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label><span className="text-red-500 mr-1">*</span>HRMS Company Code (Payroll)</Label>
                          <Input 
                            value={hrms.payrollSettings?.companyCode}
                            onChange={(e) => updatePayrollSettings({ companyCode: e.target.value })}
                            placeholder="e.g. CH01"
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        );

      case 'review': // Review
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <Card>
              <CardHeader>
                <CardTitle>Project Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Project Name:</span>
                    <div className="font-medium">{formData.name}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Client:</span>
                    <div className="font-medium">{formData.clientName}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Service Type:</span>
                    <div className="font-medium">{formData.serviceType}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <div className="font-medium">{formData.location?.country}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Template:</span>
                    <div className="font-medium">{selectedTemplate?.name}</div>
                  </div>
                  {(formData.serviceType === 'EOR' || formData.serviceType === 'GPO') && (
                    <div className="col-span-2 mt-4 pt-4 border-t">
                      <span className="text-muted-foreground block mb-2">HRMS Integration:</span>
                      {formData.config?.hrmsSettings?.enabled ? (
                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-md">
                          <div>
                            <span className="text-xs text-muted-foreground">Status</span>
                            <div className="font-medium text-green-600 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Enabled
                            </div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Environment</span>
                            <div className="font-medium">{formData.config.hrmsSettings.environment}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Company Code</span>
                            <div className="font-medium">{formData.config.hrmsSettings.entityIntegration?.companyCode}</div>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Payroll Sync</span>
                            <div className="font-medium">{formData.config.hrmsSettings.payrollSettings?.enabled ? 'Yes' : 'No'}</div>
                          </div>
                        </div>
                      ) : (
                         <div className="font-medium text-muted-foreground">Disabled</div>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-primary/10 p-4 rounded-lg text-sm text-primary">
              <p>Upon creation, the project will be in <strong>Draft</strong> status. You can configure stakeholders and detailed policies before activating it.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 pb-32">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/projects')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
        </Button>
        <h1 className="text-2xl font-bold">Create New Project</h1>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between relative mb-8 px-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          return (
            <div key={step.id} className="flex flex-col items-center relative z-10 px-4">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors
                ${isCompleted || isCurrent ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-muted text-muted-foreground'}
              `}>
                {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
              </div>
              <span className={`text-xs mt-2 font-medium ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}>
                {step.title}
              </span>
            </div>
          );
        })}
        {/* Progress Bar Background */}
        <div className="absolute top-5 left-0 w-full px-8 z-0">
            <div className="h-[2px] w-full bg-muted" />
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {renderStepContent()}
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-background border-t p-4 z-50">
        <div className="max-w-4xl mx-auto flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
            Back
          </Button>
          <Button onClick={handleNext} disabled={currentStep === 0 && !selectedTemplate}>
            {currentStep === STEPS.length - 1 ? 'Create Project' : 'Next'}
            {currentStep !== STEPS.length - 1 && <ChevronRight className="ml-2 h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
};
