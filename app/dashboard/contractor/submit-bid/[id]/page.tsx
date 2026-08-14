'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';

// TODO: Replace with FastAPI endpoint calls
// Example: GET /api/projects/{id}, POST /api/bids

export default function SubmitBidPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [bidAmount, setBidAmount] = useState('');
  const [proposedTimeline, setProposedTimeline] = useState('');
  const [technicalProposal, setTechnicalProposal] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    // TODO: Replace with FastAPI bid submission endpoint
    // Example: POST /api/bids { project_id, bid_amount, proposed_timeline, technical_proposal }
    try {
      setError('Bid submission via FastAPI not yet configured.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DashboardLayout userRole="Contractor">
      <div className="space-y-6 max-w-2xl">
        <Link href="/dashboard/contractor">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div>
          <h2 className="text-3xl font-bold">Submit Bid</h2>
          <p className="text-muted-foreground mt-2">Project ID: {projectId}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label>Bid Amount (₱)</Label>
            <Input
              type="number"
              placeholder="Enter bid amount"
              value={bidAmount}
              onChange={e => setBidAmount(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Proposed Timeline (days)</Label>
            <Input
              type="number"
              placeholder="e.g. 180"
              value={proposedTimeline}
              onChange={e => setProposedTimeline(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Technical Proposal</Label>
            <Textarea
              placeholder="Describe your technical approach..."
              value={technicalProposal}
              onChange={e => setTechnicalProposal(e.target.value)}
              rows={6}
              required
            />
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Submitting...' : 'Submit Bid'}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  );
}
