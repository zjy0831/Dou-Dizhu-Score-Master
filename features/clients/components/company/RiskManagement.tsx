import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FileCheck } from 'lucide-react';

export const RiskManagement = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="h-5 w-5 text-primary-500" /> Legal & Compliance
        </CardTitle>
        <CardDescription>
          Manage Master Service Agreement (MSA) and compliance documents.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>MSA Effective Date</Label>
            <Input type="date" value="2023-01-01" readOnly className="bg-slate-50" />
          </div>
          <div className="space-y-2">
            <Label>MSA Expiry Date</Label>
            <Input type="date" value="2025-12-31" readOnly className="bg-slate-50" />
          </div>
        </div>
        <div className="space-y-2">
           <Label>Compliance Status</Label>
           <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                Valid
              </span>
           </div>
        </div>
        <Button variant="outline" className="w-full">Upload New Documents</Button>
      </CardContent>
    </Card>
  );
};
