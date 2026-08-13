import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function SignUpSuccessPage() {
  return (
    <div
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#f1f5f7', fontFamily: "'Nunito', sans-serif", padding: '20px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 48, height: 48, borderRadius: 8,
              backgroundColor: '#252b3b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 12px',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>BT</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>BuildTrack-LGU</h1>
        </div>

        <div
          style={{
            backgroundColor: '#fff', borderRadius: 4,
            boxShadow: 'rgba(0,0,0,0.08) 0px 2px 4px 0px',
            padding: 32, textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 56, height: 56, borderRadius: '50%',
              backgroundColor: 'rgba(28,187,140,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}
          >
            <CheckCircle size={28} style={{ color: '#1cbb8c' }} />
          </div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: '0 0 8px' }}>Account Created Successfully</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 20px' }}>Check your email to confirm your account</p>
          <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 24px', lineHeight: 1.6 }}>
            We&apos;ve sent a confirmation email to your inbox. Please click the link in the email to activate your account.
          </p>
          <Link
            href="/auth/login"
            style={{
              display: 'block', width: '100%', height: 40,
              backgroundColor: 'transparent', color: '#505d69',
              border: '1px solid #e8ecf4', borderRadius: 4,
              fontSize: 13, fontWeight: 500, textDecoration: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
