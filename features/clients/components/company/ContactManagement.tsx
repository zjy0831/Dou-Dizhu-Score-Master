import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit2, Trash2, Mail, Phone, Star } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface Contact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  type: string;
  isPrimary: boolean;
}

const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    role: 'HR Director',
    email: 'sarah.connor@acme.com',
    phone: '+1 555-0123',
    type: 'HR Contact',
    isPrimary: true,
  },
  {
    id: '2',
    name: 'Kyle Reese',
    role: 'Finance Manager',
    email: 'kyle.reese@acme.com',
    phone: '+1 555-0124',
    type: 'Billing Contact',
    isPrimary: false,
  },
];

export const ContactManagement = () => {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Contact>>({});

  const handleOpenDialog = (contact?: Contact) => {
    if (contact) {
      setEditingContact(contact);
      setFormData(contact);
    } else {
      setEditingContact(null);
      setFormData({
        name: '',
        role: '',
        email: '',
        phone: '',
        type: 'General',
        isPrimary: false
      });
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingContact) {
      setContacts(contacts.map(c => c.id === editingContact.id ? { ...c, ...formData } as Contact : c));
    } else {
      const newContact = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      } as Contact;
      setContacts([...contacts, newContact]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleSetPrimary = (id: string) => {
    setContacts(contacts.map(c => ({
      ...c,
      isPrimary: c.id === id
    })));
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Contact Management</CardTitle>
        <Button onClick={() => handleOpenDialog()} className="flex items-center gap-2">
          <Plus size={16} /> Add Contact
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role / Title</TableHead>
              <TableHead>Contact Info</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((contact) => (
              <TableRow key={contact.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-900">{contact.name}</span>
                    {contact.isPrimary && (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200 gap-1">
                        <Star size={10} fill="currentColor" /> Primary
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>{contact.role}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Mail size={12} /> {contact.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={12} /> {contact.phone}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{contact.type}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {!contact.isPrimary && (
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-slate-400 hover:text-yellow-600"
                            title="Set as Primary"
                            onClick={() => handleSetPrimary(contact.id)}
                        >
                            <Star size={16} />
                        </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => handleOpenDialog(contact)}>
                      <Edit2 size={16} className="text-slate-400" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(contact.id)}>
                      <Trash2 size={16} className="text-red-400" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingContact ? 'Edit Contact' : 'Add New Contact'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input 
                    id="name" 
                    value={formData.name || ''} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">Role</Label>
                <Input 
                    id="role" 
                    value={formData.role || ''} 
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">Email</Label>
                <Input 
                    id="email" 
                    value={formData.email || ''} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">Phone</Label>
                <Input 
                    id="phone" 
                    value={formData.phone || ''} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="col-span-3" 
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">Type</Label>
                <select 
                    id="type"
                    className="col-span-3 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                    <option value="General">General</option>
                    <option value="HR Contact">HR Contact</option>
                    <option value="Billing Contact">Billing Contact</option>
                    <option value="Technical Contact">Technical Contact</option>
                </select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave}>Save Contact</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};
