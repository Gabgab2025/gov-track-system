'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';



import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: POST /api/projects

interface ProposalFormProps {
  userId?: string;
}

const PROJECT_CATEGORIES = [
  'Road_Infrastructure',
  'Water_System',
  'Health_Facility',
  'Education_Facility',
  'Livelihood',
  'Environmental',
  'Public_Safety',
  'Other',
];

const BARANGAYS = [
  'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5',
  'Barangay 6', 'Barangay 7', 'Barangay 8', 'Barangay 9', 'Barangay 10',
];

export function ProposalForm({ userId }: ProposalFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [barangay, setBarangay] = useState('');
  const [category, setCategory] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [proposedSolution, setProposedSolution] = useState('');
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
    // Example: POST /api/projects { title, description, barangay, project_category, estimated_cost, ... }
    try {
      setError('Project submission via FastAPI not yet configured.');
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
        <h4 className="font-semibold text-foreground">Project Details</h4>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Project Title</label>
          <input type="text" placeholder="Enter project title" value={title} onChange={e => setTitle(e.target.value)} required style={inputStyle} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Barangay</label>
            <select value={barangay} onChange={e => setBarangay(e.target.value)} required style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">Select barangay</option>
              {BARANGAYS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Project Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} required style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">Select category</option>
              {PROJECT_CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Estimated Cost (₱)</label>
          <input type="number" placeholder="e.g. 5000000" value={estimatedCost} onChange={e => setEstimatedCost(e.target.value)} required style={inputStyle} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Description</label>
          <textarea
            placeholder="Describe the project..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            style={{ ...inputStyle, height: 'auto', padding: '8px 12px', resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Problem Description</label>
          <textarea
            placeholder="Describe the problem this project addresses..."
            value={problemDescription}
            onChange={e => setProblemDescription(e.target.value)}
            rows={3}
            style={{ ...inputStyle, height: 'auto', padding: '8px 12px', resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>Proposed Solution</label>
          <textarea
            placeholder="Describe the proposed solution..."
            value={proposedSolution}
            onChange={e => setProposedSolution(e.target.value)}
            rows={3}
            style={{ ...inputStyle, height: 'auto', padding: '8px 12px', resize: 'vertical' }}
          />
        </div>
      </div>

      <Button type="submit" disabled={loading} style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
        {loading ? 'Submitting...' : 'Submit Proposal'}
      </Button>
    </form>
  );
}
