import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ClientStatus } from '../types';

interface ClientStatusBadgeProps {
  status: ClientStatus;
}

const statusConfig: Record<ClientStatus, { variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"; label: string }> = {
  Draft: { variant: 'secondary', label: 'Draft' },
  Onboarding: { variant: 'warning', label: 'Onboarding' },
  Active: { variant: 'success', label: 'Active' },
  Suspended: { variant: 'destructive', label: 'Suspended' },
  Terminating: { variant: 'destructive', label: 'Terminating' },
  Terminated: { variant: 'outline', label: 'Terminated' },
};

export const ClientStatusBadge: React.FC<ClientStatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status] || { variant: 'default', label: status };
  
  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
};
