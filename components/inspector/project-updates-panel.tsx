'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, CheckCircle } from 'lucide-react';

// TODO: Replace with FastAPI endpoint calls
// Example: PATCH /api/project-updates/{id} { is_pending_approval: false }

interface ProjectUpdate {
  id: string;
  description: string;
  submitted_at: string;
  is_pending_approval: boolean;
  users?: { first_name: string; last_name: string; email: string };
}

interface ProjectUpdatesPanelProps {
  updates: ProjectUpdate[];
  userId: string;
}

export function ProjectUpdatesPanel({ updates: initialUpdates, userId }: ProjectUpdatesPanelProps) {
  const [updates, setUpdates] = useState(initialUpdates);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleApproveUpdate(updateId: string) {
    setApprovingId(updateId);
    setError(null);
    // TODO: Replace with FastAPI endpoint
    // Example: PATCH /api/project-updates/{updateId} { is_pending_approval: false }
    try {
      setError('Update approval via FastAPI not yet configured.');
    } finally {
      setApprovingId(null);
    }
  }

  const pendingUpdates = updates.filter(u => u.is_pending_approval);
  const approvedUpdates = updates.filter(u => !u.is_pending_approval);

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {pendingUpdates.length > 0 && (
        <div>
          <h5 className="font-semibold text-sm mb-3">Pending Approval ({pendingUpdates.length})</h5>
          {pendingUpdates.map(update => (
            <Card key={update.id} className="mb-3 border-yellow-200">
              <CardContent className="pt-4">
                <p className="text-sm">{update.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-muted-foreground">
                    {update.users ? `${update.users.first_name} ${update.users.last_name}` : 'Unknown'}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => handleApproveUpdate(update.id)}
                    disabled={approvingId === update.id}
                    style={{ backgroundColor: '#1cbb8c', color: '#fff', border: 'none' }}
                  >
                    <CheckCircle size={14} style={{ marginRight: 4 }} />
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {approvedUpdates.length > 0 && (
        <div>
          <h5 className="font-semibold text-sm mb-3">Approved Updates</h5>
          {approvedUpdates.map(update => (
            <Card key={update.id} className="mb-3">
              <CardContent className="pt-4">
                <p className="text-sm">{update.description}</p>
                <span className="text-xs text-muted-foreground">
                  {update.users ? `${update.users.first_name} ${update.users.last_name}` : 'Unknown'}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {updates.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-8">No updates yet</p>
      )}
    </div>
  );
}
