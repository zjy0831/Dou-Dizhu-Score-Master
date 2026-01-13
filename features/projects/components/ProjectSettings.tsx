import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Project } from '../types';

const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
    {children}
  </div>
);

const Header = ({ title, onEdit, isEditing, canEdit }: { title: string, onEdit?: () => void, isEditing?: boolean, canEdit: boolean }) => (
  <div className="flex flex-row items-center justify-between space-y-0 pb-3 mb-6 border-b border-gray-100">
    <h3 className="font-bold text-slate-800">{title}</h3>
    {canEdit && !isEditing && onEdit && (
        <Button variant="ghost" size="icon" onClick={onEdit}>
            <Pencil className="h-4 w-4" />
        </Button>
    )}
  </div>
);

interface ProjectSettingsProps {
  project: Project;
  setProject: (project: Project) => void;
  canEdit: boolean;
}

export const ProjectSettings: React.FC<ProjectSettingsProps> = ({ project, setProject, canEdit }) => {
  const [activeSubTab, setActiveSubTab] = useState('Basic Information');

  // Edit states
  const [isEditingBasic, setIsEditingBasic] = useState(false);
  const [isEditingBusiness, setIsEditingBusiness] = useState(false);
  const [isEditingHRMS, setIsEditingHRMS] = useState(false);

  // Handlers
  const handleSaveBasicInfo = () => setIsEditingBasic(false);
  const handleSaveBusiness = () => setIsEditingBusiness(false);
  const handleSaveHRMS = () => setIsEditingHRMS(false);

  // Define available tabs based on project type
  const subTabs = [
    'Basic Information',
    'Business Configuration',
    (project.serviceType === 'EOR' || project.serviceType === 'GPO') ? 'HRMS Integration' : null,
  ].filter(Boolean) as string[];

  const renderContent = () => {
    switch (activeSubTab) {
      case 'Basic Information':
        return (
            <Container>
                <Header title="Basic Information" onEdit={() => setIsEditingBasic(true)} isEditing={isEditingBasic} canEdit={canEdit} />
                <div className="space-y-4">
                    {isEditingBasic ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label>Client Name</Label>
                                <Input 
                                    value={project.clientName} 
                                    onChange={e => setProject({...project, clientName: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Service Type</Label>
                                <select 
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={project.serviceType}
                                    onChange={(e) => setProject({...project, serviceType: e.target.value as any})}
                                >
                                    <option value="EOR">EOR</option>
                                    <option value="GPO">GPO</option>
                                    <option value="Contractor Service">Contractor Service</option>
                                    <option value="Global Visa">Global Visa</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label>Country</Label>
                                <Input 
                                    value={project.location.country} 
                                    onChange={e => setProject({
                                        ...project, 
                                        location: { ...project.location, country: e.target.value }
                                    })} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Region</Label>
                                <Input 
                                    value={project.location.region} 
                                    onChange={e => setProject({
                                        ...project, 
                                        location: { ...project.location, region: e.target.value }
                                    })} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Project Name</Label>
                                <Input 
                                    value={project.name} 
                                    onChange={e => setProject({...project, name: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Project Code</Label>
                                <Input 
                                    value={project.code} 
                                    onChange={e => setProject({...project, code: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Local Service</Label>
                                <Input 
                                    value={project.localService || ''} 
                                    onChange={e => setProject({...project, localService: e.target.value})} 
                                />
                            </div>
                            
                            {(project.serviceType !== 'Global Visa' && project.serviceType !== 'Contractor Service') && (
                                <div className="space-y-2">
                                    <Label>Entity</Label>
                                    <Input 
                                        value={project.providerEntity || ''} 
                                        onChange={e => setProject({...project, providerEntity: e.target.value})} 
                                    />
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label>Signing Party</Label>
                                <Input 
                                    value={project.contractSigningParty || ''} 
                                    onChange={e => setProject({...project, contractSigningParty: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>BIPO PM</Label>
                                <Input 
                                    value={project.projectManager || ''} 
                                    onChange={e => setProject({...project, projectManager: e.target.value})} 
                                />
                            </div>
                            <div className="col-span-full flex justify-end gap-2 mt-4">
                                <Button variant="outline" size="sm" onClick={() => setIsEditingBasic(false)}>Cancel</Button>
                                <Button size="sm" onClick={handleSaveBasicInfo}>Save Changes</Button>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                             <div>
                                <Label className="text-muted-foreground">Client Name</Label>
                                <div className="font-medium">{project.clientName}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Project Name</Label>
                                <div className="font-medium">{project.name}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Project Code</Label>
                                <div className="font-medium">{project.code}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Service Type</Label>
                                <div className="font-medium">{project.serviceType}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Location</Label>
                                <div className="font-medium">{project.location.country}, {project.location.region}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Local Service</Label>
                                <div className="font-medium">{project.localService || '-'}</div>
                            </div>
                            {(project.serviceType !== 'Global Visa' && project.serviceType !== 'Contractor Service') && (
                                <div>
                                    <Label className="text-muted-foreground">Entity</Label>
                                    <div className="font-medium">{project.providerEntity || '-'}</div>
                                </div>
                            )}
                             {(project.serviceType !== 'Global Visa' && project.serviceType !== 'Contractor Service') && (
                                <div>
                                    <Label className="text-muted-foreground">Legal Entity</Label>
                                    <div className="font-medium">{project.legalEntityName || '-'}</div>
                                </div>
                            )}
                            <div>
                                <Label className="text-muted-foreground">Signing Party</Label>
                                <div className="font-medium">{project.contractSigningParty || '-'}</div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">BIPO PM</Label>
                                <div className="font-medium">{project.projectManager || '-'}</div>
                            </div>
                        </div>
                    )}
                </div>
            </Container>
        );

      case 'Business Configuration':
        return (
            <Container>
                <Header title="Business Configuration" onEdit={() => setIsEditingBusiness(true)} isEditing={isEditingBusiness} canEdit={canEdit} />
                <div className="space-y-4">
                    {isEditingBusiness ? (
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <Label>Currencies</Label>
                                <div className="flex flex-wrap gap-2">
                                    {project.config.currency.map(c => (
                                        <Badge key={c} variant="secondary" className="flex items-center gap-1">
                                            {c}
                                            <XIcon 
                                                className="h-3 w-3 cursor-pointer" 
                                                onClick={() => setProject({
                                                    ...project,
                                                    config: {
                                                        ...project.config,
                                                        currency: project.config.currency.filter(curr => curr !== c)
                                                    }
                                                })}
                                            />
                                        </Badge>
                                    ))}
                                    <Button variant="outline" size="sm" className="h-6" onClick={() => {
                                        const newCurr = prompt("Enter currency code (e.g. USD)");
                                        if (newCurr) {
                                            setProject({
                                                ...project,
                                                config: {
                                                    ...project.config,
                                                    currency: [...project.config.currency, newCurr]
                                                }
                                            });
                                        }
                                    }}>
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Alert Settings (Days)</Label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-xs">Visa Expiry</Label>
                                        <Input 
                                            type="number"
                                            value={project.config.alerts?.visaExpiryDays}
                                            onChange={(e) => setProject({
                                                ...project,
                                                config: {
                                                    ...project.config,
                                                    alerts: {
                                                        ...project.config.alerts!,
                                                        visaExpiryDays: parseInt(e.target.value)
                                                    }
                                                }
                                            })}
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs">Contract Renewal</Label>
                                        <Input 
                                            type="number"
                                            value={project.config.alerts?.contractRenewDays}
                                            onChange={(e) => setProject({
                                                ...project,
                                                config: {
                                                    ...project.config,
                                                    alerts: {
                                                        ...project.config.alerts!,
                                                        contractRenewDays: parseInt(e.target.value)
                                                    }
                                                }
                                            })}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm" onClick={() => setIsEditingBusiness(false)}>Cancel</Button>
                                <Button size="sm" onClick={handleSaveBusiness}>Save Changes</Button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <Label className="text-muted-foreground">Supported Currencies</Label>
                                <div className="flex gap-2 mt-1">
                                    {project.config.currency.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                                </div>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Alert Thresholds</Label>
                                <div className="grid grid-cols-2 gap-4 mt-1 text-sm">
                                    <div>Visa Expiry: <span className="font-medium">{project.config.alerts?.visaExpiryDays} days</span></div>
                                    <div>Contract Renewal: <span className="font-medium">{project.config.alerts?.contractRenewDays} days</span></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </Container>
        );

      case 'HRMS Integration':
        return (project.serviceType === 'EOR' || project.serviceType === 'GPO') && (
            <Container>
                <Header title="HRMS Integration" onEdit={() => setIsEditingHRMS(true)} isEditing={isEditingHRMS} canEdit={canEdit} />
                <div className="space-y-4">
                    {isEditingHRMS ? (
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Switch 
                                    checked={project.config.hrmsSettings?.enabled}
                                    onCheckedChange={(checked) => setProject({
                                        ...project,
                                        config: {
                                            ...project.config,
                                            hrmsSettings: {
                                                ...project.config.hrmsSettings!,
                                                enabled: checked
                                            }
                                        }
                                    })}
                                />
                                <Label>Enable Integration</Label>
                            </div>
                            {project.config.hrmsSettings?.enabled && (
                                <div className="grid gap-4">
                                    <div className="space-y-2">
                                        <Label>Environment</Label>
                                        <select 
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={project.config.hrmsSettings.environment}
                                            onChange={(e) => setProject({
                                                ...project,
                                                config: {
                                                    ...project.config,
                                                    hrmsSettings: {
                                                        ...project.config.hrmsSettings!,
                                                        environment: e.target.value as any
                                                    }
                                                }
                                            })}
                                        >
                                            <option value="UAT">UAT</option>
                                            <option value="Production">Production</option>
                                        </select>
                                    </div>
                                </div>
                            )}
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm" onClick={() => setIsEditingHRMS(false)}>Cancel</Button>
                                <Button size="sm" onClick={handleSaveHRMS}>Save Changes</Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center gap-2">
                                <Badge variant={project.config.hrmsSettings?.enabled ? "default" : "secondary"}>
                                    {project.config.hrmsSettings?.enabled ? 'Connected' : 'Not Connected'}
                                </Badge>
                                {project.config.hrmsSettings?.enabled && (
                                    <span className="text-xs text-muted-foreground">({project.config.hrmsSettings.environment})</span>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </Container>
        );

      default:
        return null;
    }
  };

  const XIcon = ({ className, onClick }: { className?: string, onClick?: () => void }) => (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" height="24" viewBox="0 0 24 24" 
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
        className={className} onClick={onClick}
      >
        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
      </svg>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 flex-shrink-0">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden sticky top-6">
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wide">Configuration</h4>
          </div>
          <nav className="flex flex-col p-2">
            {subTabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`
                  text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors
                  ${activeSubTab === tab 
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
