import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Globe, FileText, MapPin, Shield, Lock, Pencil, Plus, LayoutDashboard, Users } from 'lucide-react';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { ContactManagement } from './ContactManagement';

interface CompanyProfileProps {
  children?: React.ReactNode;
  activeTab?: string;
  onTabChange?: (value: string) => void;
  isEditBasicInfoOpen?: boolean;
  setIsEditBasicInfoOpen?: (open: boolean) => void;
}

export const CompanyProfile = ({ 
  children, 
  activeTab = 'basic', 
  onTabChange, 
  isEditBasicInfoOpen, 
  setIsEditBasicInfoOpen 
}: CompanyProfileProps) => {
  // State for Basic Info
  const [companyData, setCompanyData] = useState({
    fullName: 'Acme Corporation Ltd.',
    name: 'Acme Corp',
    clientCode: 'C-001',
    location: 'United States',
    serviceType: ['EOR', 'Payroll'],
    signInCode: 'acme',
    logoUrl: 'https://ui-avatars.com/api/?name=Acme+Corp&background=random&size=200',
    status: 'Active',
    industry: 'Technology',
    taxId: 'US-123456789',
    address: '123 Tech Park, Silicon Valley, CA 94000'
  });

  // State for Entities
  const [entities, setEntities] = useState([
    { id: 1, name: 'Acme US Inc.', country: 'United States', regNo: 'US-123456789', incorpDate: '2020-01-15', status: 'Active' },
    { id: 2, name: 'Acme UK Ltd.', country: 'United Kingdom', regNo: 'UK-987654321', incorpDate: '2021-03-10', status: 'Active' }
  ]);
  const [isEntityDialogOpen, setIsEntityDialogOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState<any>(null);
  const [entityForm, setEntityForm] = useState({ name: '', country: '', regNo: '', incorpDate: '', status: 'Active' });

  // Handlers for Basic Info
  const handleSaveBasicInfo = () => {
    // In a real app, API call here
    setIsEditBasicInfoOpen?.(false);
  };

  // Handlers for Entities
  const handleAddEntity = () => {
    setEditingEntity(null);
    setEntityForm({ name: '', country: '', regNo: '', incorpDate: '', status: 'Active' });
    setIsEntityDialogOpen(true);
  };

  const handleEditEntity = (entity: any) => {
    setEditingEntity(entity);
    setEntityForm({ ...entity });
    setIsEntityDialogOpen(true);
  };

  const handleSaveEntity = () => {
    if (editingEntity) {
      setEntities(entities.map(e => e.id === editingEntity.id ? { ...entityForm, id: e.id } : e));
    } else {
      setEntities([...entities, { ...entityForm, id: Date.now() }]);
    }
    setIsEntityDialogOpen(false);
  };

  const tabs = [
    'basic',
    'entities',
    'security',
    'contacts'
  ];

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'basic': return <LayoutDashboard className="w-4 h-4 mr-2" />;
      case 'entities': return <Building2 className="w-4 h-4 mr-2" />;
      case 'security': return <Shield className="w-4 h-4 mr-2" />;
      case 'contacts': return <Users className="w-4 h-4 mr-2" />;
      default: return null;
    }
  };

  const getTabLabel = (tab: string) => {
    switch (tab) {
      case 'basic': return 'Basic Info';
      case 'entities': return 'Entities';
      case 'security': return 'Security Settings';
      case 'contacts': return 'Contact Management';
      default: return tab;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex items-start gap-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        {companyData.logoUrl ? (
          <img 
            src={companyData.logoUrl} 
            alt={companyData.name} 
            className="w-20 h-20 rounded-lg object-cover border border-gray-100" 
          />
        ) : (
          <div className="w-20 h-20 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 font-bold text-3xl">
            {companyData.name.substring(0, 2).toUpperCase()}
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-slate-900">{companyData.name}</h1>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-200">{companyData.status}</Badge>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-700">Client Code:</span> {companyData.clientCode}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-700">Industry:</span> {companyData.industry}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      {children}

      {/* Tabs Section */}
      <div className="w-full">
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange?.(tab)}
                className={`
                  flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'}
                `}
              >
                {getTabIcon(tab)}
                {getTabLabel(tab)}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'basic' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 size={20} className="text-primary-500" />
                Company Details
              </CardTitle>
              <Button variant="outline" size="icon" onClick={() => setIsEditBasicInfoOpen?.(true)}>
                <Pencil className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Full Name</div>
                  <div className="font-medium">{companyData.fullName}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Display Name</div>
                  <div className="font-medium">{companyData.name}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Client Code</div>
                  <div className="font-medium">{companyData.clientCode}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Location</div>
                  <div className="font-medium">{companyData.location}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Service Type</div>
                  <div className="font-medium">{companyData.serviceType.join(', ')}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Company Code (for Sign in)</div>
                  <div className="font-medium">{companyData.signInCode}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'entities' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Legal Entities</CardTitle>
              <Button size="sm" onClick={handleAddEntity}>
                <Plus className="h-4 w-4 mr-2" />
                Add Entity
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Entity Name</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Registration No.</TableHead>
                    <TableHead>Incorporation Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entities.map((entity) => (
                    <TableRow key={entity.id}>
                      <TableCell className="font-medium">{entity.name}</TableCell>
                      <TableCell>{entity.country}</TableCell>
                      <TableCell>{entity.regNo}</TableCell>
                      <TableCell>{entity.incorpDate}</TableCell>
                      <TableCell><Badge className="bg-green-100 text-green-700">{entity.status}</Badge></TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleEditEntity(entity)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock size={20} className="text-primary-500" />
                SSO Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-1">
                <label className="text-xs font-medium text-slate-500 uppercase">Status</label>
                <div><Badge className="bg-green-100 text-green-700">Active</Badge></div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-500 uppercase">Platform</label>
                <div className="text-slate-900 font-medium">Okta</div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-500 uppercase">Protocol</label>
                <div className="text-slate-900 font-medium">OIDC</div>
              </div>
            </CardContent>
          </Card>

          <Card>
             <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield size={20} className="text-primary-500" />
                2FA Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div>
                        <p className="font-medium text-slate-900">Enforce 2FA</p>
                        <p className="text-sm text-slate-500">Require all users to use Two-Factor Authentication</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700">Enabled</Badge>
                </div>
            </CardContent>
          </Card>
          </div>
        )}

        {activeTab === 'contacts' && (
          <ContactManagement />
        )}
      </div>

      {/* Edit Basic Info Dialog */}
      <Dialog open={isEditBasicInfoOpen} onOpenChange={setIsEditBasicInfoOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Basic Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={companyData.fullName} onChange={(e) => setCompanyData({...companyData, fullName: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Display Name</Label>
              <Input value={companyData.name} onChange={(e) => setCompanyData({...companyData, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input value={companyData.location} onChange={(e) => setCompanyData({...companyData, location: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Tax ID</Label>
              <Input value={companyData.taxId} onChange={(e) => setCompanyData({...companyData, taxId: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input value={companyData.address} onChange={(e) => setCompanyData({...companyData, address: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditBasicInfoOpen?.(false)}>Cancel</Button>
            <Button onClick={handleSaveBasicInfo}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Entity Dialog */}
      <Dialog open={isEntityDialogOpen} onOpenChange={setIsEntityDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingEntity ? 'Edit Entity' : 'Add Entity'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Entity Name</Label>
              <Input value={entityForm.name} onChange={(e) => setEntityForm({...entityForm, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Input value={entityForm.country} onChange={(e) => setEntityForm({...entityForm, country: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Registration No.</Label>
              <Input value={entityForm.regNo} onChange={(e) => setEntityForm({...entityForm, regNo: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Incorporation Date</Label>
              <Input type="date" value={entityForm.incorpDate} onChange={(e) => setEntityForm({...entityForm, incorpDate: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEntityDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveEntity}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
