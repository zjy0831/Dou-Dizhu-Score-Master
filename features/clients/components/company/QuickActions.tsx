import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserPlus, FolderPlus, Headphones, Users, Shield, Building2, Pencil } from 'lucide-react';

interface QuickActionsProps {
  onViewSecurity?: () => void;
  onViewEntities?: () => void;
  onEditBasicInfo?: () => void;
}

export const QuickActions = ({ onViewSecurity, onViewEntities, onEditBasicInfo }: QuickActionsProps) => {
  const quickActions = [
    { 
      label: 'Invite Team Member', 
      icon: <Users className="h-4 w-4" />, 
      action: () => console.log('Invite Team Member') 
    },
    { 
      label: 'View Security Settings', 
      icon: <Shield className="h-4 w-4" />, 
      action: onViewSecurity 
    },
    { 
      label: 'View Entities', 
      icon: <Building2 className="h-4 w-4" />, 
      action: onViewEntities 
    },
    { 
      label: 'Edit Basic Info', 
      icon: <Pencil className="h-4 w-4" />, 
      action: onEditBasicInfo 
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <Button 
              key={index}
              variant="outline" 
              className="h-auto py-4 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all"
              onClick={action.action}
            >
              <div className="p-2 bg-slate-50 rounded-full group-hover:bg-primary/10">
                {action.icon}
              </div>
              <span className="text-xs font-medium text-center">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
