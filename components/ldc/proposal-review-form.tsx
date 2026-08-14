'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

// TODO: Replace with FastAPI endpoint calls
// Example: PATCH /api/projects/{id} { status, review_notes }

interface ProposalReviewFormProps {
  project: any;
  userId: string;
}

export function ProposalReviewForm({ project, userId }: ProposalReviewFormProps) {
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleReview(newStatus: string) {
    setError(null);
    setLoading(true);
    // TODO: Replace with FastAPI endpoint
    // Example: PATCH /api/projects/{project.id} { status: newStatus, review_notes: notes }
    try {
      setError('Review submission via FastAPI not yet configured.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Project Details */}
      <div className="nz-card p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">{project?.title}</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-muted-foreground">Barangay:</span> <span className="font-medium">{project?.barangay}</span></div>
          <div><span className="text-muted-foreground">Category:</span> <span className="font-medium">{project?.project_category?.replace(/_/g, ' ')}</span></div>
          <div><span className="text-muted-foreground">Estimated Cost:</span> <span className="font-medium">₱{((project?.estimated_cost || 0) / 1000000).toFixed(2)}M</span></div>
          <div><span className="text-muted-foreground">Status:</span> <span className="font-medium">{project?.status?.replace(/_/g, ' ')}</span></div>
        </div>
        {project?.description && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">Description</p>
            <p className="text-sm">{project.description}</p>
          </div>
        )}
      </div>

      {/* Review Notes */}
      <div className="nz-card p-6 space-y-4">
        <h4 className="font-semibold">Review Notes</h4>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Textarea
          placeholder="Enter your review notes..."
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={4}
        />
        <div className="flex gap-3">
          <Button
            onClick={() => handleReview('Prioritized')}
            disabled={loading}
            style={{ backgroundColor: '#1cbb8c', color: '#fff', border: 'none' }}
          >
            Prioritize
          </Button>
          <Button
            onClick={() => handleReview('Rejected')}
            disabled={loading}
            variant="destructive"
          >
            Reject
          </Button>
        </div>
      </div>
    </div>
  );
}
