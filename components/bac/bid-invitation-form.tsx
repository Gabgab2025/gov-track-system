'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';


import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

// TODO: Replace with FastAPI endpoint calls
// Example: POST /api/bid-invitations, PATCH /api/projects/{id} { status: 'Open_For_Bidding' }

interface BidInvitationFormProps {
  project: any;
  userId: string;
}

export function BidInvitationForm({ project, userId }: BidInvitationFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [bidOpeningDate, setBidOpeningDate] = useState('');
  const [bidClosingDate, setBidClosingDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const inputStyle = {
    width: '100%', height: 38,
    border: '1px solid #e8ecf4', borderRadius: 4,
    padding: '0 12px', fontSize: 13.3, color: '#505d69',
    backgroundColor: '#fff', outline: 'none',
    boxSizing: 'border-box' as const,
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    // TODO: Replace with FastAPI endpoint
    // Example: POST /api/bid-invitations { project_id, title, description, bid_opening_date, bid_closing_date, requirements }
    try {
      setError('Bid invitation creation via FastAPI not yet configured.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="nz-card p-6 space-y-4">
        <h4 className="font-semibold">Bid Invitation Details</h4>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Invitation Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required style={inputStyle} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} style={{ ...inputStyle, height: 'auto', padding: '8px 12px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Bid Opening Date</label>
            <input type="date" value={bidOpeningDate} onChange={e => setBidOpeningDate(e.target.value)} required style={inputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Bid Closing Date</label>
            <input type="date" value={bidClosingDate} onChange={e => setBidClosingDate(e.target.value)} required style={inputStyle} />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Requirements</label>
          <textarea value={requirements} onChange={e => setRequirements(e.target.value)} rows={4} style={{ ...inputStyle, height: 'auto', padding: '8px 12px' }} />
        </div>

        <Button type="submit" disabled={loading} style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
          {loading ? 'Creating...' : 'Create Bid Invitation'}
        </Button>
      </div>
    </form>
  );
}
