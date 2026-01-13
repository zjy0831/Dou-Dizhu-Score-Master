import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ClientRiskConfig } from '../types';
import { FileCheck, AlertOctagon } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';

interface RiskConfigProps {
  config: ClientRiskConfig;
  onUpdate: (newConfig: ClientRiskConfig) => void;
  onSuspend: () => void;
  onTerminate: () => void;
}

export const RiskConfig: React.FC<RiskConfigProps> = ({ config, onUpdate, onSuspend, onTerminate }) => {
  const { canManageRisk } = useRole();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-5 w-5" /> Legal & Compliance
          </CardTitle>
          <CardDescription>
            Manage Master Service Agreement (MSA) and compliance documents.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>MSA Effective Date</Label>
              <Input type="date" value={config.msaEffectiveDate} readOnly />
            </div>
            <div className="space-y-2">
              <Label>MSA Expiry Date</Label>
              <Input type="date" value={config.msaExpiryDate} readOnly />
            </div>
          </div>
          <div className="space-y-2">
             <Label>Compliance Status</Label>
             <div className="flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  config.msaStatus === 'Valid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {config.msaStatus}
                </span>
             </div>
          </div>
          {canManageRisk && <Button variant="outline" className="w-full">Upload New Documents</Button>}
        </CardContent>
      </Card>

      {canManageRisk && (
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertOctagon className="h-5 w-5" /> Danger Zone
            </CardTitle>
            <CardDescription>
              Actions that affect the client's service availability.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-sm font-medium">Suspend Service</h4>
                <p className="text-sm text-muted-foreground">
                  Temporarily disable access for all users. Data is preserved.
                </p>
              </div>
              <Button variant="destructive" onClick={onSuspend}>Suspend</Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-sm font-medium">Terminate Service</h4>
                <p className="text-sm text-muted-foreground">
                  Permanently end the relationship. Starts offboarding process.
                </p>
              </div>
              <Button variant="destructive" onClick={onTerminate}>Terminate</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
