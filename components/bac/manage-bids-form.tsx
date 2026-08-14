'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Trophy } from 'lucide-react';

// TODO: Replace with FastAPI endpoint calls
// Example: PATCH /api/bids/{id} { is_winning_bid: true }, PATCH /api/projects/{id} { contractor_id, status: 'In_Progress' }

interface Bid {
  id: string;
  bid_amount: number;
  bid_date: string;
  is_winning_bid: boolean;
  contractor_id: string;
  contractors: {
    id: string;
    company_name: string;
    contact_person: string;
    email: string;
    phone: string;
  };
}

interface ManageBidsFormProps {
  project: any;
  bids: Bid[];
  userId: string;
}

export function ManageBidsForm({ project, bids: initialBids, userId }: ManageBidsFormProps) {
  const [bids, setBids] = useState(initialBids);
  const [selectedWinnerBidId, setSelectedWinnerBidId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleAwardContract() {
    if (!selectedWinnerBidId) {
      setError('Please select a winning bid');
      return;
    }
    setError(null);
    setLoading(true);
    // TODO: Replace with FastAPI endpoint
    // Example: POST /api/bids/award { bid_id: selectedWinnerBidId, project_id: project.id }
    try {
      setError('Contract award via FastAPI not yet configured.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {bids.length === 0 ? (
        <div className="nz-card p-8 text-center">
          <p className="text-muted-foreground">No bids submitted yet — connect to FastAPI backend to load data</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {bids.map(bid => (
              <Card key={bid.id} className={bid.is_winning_bid ? 'border-green-400' : ''}>
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{bid.contractors?.company_name}</p>
                      <p className="text-sm text-muted-foreground">{bid.contractors?.contact_person} · {bid.contractors?.email}</p>
                      <p className="text-lg font-bold text-[#5664d2] mt-2">₱{bid.bid_amount?.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {bid.is_winning_bid ? (
                        <span className="badge-soft-success flex items-center gap-1">
                          <Trophy size={12} /> Winner
                        </span>
                      ) : (
                        <input
                          type="radio"
                          name="winner"
                          value={bid.id}
                          checked={selectedWinnerBidId === bid.id}
                          onChange={() => setSelectedWinnerBidId(bid.id)}
                          style={{ width: 16, height: 16, cursor: 'pointer' }}
                        />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {!bids.some(b => b.is_winning_bid) && (
            <Button
              onClick={handleAwardContract}
              disabled={loading || !selectedWinnerBidId}
              style={{ backgroundColor: '#1cbb8c', color: '#fff', border: 'none' }}
            >
              {loading ? 'Awarding...' : 'Award Contract'}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
