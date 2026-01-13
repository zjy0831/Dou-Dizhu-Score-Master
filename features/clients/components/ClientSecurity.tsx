import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ClientRiskConfig } from '../types';
import { Lock } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';

interface ClientSecurityProps {
  config: ClientRiskConfig;
  onUpdate: (newConfig: ClientRiskConfig) => void;
}

export const ClientSecurity: React.FC<ClientSecurityProps> = ({ config, onUpdate }) => {
  const { canManageRisk } = useRole();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" /> Security Configuration
          </CardTitle>
          <CardDescription>
            Manage Single Sign-On (SSO) and Two-Factor Authentication (2FA) settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* SSO Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <Label className="text-base">Single Sign-On (SSO)</Label>
                <div className="text-sm text-muted-foreground">Enable users to log in via their identity provider.</div>
              </div>
              <Switch 
                checked={config.ssoEnabled} 
                onCheckedChange={(c) => onUpdate({...config, ssoEnabled: c})} 
                disabled={!canManageRisk}
              />
            </div>

            {config.ssoEnabled && (
               <div className="grid grid-cols-2 gap-4 border-t pt-4">
                  <div className="space-y-2">
                    <Label>SSO Platform</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50"
                      value={config.ssoPlatform || ''}
                      onChange={(e) => onUpdate({...config, ssoPlatform: e.target.value as any})}
                      disabled={!canManageRisk}
                    >
                      <option value="">Select Platform</option>
                      <option value="AAD">Microsoft Entra ID (AAD)</option>
                      <option value="Okta">Okta</option>
                      <option value="Google">Google Workspace</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>SSO Protocol</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50"
                      value={config.ssoProtocol || ''}
                      onChange={(e) => onUpdate({...config, ssoProtocol: e.target.value as any})}
                      disabled={!canManageRisk}
                    >
                      <option value="">Select Protocol</option>
                      <option value="OIDC">OIDC</option>
                      <option value="SAML">SAML</option>
                    </select>
                  </div>
               </div>
            )}
          </div>

          {/* 2FA Section */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between space-x-2">
              <div className="space-y-0.5">
                <Label className="text-base">Force 2FA</Label>
                <div className="text-sm text-muted-foreground">Require Two-Factor Authentication for all users.</div>
              </div>
              <Switch 
                checked={config.force2FA} 
                onCheckedChange={(c) => onUpdate({...config, force2FA: c})} 
                disabled={!canManageRisk}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
