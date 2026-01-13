import React, { useState, ChangeEvent, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LegalEntity, ServiceType, ClientStatus } from '../types';
import { Plus, Trash2, ArrowRight, ArrowLeft, Check, Building, Globe, User, Pencil, Lock } from 'lucide-react';
import { mockClients } from '../data';

const STEPS = [
  { id: 'basics', title: 'Basic Profile', icon: Building, description: 'Set up the client\'s core identity.' },
  { id: 'security', title: 'Security', icon: Lock, description: 'Configure security settings.' },
  { id: 'entities', title: 'Legal Entities', icon: Globe, description: 'Register legal entities for operation.' },
  { id: 'admin', title: 'Client Admin', icon: User, description: 'Create the first administrator account.' },
];

export const CreateClientPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '', // Display Name
    fullName: '', // Full Name
    clientCode: '',
    logoUrl: '',
    serviceTypes: [] as ServiceType[],
    companyLocation: '', // Cascading result
    legalEntities: [] as Partial<LegalEntity>[],
    
    // Security
    ssoEnabled: false,
    ssoPlatform: 'AAD',
    ssoProtocol: 'OIDC',
    force2FA: false,

    adminName: '',
    adminEmail: '',
    adminPhone: '',
    adminPhonePrefix: '+65',
    adminEffectiveStartDate: '',
    adminEffectiveEndDate: '',
    adminLoginBy: 'Butter Account',
    adminAllowedSwitchSystem: 'All',
    adminLocation: '',
    adminTimeZone: '',
    adminLanguage: '',
  });

  const [locationState, setLocationState] = useState({
    region: '',
    country: ''
  });

  const [isEntityCreateDialogOpen, setIsEntityCreateDialogOpen] = useState(false);
  const [isEntityLinkDialogOpen, setIsEntityLinkDialogOpen] = useState(false);
  const [editingEntityIndex, setEditingEntityIndex] = useState<number | null>(null);
  const [selectedEntityIds, setSelectedEntityIds] = useState<string[]>([]);

  const [isAdminCreateDialogOpen, setIsAdminCreateDialogOpen] = useState(false);
  const [isAdminLinkDialogOpen, setIsAdminLinkDialogOpen] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  const [newEntity, setNewEntity] = useState<Partial<LegalEntity>>({
    name: '',
    entityCode: '',
    country: '',
    address: '',
  });

  // Mock cascading data
  const locations = {
    'North America': ['USA', 'Canada', 'Mexico'],
    'Europe': ['UK', 'Germany', 'France', 'Netherlands', 'Spain'],
    'Asia Pacific': ['Singapore', 'China', 'Hong Kong', 'Australia', 'Japan', 'India']
  };

  const handleClientCodeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value.toUpperCase();
    setFormData(prev => ({
      ...prev,
      clientCode: code,
    }));
  };

  const handleRegionChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const region = e.target.value;
    setLocationState({ region, country: '' });
    setFormData(prev => ({ ...prev, companyLocation: '' }));
  };

  const handleCountryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const country = e.target.value;
    setLocationState(prev => ({ ...prev, country }));
    setFormData(prev => ({ ...prev, companyLocation: `${locationState.region} / ${country}` }));
  };

  const handleSubmit = () => {
    // Construct the final client object structure
    const submissionData = {
      id: crypto.randomUUID(),
      name: formData.name,
      fullName: formData.fullName,
      clientCode: formData.clientCode,
      companyLocation: formData.companyLocation,
      logoUrl: formData.logoUrl,
      serviceType: formData.serviceTypes,
      legalEntities: formData.legalEntities as LegalEntity[], // Cast for mock
      contactPerson: {
        name: formData.adminName,
        email: formData.adminEmail,
        phone: formData.adminPhone,
        phonePrefix: formData.adminPhonePrefix,
        effectiveStartDate: formData.adminEffectiveStartDate,
        effectiveEndDate: formData.adminEffectiveEndDate,
        loginBy: formData.adminLoginBy as 'SSO' | 'Butter Account',
        allowedSwitchSystem: formData.adminAllowedSwitchSystem as 'All' | 'HRMS' | 'Athena',
        location: formData.adminLocation,
        timeZone: formData.adminTimeZone,
        language: formData.adminLanguage,
      },
      status: 'Draft' as ClientStatus, // Initial status
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: { // Default stats
        monthlyHires: 0,
        monthlyTerminations: 0,
        pendingRequests: 0,
        complianceAlerts: 0,
        totalEmployees: 0
      },
      riskConfig: { // Default risk config
        ssoEnabled: formData.ssoEnabled,
        force2FA: formData.force2FA,
        ssoPlatform: formData.ssoEnabled ? formData.ssoPlatform as 'AAD' | 'Okta' | 'Google' : undefined,
        ssoProtocol: formData.ssoEnabled ? formData.ssoProtocol as 'OIDC' | 'SAML' : undefined,
        msaEffectiveDate: new Date().toISOString().split('T')[0],
        msaExpiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        msaStatus: 'Valid' as const
      }
    };
    
    mockClients.unshift(submissionData);

    navigate('/clients');
  };

  const toggleServiceType = (type: ServiceType) => {
    setFormData(prev => ({
      ...prev,
      serviceTypes: prev.serviceTypes.includes(type)
        ? prev.serviceTypes.filter(t => t !== type)
        : [...prev.serviceTypes, type]
    }));
  };

  const availableEntities = useMemo(() => {
    const existingIds = new Set(formData.legalEntities.map(e => e.id));
    return mockClients
      .flatMap(c => c.legalEntities)
      .filter(e => !existingIds.has(e.id));
  }, [formData.legalEntities]);

  const handleSaveEntity = () => {
    if (newEntity.name && newEntity.country && newEntity.entityCode) {
      if (editingEntityIndex !== null) {
        // Update existing
        setFormData(prev => {
          const updated = [...prev.legalEntities];
          updated[editingEntityIndex] = { ...newEntity, id: updated[editingEntityIndex].id || crypto.randomUUID() };
          return { ...prev, legalEntities: updated };
        });
        setEditingEntityIndex(null);
      } else {
        // Add new
        setFormData(prev => ({
          ...prev,
          legalEntities: [...prev.legalEntities, { ...newEntity, id: crypto.randomUUID() }]
        }));
      }
      setNewEntity({ name: '', entityCode: '', country: '', address: '' });
      setIsEntityCreateDialogOpen(false);
    }
  };

  const handleLinkEntities = () => {
    const selectedEntities = availableEntities.filter(e => selectedEntityIds.includes(e.id));
    if (selectedEntities.length > 0) {
       setFormData(prev => ({
        ...prev,
        legalEntities: [...prev.legalEntities, ...selectedEntities]
      }));
      setSelectedEntityIds([]);
      setIsEntityLinkDialogOpen(false);
    }
  };

  const toggleEntitySelection = (id: string) => {
    setSelectedEntityIds(prev => 
      prev.includes(id) ? prev.filter(eid => eid !== id) : [...prev, id]
    );
  };

  const editEntity = (index: number) => {
    const entity = formData.legalEntities[index];
    setNewEntity({
      name: entity.name,
      entityCode: entity.entityCode,
      country: entity.country,
      address: entity.address
    });
    setEditingEntityIndex(index);
    setIsEntityCreateDialogOpen(true);
  };

  const removeEntity = (index: number) => {
    setFormData(prev => ({
      ...prev,
      legalEntities: prev.legalEntities.filter((_, i) => i !== index)
    }));
    if (editingEntityIndex === index) {
      setEditingEntityIndex(null);
      setNewEntity({ name: '', entityCode: '', country: '', address: '' });
    }
  };

  const availableUsers = [
    { id: 'u1', name: 'Alice Smith', email: 'alice@example.com', phone: '555-0100', prefix: '+1' },
    { id: 'u2', name: 'Bob Jones', email: 'bob@example.com', phone: '7700 900000', prefix: '+44' },
    { id: 'u3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '9123 4567', prefix: '+65' },
  ];

  const handleLinkAdmin = () => {
    if (selectedUserIds.length > 0) {
       const user = availableUsers.find(u => u.id === selectedUserIds[0]);
       if (user) {
         setFormData(prev => ({
           ...prev,
           adminName: user.name,
           adminEmail: user.email,
           adminPhone: user.phone,
           adminPhonePrefix: user.prefix
         }));
       }
       setIsAdminLinkDialogOpen(false);
       setSelectedUserIds([]);
    }
  };

  const toggleUserSelection = (id: string) => {
    setSelectedUserIds([id]);
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
        navigate('/clients');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Basic Info
        return (
          <div className="space-y-4 py-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName"><span className="text-red-500 mr-1">*</span>Full Name</Label>
                <Input 
                  id="fullName" 
                  value={formData.fullName} 
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, fullName: e.target.value})}
                  placeholder="e.g. Acme Corporation Ltd." 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name"><span className="text-red-500 mr-1">*</span>Display (Alias) Name</Label>
                <Input 
                  id="name" 
                  value={formData.name} 
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. Acme Corp" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="clientCode"><span className="text-red-500 mr-1">*</span>Client Code</Label>
                <Input 
                  id="clientCode" 
                  value={formData.clientCode} 
                  onChange={handleClientCodeChange}
                  placeholder="e.g. ACME" 
                />
              </div>
              
              <div className="space-y-2">
                <Label><span className="text-red-500 mr-1">*</span>Company Location</Label>
                <div className="grid grid-cols-2 gap-2">
                    <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={locationState.region}
                        onChange={handleRegionChange}
                    >
                        <option value="">Select Region</option>
                        {Object.keys(locations).map(region => (
                            <option key={region} value={region}>{region}</option>
                        ))}
                    </select>
                    <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={locationState.country}
                        onChange={handleCountryChange}
                        disabled={!locationState.region}
                    >
                        <option value="">Select Country</option>
                        {locationState.region && locations[locationState.region as keyof typeof locations].map(country => (
                            <option key={country} value={country}>{country}</option>
                        ))}
                    </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label><span className="text-red-500 mr-1">*</span>Service Types</Label>
              <div className="grid grid-cols-2 gap-4">
                {(['EOR', 'GPO', 'Global Visa', 'Contractor Service'] as ServiceType[]).map((type) => (
                  <label key={type} className="flex items-center gap-2 border rounded-lg p-3 cursor-pointer hover:bg-slate-50 transition-colors w-full">
                    <input 
                      type="checkbox" 
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                      checked={formData.serviceTypes.includes(type)}
                      onChange={() => toggleServiceType(type)}
                    />
                    <span className="font-medium text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="logo">Company Logo</Label>
                <div className="flex items-center gap-4">
                  {formData.logoUrl && (
                    <img src={formData.logoUrl} alt="Logo Preview" className="h-12 w-12 rounded-full border object-cover" />
                  )}
                  <div className="relative">
                    <Button variant="outline" type="button" onClick={() => document.getElementById('logo-upload')?.click()}>
                      Upload Logo
                    </Button>
                    <Input 
                      id="logo-upload" 
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setFormData(prev => ({ ...prev, logoUrl: reader.result as string }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyCode">Company Code (for Sign in)</Label>
                <div className="flex rounded-md shadow-sm">
                  <span className="inline-flex items-center px-4 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm whitespace-nowrap">
                    www.butterglobe.com/
                  </span>
                  <Input 
                    id="companyCode" 
                    className="rounded-l-none"
                    value={formData.clientCode} 
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, clientCode: e.target.value})}
                    placeholder="acme" 
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 1: // Security
        return (
          <div className="space-y-6 py-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-slate-50 p-4 rounded-lg border space-y-4">
              <h3 className="font-medium text-sm text-slate-900 border-b pb-2">SSO Configuration</h3>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Open SSO</Label>
                  <div className="text-xs text-muted-foreground">Enable Single Sign-On for this client.</div>
                </div>
                <Switch 
                  checked={formData.ssoEnabled}
                  onCheckedChange={(checked) => setFormData({...formData, ssoEnabled: checked})}
                />
              </div>

              {formData.ssoEnabled && (
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <Label>SSO Platform</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={formData.ssoPlatform}
                      onChange={(e) => setFormData({...formData, ssoPlatform: e.target.value})}
                    >
                      <option value="AAD">Microsoft Entra ID (AAD)</option>
                      <option value="Okta">Okta</option>
                      <option value="Google">Google Workspace</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>SSO Protocol</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={formData.ssoProtocol}
                      onChange={(e) => setFormData({...formData, ssoProtocol: e.target.value})}
                    >
                      <option value="OIDC">OIDC</option>
                      <option value="SAML">SAML</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border space-y-4">
              <h3 className="font-medium text-sm text-slate-900 border-b pb-2">2FA Configuration</h3>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Force 2FA</Label>
                  <div className="text-xs text-muted-foreground">Require Two-Factor Authentication for all users.</div>
                </div>
                <Switch 
                  checked={formData.force2FA}
                  onCheckedChange={(checked) => setFormData({...formData, force2FA: checked})}
                />
              </div>
            </div>
          </div>
        );

      case 2: // Legal Entities
        return (
          <div className="space-y-4 py-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-slate-50 p-4 rounded-lg border space-y-3">
              <h4 className="text-sm font-medium flex items-center gap-2">
                <Plus className="h-4 w-4" /> Add Legal Entity
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={() => setIsEntityCreateDialogOpen(true)} className="h-20 flex flex-col gap-2">
                  <Building className="h-6 w-6" />
                  Create New Entity
                </Button>
                <Button variant="outline" onClick={() => setIsEntityLinkDialogOpen(true)} className="h-20 flex flex-col gap-2">
                  <Globe className="h-6 w-6" />
                  Link Existing Entity
                </Button>
              </div>

              {/* Create Entity Dialog */}
              <Dialog open={isEntityCreateDialogOpen} onOpenChange={(open) => {
                setIsEntityCreateDialogOpen(open);
                if (!open) {
                  setNewEntity({ name: '', entityCode: '', country: '', address: '' });
                  setEditingEntityIndex(null);
                }
              }}>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>{editingEntityIndex !== null ? 'Edit Entity' : 'Create New Entity'}</DialogTitle>
                    <DialogDescription>
                      Enter the details of the legal entity.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label><span className="text-red-500 mr-1">*</span>Entity Name</Label>
                        <Input 
                          placeholder="e.g. Acme SG Pte. Ltd." 
                          value={newEntity.name}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label><span className="text-red-500 mr-1">*</span>Entity Code</Label>
                        <Input 
                          placeholder="e.g. ACME-SG" 
                          value={newEntity.entityCode}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, entityCode: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label><span className="text-red-500 mr-1">*</span>Country</Label>
                      <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={newEntity.country}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => setNewEntity({...newEntity, country: e.target.value})}
                      >
                        <option value="">Select Country</option>
                        <option value="Singapore">Singapore</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="China">China</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Address</Label>
                      <Input 
                        placeholder="Registered Address" 
                        value={newEntity.address}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, address: e.target.value})}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEntityCreateDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleSaveEntity} disabled={!newEntity.name || !newEntity.country || !newEntity.entityCode}>
                      {editingEntityIndex !== null ? 'Update' : 'Create'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Link Entity Dialog */}
              <Dialog open={isEntityLinkDialogOpen} onOpenChange={setIsEntityLinkDialogOpen}>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Link Existing Entity</DialogTitle>
                    <DialogDescription>
                      Select entities to link to this client.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="max-h-[300px] overflow-y-auto border rounded-md p-2 space-y-2">
                    {availableEntities.length === 0 ? (
                      <div className="text-center text-sm text-muted-foreground py-4">No available entities to link.</div>
                    ) : (
                      availableEntities.map(entity => (
                        <div key={entity.id} className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded cursor-pointer" onClick={() => toggleEntitySelection(entity.id)}>
                          <input 
                            type="checkbox" 
                            className="h-4 w-4 rounded border-gray-300"
                            checked={selectedEntityIds.includes(entity.id)}
                            onChange={() => toggleEntitySelection(entity.id)}
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{entity.name}</div>
                            <div className="text-xs text-muted-foreground">{entity.entityCode} • {entity.country}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEntityLinkDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleLinkEntities} disabled={selectedEntityIds.length === 0}>
                      Link Selected ({selectedEntityIds.length})
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-2">
              <Label>Registered Entities ({formData.legalEntities.length})</Label>
              {formData.legalEntities.length === 0 ? (
                <div className="text-sm text-muted-foreground text-center py-4 border border-dashed rounded-lg">
                  No entities added yet.
                </div>
              ) : (
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {formData.legalEntities.map((entity, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                      <div>
                        <div className="font-medium text-sm">{entity.name}</div>
                        <div className="text-xs text-muted-foreground">{entity.entityCode} • {entity.country}</div>
                      </div>
                      <div className="flex gap-2">
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600" onClick={() => editEntity(idx)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeEntity(idx)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 3: // Admin
        return (
          <div className="space-y-4 py-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800 mb-4">
                We will send an invitation email to this user to set up their password and access the Client Portal.
             </div>

             <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={() => setIsAdminCreateDialogOpen(true)} className="h-20 flex flex-col gap-2">
                  <User className="h-6 w-6" />
                  Create New Admin
                </Button>
                <Button variant="outline" onClick={() => setIsAdminLinkDialogOpen(true)} className="h-20 flex flex-col gap-2">
                  <Globe className="h-6 w-6" />
                  Link Existing User
                </Button>
              </div>

             {/* Create Admin Dialog */}
             <Dialog open={isAdminCreateDialogOpen} onOpenChange={setIsAdminCreateDialogOpen}>
                <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Admin</DialogTitle>
                    <DialogDescription>
                      Create a new user account for the client administrator.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                     {/* Basic Info */}
                     <div className="space-y-4">
                       <h3 className="font-medium text-sm text-slate-900 border-b pb-2">Basic Info</h3>
                       <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                           <Label htmlFor="adminName"><span className="text-red-500 mr-1">*</span>Full Name</Label>
                           <Input 
                             id="adminName" 
                             value={formData.adminName} 
                             onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, adminName: e.target.value})}
                             placeholder="John Doe" 
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="adminEmail"><span className="text-red-500 mr-1">*</span>Email Address</Label>
                           <Input 
                             id="adminEmail" 
                             type="email"
                             value={formData.adminEmail} 
                             onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, adminEmail: e.target.value})}
                             placeholder="john@company.com" 
                           />
                         </div>
                         <div className="space-y-2">
                           <Label htmlFor="adminPhone">Phone Number</Label>
                           <div className="flex gap-2">
                             <select
                               className="w-24 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                               value={formData.adminPhonePrefix}
                               onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminPhonePrefix: e.target.value})}
                             >
                               <option value="+65">+65 (SG)</option>
                               <option value="+86">+86 (CN)</option>
                               <option value="+1">+1 (US)</option>
                               <option value="+44">+44 (UK)</option>
                             </select>
                             <Input 
                               id="adminPhone" 
                               value={formData.adminPhone} 
                               onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, adminPhone: e.target.value})}
                               placeholder="9123 4567" 
                             />
                           </div>
                         </div>
                         <div className="space-y-2">
                           <Label>Login By</Label>
                           <select 
                             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                             value={formData.adminLoginBy}
                             onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminLoginBy: e.target.value})}
                           >
                             <option value="Butter Account">Butter Account</option>
                             <option value="SSO">SSO</option>
                           </select>
                         </div>
                         <div className="space-y-2">
                            <Label>Effective Start Date</Label>
                            <Input 
                              type="date"
                              value={formData.adminEffectiveStartDate}
                              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, adminEffectiveStartDate: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                            <Label>Effective End Date</Label>
                            <Input 
                              type="date"
                              value={formData.adminEffectiveEndDate}
                              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, adminEffectiveEndDate: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                           <Label>Allowed Switch System</Label>
                           <select 
                             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                             value={formData.adminAllowedSwitchSystem}
                             onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminAllowedSwitchSystem: e.target.value})}
                           >
                             <option value="All">All</option>
                             <option value="HRMS">HRMS</option>
                             <option value="Athena">Athena</option>
                           </select>
                         </div>
                       </div>
                     </div>

                     {/* Location Info */}
                     <div className="space-y-4">
                       <h3 className="font-medium text-sm text-slate-900 border-b pb-2">Location Info</h3>
                       <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                           <Label>Location</Label>
                           <select 
                             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                             value={formData.adminLocation}
                             onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminLocation: e.target.value})}
                           >
                             <option value="">Select Location</option>
                             <option value="Singapore">Singapore</option>
                             <option value="China">China</option>
                             <option value="United States">United States</option>
                           </select>
                         </div>
                         <div className="space-y-2">
                           <Label>Time Zone</Label>
                           <select 
                             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                             value={formData.adminTimeZone}
                             onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminTimeZone: e.target.value})}
                           >
                             <option value="">Select Time Zone</option>
                             <option value="GMT+8">GMT+8 (Singapore/China)</option>
                             <option value="GMT-5">GMT-5 (New York)</option>
                             <option value="GMT+0">GMT+0 (London)</option>
                           </select>
                         </div>
                         <div className="space-y-2">
                           <Label>Language</Label>
                           <select 
                             className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                             value={formData.adminLanguage}
                             onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({...formData, adminLanguage: e.target.value})}
                           >
                             <option value="">Select Language</option>
                             <option value="English">English</option>
                             <option value="Chinese">Chinese</option>
                           </select>
                         </div>
                       </div>
                     </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAdminCreateDialogOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsAdminCreateDialogOpen(false)} disabled={!formData.adminName || !formData.adminEmail}>
                      Save & Create
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

             {/* Link Admin Dialog */}
              <Dialog open={isAdminLinkDialogOpen} onOpenChange={setIsAdminLinkDialogOpen}>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Link Existing User</DialogTitle>
                    <DialogDescription>
                      Select a user to link as the client administrator.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="max-h-[300px] overflow-y-auto border rounded-md p-2 space-y-2">
                    {availableUsers.map(user => (
                      <div key={user.id} className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded cursor-pointer" onClick={() => toggleUserSelection(user.id)}>
                        <input 
                          type="radio" 
                          className="h-4 w-4 rounded border-gray-300"
                          checked={selectedUserIds.includes(user.id)}
                          onChange={() => toggleUserSelection(user.id)}
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email} • {user.prefix} {user.phone}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAdminLinkDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleLinkAdmin} disabled={selectedUserIds.length === 0}>
                      Link Selected User
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              
              {/* Display Linked Admin Info */}
              {formData.adminName && !isAdminCreateDialogOpen && !isAdminLinkDialogOpen && (
                 <div className="mt-4 border rounded-lg p-4 bg-slate-50 relative">
                    <h4 className="text-sm font-medium mb-2">Administrator Details</h4>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                      <div><span className="text-muted-foreground">Name:</span> {formData.adminName}</div>
                      <div><span className="text-muted-foreground">Email:</span> {formData.adminEmail}</div>
                      <div><span className="text-muted-foreground">Phone:</span> {formData.adminPhonePrefix} {formData.adminPhone}</div>
                      <div><span className="text-muted-foreground">Login:</span> {formData.adminLoginBy}</div>
                    </div>
                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-blue-600" onClick={() => setIsAdminCreateDialogOpen(true)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                 </div>
              )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/clients')}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Clients
          </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Client Onboarding</CardTitle>
          <CardDescription>
            Follow the steps to set up a new client in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {/* Steps Indicator */}
            <div className="flex items-center justify-between px-2 py-4 mb-6 relative">
            {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                
                return (
                <div key={step.id} className="flex flex-col items-center gap-2 relative z-10 bg-white px-4">
                    <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors
                    ${isActive ? 'border-primary bg-primary text-primary-foreground' : 
                        isCompleted ? 'border-primary bg-primary text-primary-foreground' : 
                        'border-muted-foreground/30 bg-background text-muted-foreground'}
                    `}>
                    {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                    {step.title}
                    </span>
                </div>
                );
            })}
            {/* Progress Bar Background */}
            <div className="absolute top-[38px] left-0 w-full px-12 z-0">
                <div className="h-[2px] w-full bg-slate-100" />
            </div>
            </div>

            {renderStepContent()}
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <Button 
            variant="outline" 
            onClick={handleBack} 
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          <Button onClick={handleNext}>
            {currentStep === STEPS.length - 1 ? (
                <>Complete Onboarding <Check className="ml-2 h-4 w-4" /></>
            ) : (
                <>Next Step <ArrowRight className="ml-2 h-4 w-4" /></>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
