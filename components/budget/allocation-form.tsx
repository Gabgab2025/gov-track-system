'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: PATCH /api/projects/{id} { approved_budget_amount, amount_disbursed, status }

interface BudgetAllocationFormProps {
  project: any;
  userId: string;
  isUpdate?: boolean;
}

export function BudgetAllocationForm({ project, userId, isUpdate }: BudgetAllocationFormProps) {
  const [allocatedAmount, setAllocatedAmount] = useState(project?.approved_budget_amount?.toString() || '');
  const [disbursedAmount, setDisbursedAmount] = useState(project?.amount_disbursed?.toString() || '');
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
    // Example: PATCH /api/projects/{project.id} { approved_budget_amount, amount_disbursed }
    try {
      setError('Budget allocation via FastAPI not yet configured.');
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
        <h4 className="font-semibold">{isUpdate ? 'Update Budget' : 'Allocate Budget'}</h4>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>
            Approved Budget Amount (₱)
          </label>
          <input
            type="number"
            placeholder="Enter approved budget"
            value={allocatedAmount}
            onChange={e => setAllocatedAmount(e.target.value)}
            required
            style={inputStyle}
          />
        </div>

        {isUpdate && (
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>
              Amount Disbursed (₱)
            </label>
            <input
              type="number"
              placeholder="Enter disbursed amount"
              value={disbursedAmount}
              onChange={e => setDisbursedAmount(e.target.value)}
              style={inputStyle}
            />
          </div>
        )}

        <Button type="submit" disabled={loading} style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
          {loading ? 'Saving...' : isUpdate ? 'Update Budget' : 'Allocate Budget'}
        </Button>
      </div>
    </form>
  );
}
