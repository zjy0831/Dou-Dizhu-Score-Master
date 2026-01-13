import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Download } from 'lucide-react';
import { Project } from '../types';
import { mockDocuments } from '../data';

interface ProjectDocumentsProps {
  project: Project;
}

export const ProjectDocuments: React.FC<ProjectDocumentsProps> = ({ project }) => {
  const documents = mockDocuments.filter(d => d.projectId === project.id);

  return (
    <Card>
        <CardHeader>
            <CardTitle>Documents</CardTitle>
            <CardDescription>Project level documents.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {documents.map(d => (
                        <TableRow key={d.id}>
                            <TableCell className="font-medium flex items-center gap-2">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                {d.name}
                            </TableCell>
                            <TableCell>{d.type}</TableCell>
                            <TableCell>{d.uploadDate}</TableCell>
                            <TableCell>{d.size}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="ghost"><Download className="h-4 w-4" /></Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {documents.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-8">No documents found.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
};
