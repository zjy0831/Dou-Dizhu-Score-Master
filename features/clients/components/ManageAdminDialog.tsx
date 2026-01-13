import React, { useState, ChangeEvent, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RefreshCw } from 'lucide-react';
import { Client } from '../types';

interface ManageAdminDialogProps {
  client: Client;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedClient: Client) => void;
}

const availableUsers = [
  { id: 'u1', name: 'Alice Smith', email: 'alice@example.com', phone: '555-0100', prefix: '+1' },
  { id: 'u2', name: 'Bob Jones', email: 'bob@example.com', phone: '7700 900000', prefix: '+44' },
  { id: 'u3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '9123 4567', prefix: '+65' },
];

export const ManageAdminDialog: React.FC<ManageAdminDialogProps> = ({ 
  client, 
  open, 
  onOpenChange, 
  onSave 
}) => {
  const [adminData, setAdminData] = useState(client.contactPerson);
  const [isAdminLinkDialogOpen, setIsAdminLinkDialogOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setAdminData(client.contactPerson);
    }
  }, [open, client.contactPerson]);

  const handleChange = (field: string, value: string) => {
    setAdminData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLinkAdmin = () => {
    const user = availableUsers.find(u => u.id === selectedUserId);
    if (user) {
      setAdminData(prev => ({
        ...prev,
        name: user.name,
        email: user.email,
        phone: user.phone,
        phonePrefix: user.prefix,
        // Reset other fields or keep defaults? Keeping existing for now or resetting could be valid.
        // Let's keep existing optional fields to minimize data loss unless explicitly changed.
      }));
    }
    setIsAdminLinkDialogOpen(false);
    setSelectedUserId(null);
  };

  const handleSave = () => {
    onSave({
      ...client,
      contactPerson: adminData
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Manage Client Admin</DialogTitle>
          <DialogDescription>
            Update client admin details or link a different user.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsAdminLinkDialogOpen(true)}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Link Existing User
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label><span className="text-red-500 mr-1">*</span>Name</Label>
              <Input 
                value={adminData.name} 
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label><span className="text-red-500 mr-1">*</span>Email</Label>
              <Input 
                value={adminData.email} 
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Phone Prefix</Label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={adminData.phonePrefix || ''}
                onChange={(e) => handleChange('phonePrefix', e.target.value)}
              >
                <option value="">Select Prefix</option>
                <option value="+1">+1 (US)</option>
                <option value="+44">+44 (UK)</option>
                <option value="+65">+65 (SG)</option>
                <option value="+86">+86 (CN)</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label><span className="text-red-500 mr-1">*</span>Phone Number</Label>
              <Input 
                value={adminData.phone} 
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Effective Start Date</Label>
              <Input 
                type="date"
                value={adminData.effectiveStartDate || ''} 
                onChange={(e) => handleChange('effectiveStartDate', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Effective End Date</Label>
              <Input 
                type="date"
                value={adminData.effectiveEndDate || ''} 
                onChange={(e) => handleChange('effectiveEndDate', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
              <Label>Login By</Label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={adminData.loginBy || ''}
                onChange={(e) => handleChange('loginBy', e.target.value)}
              >
                <option value="">Select Login Type</option>
                <option value="SSO">SSO</option>
                <option value="Butter Account">Butter Account</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Allowed Switch System</Label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={adminData.allowedSwitchSystem || ''}
                onChange={(e) => handleChange('allowedSwitchSystem', e.target.value)}
              >
                <option value="">Select System</option>
                <option value="All">All</option>
                <option value="HRMS">HRMS</option>
                <option value="Athena">Athena</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Location</Label>
              <Input 
                value={adminData.location || ''} 
                onChange={(e) => handleChange('location', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Time Zone</Label>
              <Input 
                value={adminData.timeZone || ''} 
                onChange={(e) => handleChange('timeZone', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Language</Label>
              <Input 
                value={adminData.language || ''} 
                onChange={(e) => handleChange('language', e.target.value)}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>

        {/* Link Admin Dialog */}
        <Dialog open={isAdminLinkDialogOpen} onOpenChange={setIsAdminLinkDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Link Existing User</DialogTitle>
              <DialogDescription>
                Select a user to set as the Client Admin.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[300px] overflow-y-auto border rounded-md p-2 space-y-2">
              {availableUsers.map(user => (
                <div 
                  key={user.id} 
                  className={`flex items-center space-x-2 p-2 rounded cursor-pointer ${selectedUserId === user.id ? 'bg-slate-100 border-primary' : 'hover:bg-slate-50'}`}
                  onClick={() => setSelectedUserId(user.id)}
                >
                  <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${selectedUserId === user.id ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                    {selectedUserId === user.id && <div className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAdminLinkDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleLinkAdmin} disabled={!selectedUserId}>
                Link User
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
};
