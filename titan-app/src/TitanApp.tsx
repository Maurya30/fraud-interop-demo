import { useState, useEffect } from 'react';
import { interopService, CaseSelectedPayload } from './services/interop';
import { titanAccounts, TitanAccount } from './data/mockData';

export function TitanApp() {
  const [accountData, setAccountData] = useState<TitanAccount | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [visible, setVisible] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');

  useEffect(() => {
    const unsub = interopService.subscribe('CASE_SELECTED', (payload) => {
      const p = payload as CaseSelectedPayload;
      handleCaseSelected(p);
    });
    const unsubData = interopService.subscribe('DATA_UPDATED', (payload: any) => {
      if (payload.accountNumber === accountNumber) {
        setAccountData(prev => prev ? {
          ...prev,
          returnCount: payload.newReturnCount,
          lastReturnDate: new Date().toISOString().split('T')[0],
        } : null);
      }
    });
    return () => { unsub(); unsubData(); };
  }, [accountNumber]);

  const handleCaseSelected = (payload: CaseSelectedPayload) => {
    setVisible(true);
    setLoading(true);
    setNotFound(false);
    setAccountNumber(payload.accountNumber);
    setTimeout(() => {
      const account = titanAccounts[payload.accountNumber];
      if (account) {
        setAccountData(account);
        setNotFound(false);
      } else {
        setAccountData(null);
        setNotFound(true);
      }
      setLoading(false);
    }, 500);
  };

  const handleSimulateReturn = () => {
    if (!accountData) return;
    const newCount = accountData.returnCount + 1;
    const updated = {
      ...accountData,
      returnCount: newCount,
      lastReturnDate: new Date().toISOString().split('T')[0],
      riskLevel: (newCount > 5 ? 'high' : newCount > 2 ? 'uncertain' : 'safe') as TitanAccount['riskLevel'],
      riskMessage: newCount > 5
        ? 'CRITICAL: Excessive return activity detected!'
        : newCount > 2
        ? 'WARNING: Elevated return activity. Manual review required.'
        : 'Monitoring return patterns.',
    };
    setAccountData(updated);
    interopService.broadcast('DATA_UPDATED', {
      accountNumber: accountData.accountNumber,
      newReturnCount: newCount,
    });
  };

  const riskStyles = {
    safe: { grad: 'linear-gradient(135deg, #15803D, #16A34A)', badge: '#DCFCE7', badgeText: '#166534', bar: '#22C55E' },
    uncertain: { grad: 'linear-gradient(135deg, #92400E, #D97706)', badge: '#FEF9C3', badgeText: '#854D0E', bar: '#EAB308' },
    high: { grad: 'linear-gradient(135deg, #991B1B, #DC2626)', badge: '#FEE2E2', badgeText: '#991B1B', bar: '#EF4444' },
  };

  const riskEmoji = { safe: '✅', uncertain: '⚠️', high: '🚨' };

  if (!visible) {
    return (
      <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", height: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
        <header style={{
          background: 'linear-gradient(135deg, #7C2D12 0%, #C2410C 100%)',
          padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 2px 12px rgba(0,0,0,0.18)', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📊</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>Titan</div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Return Dashboard</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Listening for Events</span>
          </div>
        </header>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 48 }}>📊</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#334155' }}>Titan Return Monitor</div>
          <div style={{ fontSize: 13, color: '#94A3B8', maxWidth: 280, textAlign: 'center', lineHeight: 1.6 }}>
            Waiting for a case selection in Epic to display return data...
          </div>
          <div style={{ marginTop: 8, padding: '8px 16px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 20 }}>
            <span style={{ fontSize: 12, color: '#C2410C', fontWeight: 500 }}>⚡ Connected via Interop</span>
          </div>
        </div>
      </div>
    );
  }

  const rs = accountData ? riskStyles[accountData.riskLevel] : riskStyles.safe;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", height: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <header style={{
        background: 'linear-gradient(135deg, #7C2D12 0%, #C2410C 100%)',
        padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 12px rgba(0,0,0,0.18)', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📊</div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>Titan</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Return Dashboard</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Interop Active</span>
        </div>
      </header>

      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 32, animation: 'spin 1s linear infinite' }}>⏳</div>
            <div style={{ fontSize: 14, color: '#64748B' }}>Loading return data...</div>
          </div>
        ) : notFound ? (
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', padding: 40, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>No Return Data Found</div>
            <div style={{ fontSize: 13, color: '#64748B' }}>Account <span style={{ fontFamily: 'monospace' }}>{accountNumber}</span> has no return history in Titan.</div>
          </div>
        ) : accountData ? (
          <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Risk Hero Card */}
            <div style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <div style={{ background: rs.grad, padding: '28px 28px 24px', color: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Return Count</div>
                    <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1 }}>{accountData.returnCount}</div>
                    <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>returned items on file</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>{riskEmoji[accountData.riskLevel]}</div>
                    <div style={{ padding: '6px 14px', borderRadius: 20, background: 'rgba(255,255,255,0.2)', fontSize: 12, fontWeight: 700, letterSpacing: '0.5px' }}>
                      {accountData.riskLevel.toUpperCase()} RISK
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ background: '#fff', padding: 24 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
                  {[
                    { label: 'Account Number', value: accountData.accountNumber, mono: true },
                    { label: 'Account Type', value: accountData.accountType },
                    { label: 'Last Return', value: accountData.lastReturnDate },
                  ].map(({ label, value, mono }) => (
                    <div key={label} style={{ background: '#F8FAFC', borderRadius: 8, padding: '12px 14px', border: '1px solid #E2E8F0' }}>
                      <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>{label}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#1E293B', fontFamily: mono ? 'monospace' : 'inherit' }}>{value}</div>
                    </div>
                  ))}
                </div>

                {/* Risk bar */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Risk Level</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: rs.badgeText }}>{accountData.riskLevel.toUpperCase()}</span>
                  </div>
                  <div style={{ height: 6, background: '#F1F5F9', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: 3, background: rs.bar,
                      width: accountData.riskLevel === 'high' ? '90%' : accountData.riskLevel === 'uncertain' ? '55%' : '20%',
                      transition: 'width 0.6s ease',
                    }} />
                  </div>
                </div>

                {/* Risk message */}
                <div style={{
                  padding: '14px 16px', borderRadius: 8,
                  background: rs.badge, border: `1px solid ${rs.bar}33`,
                  fontSize: 13, color: rs.badgeText, fontWeight: 500, lineHeight: 1.5,
                }}>
                  {riskEmoji[accountData.riskLevel]} {accountData.riskMessage}
                </div>

                <button
                  onClick={handleSimulateReturn}
                  style={{
                    marginTop: 20, width: '100%', padding: '12px 0',
                    background: 'linear-gradient(135deg, #7C2D12, #C2410C)',
                    color: '#fff', border: 'none', borderRadius: 8,
                    fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(194,65,12,0.3)',
                  }}
                >
                  + Simulate New Return (Testing)
                </button>
                <p style={{ fontSize: 11, color: '#94A3B8', textAlign: 'center', marginTop: 8 }}>
                  Broadcasts DATA_UPDATED event to all connected apps
                </p>
              </div>
            </div>

            <div style={{ padding: '12px 16px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 8 }}>
              <span style={{ fontSize: 12, color: '#9A3412' }}>
                <strong>Auto-sync enabled:</strong> This dashboard updates automatically when you select cases in Epic.
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
