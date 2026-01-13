import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

interface OffboardingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  clientName: string;
}

export const OffboardingDialog: React.FC<OffboardingDialogProps> = ({ 
  open, 
  onOpenChange, 
  onConfirm,
  clientName
}) => {
  const [checking, setChecking] = useState(false);
  const [checks, setChecks] = useState<{
    bills: boolean;
    employees: boolean;
    tasks: boolean;
  } | null>(null);

  const startCheck = () => {
    setChecking(true);
    // Simulate API call
    setTimeout(() => {
      setChecks({
        bills: true, // Pass
        employees: false, // Fail (has active employees)
        tasks: true // Pass
      });
      setChecking(false);
    }, 1500);
  };

  const allPassed = checks && checks.bills && checks.employees && checks.tasks;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terminate Service: {clientName}</DialogTitle>
          <DialogDescription>
            This will start the offboarding process. We need to perform a risk pre-check first.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {!checks && !checking && (
            <div className="text-center py-4">
              <Button onClick={startCheck}>Start Risk Pre-check</Button>
            </div>
          )}

          {checking && (
            <div className="flex flex-col items-center justify-center py-4 space-y-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Scanning for risks...</span>
            </div>
          )}

          {checks && (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-md">
                <span className="text-sm font-medium">Unpaid Bills</span>
                {checks.bills ? <CheckCircle2 className="text-green-500 h-5 w-5" /> : <XCircle className="text-red-500 h-5 w-5" />}
              </div>
              <div className="flex items-center justify-between p-3 border rounded-md">
                <span className="text-sm font-medium">Active Employees</span>
                {checks.employees ? <CheckCircle2 className="text-green-500 h-5 w-5" /> : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-red-500">Must offboard first</span>
                    <XCircle className="text-red-500 h-5 w-5" />
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between p-3 border rounded-md">
                <span className="text-sm font-medium">Pending Tasks</span>
                {checks.tasks ? <CheckCircle2 className="text-green-500 h-5 w-5" /> : <XCircle className="text-red-500 h-5 w-5" />}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button 
            variant="destructive" 
            disabled={!allPassed} 
            onClick={onConfirm}
          >
            Confirm Termination
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
