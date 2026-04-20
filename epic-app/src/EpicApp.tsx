import { useState, useEffect } from 'react';
import { epicCases, Case } from './data/mockData';
import { interopService, CaseSelectedPayload } from './services/interop';

export function EpicApp() {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  useEffect(() => {
    return () => interopService.cleanup();
  }, []);

  const handleCaseSelect = (c: Case) => {
    setSelectedCase(c);
    const payload: CaseSelectedPayload = {
      caseId: c.caseId,
      customerId: c.customerId,
      accountNumber: c.accountNumber,
    };
    interopService.broadcast('CASE_SELECTED', payload);
  };

  const handleOpenProfile = () => {
    if (!selectedCase) return;
    interopService.broadcast('REQUEST_OPEN_APP', {
      targetApp: 'OVATION',
      context: {
        customerId: selectedCase.customerId,
        accountNumber: selectedCase.accountNumber,
      },
    });
  };

  const priorityColor = (p: string) => ({
    high: { bg: '#FEE2E2', text: '#991B1B', dot: '#EF4444' },
    medium: { bg: '#FEF9C3', text: '#854D0E', dot: '#EAB308' },
    low: { bg: '#DCFCE7', text: '#166534', dot: '#22C55E' },
  }[p] ?? { bg: '#F1F5F9', text: '#475569', dot: '#94A3B8' });

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", height: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>

      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #1E3A5F 0%, #1a5276 100%)',
        padding: '16px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>⚡</div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 17, letterSpacing: '-0.3px' }}>Epic</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Fraud Case Manager</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Interop Active</span>
        </div>
      </header>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Case Table */}
        <div style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
          <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0F172A' }}>Active Cases</h2>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: '#94A3B8' }}>{epicCases.length} cases pending review</p>
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                  {['Case ID', 'Priority', 'Customer', 'Account', 'Exposure', 'Returns', 'Channel', 'Date'].map(h => (
                    <th key={h} style={{
                      padding: '10px 16px', textAlign: 'left',
                      fontSize: 11, fontWeight: 600, color: '#64748B',
                      letterSpacing: '0.5px', textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {epicCases.map((c, i) => {
                  const pc = priorityColor(c.priority);
                  const isSelected = selectedCase?.caseId === c.caseId;
                  return (
                    <tr
                      key={c.caseId}
                      onClick={() => handleCaseSelect(c)}
                      style={{
                        cursor: 'pointer',
                        background: isSelected ? '#EFF6FF' : i % 2 === 0 ? '#fff' : '#FAFAFA',
                        borderBottom: '1px solid #F1F5F9',
                        borderLeft: isSelected ? '3px solid #2563EB' : '3px solid transparent',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = '#F8FAFC'; }}
                      onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = i % 2 === 0 ? '#fff' : '#FAFAFA'; }}
                    >
                      <td style={{ padding: '13px 16px', fontFamily: 'monospace', fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{c.caseId}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          padding: '3px 10px', borderRadius: 20,
                          background: pc.bg, color: pc.text,
                          fontSize: 11, fontWeight: 600,
                        }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: pc.dot, flexShrink: 0 }} />
                          {c.priority.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '13px 16px', fontSize: 13, color: '#334155' }}>{c.maker}</td>
                      <td style={{ padding: '13px 16px', fontFamily: 'monospace', fontSize: 12, color: '#64748B' }}>{c.accountNumber}</td>
                      <td style={{ padding: '13px 16px', fontSize: 13, fontWeight: 600, color: '#0F172A' }}>${c.exposure.toLocaleString()}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: 28, height: 28, borderRadius: '50%', fontSize: 12, fontWeight: 700,
                          background: c.returnCount > 3 ? '#FEE2E2' : c.returnCount > 0 ? '#FEF9C3' : '#DCFCE7',
                          color: c.returnCount > 3 ? '#B91C1C' : c.returnCount > 0 ? '#854D0E' : '#166534',
                        }}>{c.returnCount}</span>
                      </td>
                      <td style={{ padding: '13px 16px', fontSize: 12, color: '#64748B' }}>{c.depositChannel}</td>
                      <td style={{ padding: '13px 16px', fontSize: 12, color: '#94A3B8' }}>{c.submissionDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Panel */}
        {selectedCase && (
          <div style={{
            width: 300, borderLeft: '1px solid #E2E8F0', background: '#fff',
            overflow: 'auto', flexShrink: 0,
          }}>
            <div style={{ padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Selected Case</div>
                <div style={{ fontFamily: 'monospace', fontSize: 18, fontWeight: 700, color: '#0F172A' }}>{selectedCase.caseId}</div>
              </div>

              {[
                { label: 'Customer', value: selectedCase.maker },
                { label: 'Customer ID', value: selectedCase.customerId, mono: true },
                { label: 'Account', value: selectedCase.accountNumber, mono: true },
                { label: 'Channel', value: selectedCase.depositChannel },
                { label: 'Date', value: selectedCase.submissionDate },
              ].map(({ label, value, mono }) => (
                <div key={label} style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#1E293B', fontFamily: mono ? 'monospace' : 'inherit' }}>{value}</div>
                </div>
              ))}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                <div style={{ background: '#F8FAFC', borderRadius: 8, padding: 12, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Exposure</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#0F172A', marginTop: 4 }}>${selectedCase.exposure.toLocaleString()}</div>
                </div>
                <div style={{ background: '#F8FAFC', borderRadius: 8, padding: 12, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Returns</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: selectedCase.returnCount > 3 ? '#DC2626' : '#0F172A', marginTop: 4 }}>{selectedCase.returnCount}</div>
                </div>
              </div>

              <button
                onClick={handleOpenProfile}
                style={{
                  width: '100%', padding: '12px 0',
                  background: 'linear-gradient(135deg, #1E3A5F, #2563EB)',
                  color: '#fff', border: 'none', borderRadius: 8,
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  letterSpacing: '0.2px',
                  boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
                }}
              >
                Open Customer Profile →
              </button>

              <p style={{ fontSize: 11, color: '#94A3B8', textAlign: 'center', marginTop: 12, lineHeight: 1.5 }}>
                Selecting a case auto-syncs Titan & Ovation
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
