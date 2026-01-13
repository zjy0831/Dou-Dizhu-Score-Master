import React, { useState, ChangeEvent } from 'react';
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
import { Plus, Trash2, Pencil, Building, Globe, X } from 'lucide-react';
import { Client, LegalEntity } from '../types';

interface ManageEntitiesDialogProps {
  client: Client;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedClient: Client) => void;
  initialEditEntityId?: string | null;
}

// Mock available entities for linking
const availableEntities = [
  { id: 'e1', name: 'Butter SG Pte. Ltd.', entityCode: 'BUTTER-SG', country: 'Singapore', address: '123 Raffles Place' },
  { id: 'e2', name: 'Butter US Inc.', entityCode: 'BUTTER-US', country: 'United States', address: '456 Market St, SF' },
  { id: 'e3', name: 'Butter UK Ltd.', entityCode: 'BUTTER-UK', country: 'United Kingdom', address: '789 Oxford St, London' },
  { id: 'e4', name: 'Butter AU Pty Ltd', entityCode: 'BUTTER-AU', country: 'Australia', address: '321 George St, Sydney' },
];

export const ManageEntitiesDialog: React.FC<ManageEntitiesDialogProps> = ({ 
  client, 
  open, 
  onOpenChange, 
  onSave,
  initialEditEntityId
}) => {
  const [entities, setEntities] = useState<LegalEntity[]>(client.legalEntities);
  const [isEntityCreateDialogOpen, setIsEntityCreateDialogOpen] = useState(false);
  const [isEntityLinkDialogOpen, setIsEntityLinkDialogOpen] = useState(false);
  const [editingEntityIndex, setEditingEntityIndex] = useState<number | null>(null);
  const [newEntity, setNewEntity] = useState({ name: '', entityCode: '', country: '', address: '' });
  const [selectedEntityIds, setSelectedEntityIds] = useState<string[]>([]);

  // Reset state when dialog opens
  React.useEffect(() => {
    if (open) {
      setEntities(client.legalEntities);
      
      // If an initial entity ID is provided, open the edit dialog for it
      if (initialEditEntityId) {
        const index = client.legalEntities.findIndex(e => e.id === initialEditEntityId);
        if (index !== -1) {
          const entity = client.legalEntities[index];
          setNewEntity({
            name: entity.name,
            entityCode: entity.entityCode,
            country: entity.country,
            address: entity.address
          });
          setEditingEntityIndex(index);
          setIsEntityCreateDialogOpen(true);
        }
      }
    }
  }, [open, client.legalEntities, initialEditEntityId]);

  const handleSaveEntity = () => {
    const entityData = {
      id: editingEntityIndex !== null ? entities[editingEntityIndex].id : `new-${Date.now()}`,
      ...newEntity
    };

    let updatedEntities;
    if (editingEntityIndex !== null) {
      const updated = [...entities];
      updated[editingEntityIndex] = entityData;
      updatedEntities = updated;
      setEntities(updated);
    } else {
      updatedEntities = [...entities, entityData];
      setEntities(updatedEntities);
    }

    // If in direct edit mode (triggered by table edit button), save and close immediately
    if (initialEditEntityId && entityData.id === initialEditEntityId) {
      onSave({
        ...client,
        legalEntities: updatedEntities
      });
      onOpenChange(false);
      setIsEntityCreateDialogOpen(false);
      return;
    }
    
    setIsEntityCreateDialogOpen(false);
    setNewEntity({ name: '', entityCode: '', country: '', address: '' });
    setEditingEntityIndex(null);
  };

  const handleEditEntity = (index: number) => {
    const entity = entities[index];
    setNewEntity({
      name: entity.name,
      entityCode: entity.entityCode,
      country: entity.country,
      address: entity.address
    });
    setEditingEntityIndex(index);
    setIsEntityCreateDialogOpen(true);
  };

  const removeEntity = (index: number) => {
    setEntities(entities.filter((_, i) => i !== index));
  };

  const toggleEntitySelection = (id: string) => {
    if (selectedEntityIds.includes(id)) {
      setSelectedEntityIds(selectedEntityIds.filter(eid => eid !== id));
    } else {
      setSelectedEntityIds([...selectedEntityIds, id]);
    }
  };

  const handleLinkEntities = () => {
    const selectedEntities = availableEntities.filter(e => selectedEntityIds.includes(e.id));
    // Filter out duplicates that are already in the list
    const newEntities = selectedEntities.filter(
      se => !entities.some(e => e.id === se.id)
    );
    
    setEntities([...entities, ...newEntities]);
    setIsEntityLinkDialogOpen(false);
    setSelectedEntityIds([]);
  };

  const handleSave = () => {
    onSave({
      ...client,
      legalEntities: entities
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Manage Legal Entities</DialogTitle>
          <DialogDescription>
            Add, edit, or remove legal entities for this client.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => setIsEntityCreateDialogOpen(true)} className="h-16 flex flex-col gap-1">
              <Plus className="h-5 w-5" />
              Create New Entity
            </Button>
            <Button variant="outline" onClick={() => setIsEntityLinkDialogOpen(true)} className="h-16 flex flex-col gap-1">
              <Globe className="h-5 w-5" />
              Link Existing Entity
            </Button>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            <Label>Registered Entities ({entities.length})</Label>
            {entities.length === 0 ? (
              <div className="text-sm text-muted-foreground text-center py-8 border border-dashed rounded-lg">
                No entities added yet.
              </div>
            ) : (
              entities.map((entity, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                  <div>
                    <div className="font-medium text-sm">{entity.name}</div>
                    <div className="text-xs text-muted-foreground">{entity.entityCode} • {entity.country}</div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => handleEditEntity(idx)}>
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => removeEntity(idx)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>

        {/* Create/Edit Entity Dialog */}
        <Dialog open={isEntityCreateDialogOpen} onOpenChange={(open) => {
          setIsEntityCreateDialogOpen(open);
          if (!open) {
            setNewEntity({ name: '', entityCode: '', country: '', address: '' });
            setEditingEntityIndex(null);
          }
        }}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingEntityIndex !== null ? 'Edit Entity' : 'Create New Entity'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label><span className="text-red-500 mr-1">*</span>Entity Name</Label>
                  <Input 
                    placeholder="e.g. Acme SG Pte. Ltd." 
                    value={newEntity.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label><span className="text-red-500 mr-1">*</span>Entity Code</Label>
                  <Input 
                    placeholder="e.g. ACME-SG" 
                    value={newEntity.entityCode}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, entityCode: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label><span className="text-red-500 mr-1">*</span>Country</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={newEntity.country}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => setNewEntity({...newEntity, country: e.target.value})}
                >
                  <option value="">Select Country</option>
                  <option value="Singapore">Singapore</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="China">China</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input 
                  placeholder="Registered Address" 
                  value={newEntity.address}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setNewEntity({...newEntity, address: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEntityCreateDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveEntity} disabled={!newEntity.name || !newEntity.country || !newEntity.entityCode}>
                {editingEntityIndex !== null ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Link Entity Dialog */}
        <Dialog open={isEntityLinkDialogOpen} onOpenChange={setIsEntityLinkDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Link Existing Entity</DialogTitle>
              <DialogDescription>
                Select entities to link to this client.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[300px] overflow-y-auto border rounded-md p-2 space-y-2">
              {availableEntities.length === 0 ? (
                <div className="text-center text-sm text-muted-foreground py-4">No available entities to link.</div>
              ) : (
                availableEntities.map(entity => (
                  <div key={entity.id} className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded cursor-pointer" onClick={() => toggleEntitySelection(entity.id)}>
                    <input 
                      type="checkbox" 
                      className="h-4 w-4 rounded border-gray-300"
                      checked={selectedEntityIds.includes(entity.id)}
                      onChange={() => toggleEntitySelection(entity.id)}
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{entity.name}</div>
                      <div className="text-xs text-muted-foreground">{entity.entityCode} • {entity.country}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEntityLinkDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleLinkEntities} disabled={selectedEntityIds.length === 0}>
                Link Selected ({selectedEntityIds.length})
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </DialogContent>
    </Dialog>
  );
};
