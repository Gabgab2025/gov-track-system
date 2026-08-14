'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Plus } from 'lucide-react';

// TODO: Replace with FastAPI endpoint calls
// Example: POST /api/milestones, PATCH /api/milestones/{id}

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: string;
  order_sequence: number;
  project_id: string;
}

interface MilestoneManagerProps {
  milestones: Milestone[];
  projectId: string;
  userId: string;
}

const MILESTONE_STATUSES = ['Not_Started', 'In_Progress', 'Completed', 'Delayed'];

export function MilestoneManager({ milestones: initialMilestones, projectId, userId }: MilestoneManagerProps) {
  const [milestones, setMilestones] = useState(initialMilestones);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  async function handleAddMilestone(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    // TODO: Replace with FastAPI endpoint
    // Example: POST /api/milestones { project_id, title, description, order_sequence }
    try {
      setError('Milestone creation via FastAPI not yet configured.');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(milestoneId: string, newStatus: string) {
    setError(null);
    // TODO: Replace with FastAPI endpoint
    // Example: PATCH /api/milestones/{milestoneId} { status: newStatus }
    setError('Milestone update via FastAPI not yet configured.');
  }

  const inputStyle = {
    width: '100%', height: 36,
    border: '1px solid #e8ecf4', borderRadius: 4,
    padding: '0 12px', fontSize: 13, color: '#505d69',
    backgroundColor: '#fff', outline: 'none',
    boxSizing: 'border-box' as const,
  };

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex items-center justify-between">
        <h5 className="font-semibold">Milestones ({milestones.length})</h5>
        <Button size="sm" onClick={() => setShowAddForm(!showAddForm)} style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
          <Plus size={14} style={{ marginRight: 4 }} />
          Add Milestone
        </Button>
      </div>

      {showAddForm && (
        <Card>
          <CardContent className="pt-4">
            <form onSubmit={handleAddMilestone} className="space-y-3">
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 4 }}>Title</label>
                <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 4 }}>Description</label>
                <textarea value={newDescription} onChange={e => setNewDescription(e.target.value)} rows={2} style={{ ...inputStyle, height: 'auto', padding: '8px 12px' }} />
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm" disabled={loading} style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
                  {loading ? 'Adding...' : 'Add'}
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => setShowAddForm(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {milestones.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">No milestones yet</p>
      ) : (
        milestones.map(milestone => (
          <Card key={milestone.id}>
            <CardContent className="pt-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-sm">{milestone.title}</p>
                  {milestone.description && <p className="text-xs text-muted-foreground mt-1">{milestone.description}</p>}
                </div>
                <select
                  value={milestone.status}
                  onChange={e => handleStatusUpdate(milestone.id, e.target.value)}
                  style={{ height: 30, border: '1px solid #e8ecf4', borderRadius: 4, padding: '0 8px', fontSize: 12, color: '#505d69', cursor: 'pointer' }}
                >
                  {MILESTONE_STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
