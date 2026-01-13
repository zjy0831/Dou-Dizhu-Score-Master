import React, { useState, ChangeEvent, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Client, ServiceType } from '../types';

interface EditClientDialogProps {
  client: Client;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedClient: Client) => void;
}

export const EditClientDialog: React.FC<EditClientDialogProps> = ({ client, open, onOpenChange, onSave }) => {
  const [formData, setFormData] = useState({
    name: client.name,
    fullName: client.fullName,
    clientCode: client.clientCode,
    logoUrl: client.logoUrl || '',
    serviceTypes: client.serviceType,
    companyLocation: client.companyLocation,
  });

  const [locationState, setLocationState] = useState({
    region: '',
    country: ''
  });

  // Initialize location state from client.companyLocation
  useEffect(() => {
    if (client.companyLocation) {
      const parts = client.companyLocation.split(' / ');
      if (parts.length === 2) {
        setLocationState({
          region: parts[0],
          country: parts[1]
        });
      }
    }
    setFormData({
        name: client.name,
        fullName: client.fullName,
        clientCode: client.clientCode,
        logoUrl: client.logoUrl || '',
        serviceTypes: client.serviceType,
        companyLocation: client.companyLocation,
    })
  }, [client]);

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

  const toggleServiceType = (type: ServiceType) => {
    setFormData(prev => ({
      ...prev,
      serviceTypes: prev.serviceTypes.includes(type)
        ? prev.serviceTypes.filter(t => t !== type)
        : [...prev.serviceTypes, type]
    }));
  };

  const handleSave = () => {
    onSave({
      ...client,
      ...formData,
      serviceType: formData.serviceTypes
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Basic Profile</DialogTitle>
          <DialogDescription>
            Update the client's core identity information.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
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
                  {formData.logoUrl && !formData.logoUrl.includes('butterglobe.com') && (
                    <img src={formData.logoUrl} alt="Logo Preview" className="h-12 w-12 rounded-full border object-cover" />
                  )}
                  <div className="relative">
                    <Button variant="outline" type="button" onClick={() => document.getElementById('edit-logo-upload')?.click()}>
                      Upload Logo
                    </Button>
                    <Input 
                      id="edit-logo-upload" 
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

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={!formData.name || !formData.fullName || !formData.clientCode || !formData.companyLocation}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
