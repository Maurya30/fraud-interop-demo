import { useState, useEffect } from 'react';
import { interopService, CaseSelectedPayload } from './services/interop';
import { ovationProfiles, OvationProfile } from './data/mockData';

export function OvationApp() {
  const [profile, setProfile] = useState<OvationProfile | null>(null);
  const [visible, setVisible] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [customerId, setCustomerId] = useState('');

  useEffect(() => {
    const unsub = interopService.subscribe('CASE_SELECTED', (payload) => {
      const p = payload as CaseSelectedPayload;
      handleCaseSelected(p);
    });
    const unsubReq = interopService.subscribe('REQUEST_OPEN_APP', (payload: any) => {
      if (payload.targetApp === 'OVATION') {
        handleCaseSelected({
          caseId: '',
          customerId: payload.context.customerId,
          accountNumber: payload.context.accountNumber,
        });
      }
    });
    return () => { unsub(); unsubReq(); };
  }, []);

  const handleCaseSelected = (payload: CaseSelectedPayload) => {
    setVisible(true);
    setCustomerId(payload.customerId);
    const p = ovationProfiles[payload.customerId];
    if (p) { setProfile(p); setNotFound(false); }
    else { setProfile(null); setNotFound(true); }
  };

  const isFraudMsg = (m: string) =>
    m.toLowerCase().includes('808 15') || m.toLowerCase().includes('fraud');

  if (!visible) {
    return (
      <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", height: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
        <header style={{
          background: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
          padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 2px 12px rgba(0,0,0,0.18)', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👤</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>Ovation</div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Customer Profile</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Listening for Events</span>
          </div>
        </header>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 48 }}>👤</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#334155' }}>Ovation Customer Profile</div>
          <div style={{ fontSize: 13, color: '#94A3B8', maxWidth: 280, textAlign: 'center', lineHeight: 1.6 }}>
            Waiting for a case selection in Epic to load customer data...
          </div>
          <div style={{ marginTop: 8, padding: '8px 16px', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 20 }}>
            <span style={{ fontSize: 12, color: '#059669', fontWeight: 500 }}>⚡ Connected via Interop</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", height: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <header style={{
        background: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
        padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 12px rgba(0,0,0,0.18)', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👤</div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 17 }}>Ovation</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Customer Profile</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Interop Active</span>
        </div>
      </header>

      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        {notFound ? (
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', padding: 40, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#0F172A', marginBottom: 8 }}>Customer Profile Unavailable</div>
            <div style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>
              No profile found for <span style={{ fontFamily: 'monospace' }}>{customerId}</span>
            </div>
            <div style={{ padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8 }}>
              <span style={{ fontSize: 13, color: '#991B1B', fontWeight: 600 }}>⚠️ ESCALATE: Unable to retrieve customer information</span>
            </div>
          </div>
        ) : profile ? (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Profile Hero */}
            <div style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ background: 'linear-gradient(135deg, #064E3B, #059669)', padding: '24px 28px', color: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: '50%',
                      background: 'rgba(255,255,255,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 24, fontWeight: 700, color: '#fff',
                    }}>
                      {profile.customerName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 700 }}>{profile.customerName}</div>
                      <div style={{ fontSize: 12, opacity: 0.7, fontFamily: 'monospace', marginTop: 2 }}>{profile.customerId}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {profile.vipStatus && (
                      <div style={{ padding: '6px 14px', background: '#FEF08A', color: '#713F12', borderRadius: 20, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                        👑 VIP
                      </div>
                    )}
                    {profile.fraudFlags > 0 && (
                      <div style={{ padding: '6px 14px', background: '#EF4444', color: '#fff', borderRadius: 20, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                        🚨 {profile.fraudFlags} Alert{profile.fraudFlags > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ background: '#fff', padding: 24 }}>
                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 24 }}>
                  {[
                    { label: 'Segmentation', value: profile.segmentation, icon: '🏷️' },
                    { label: 'Available Balance', value: `$${profile.availableBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: '💰' },
                    { label: 'Related Accounts', value: `${profile.relatedAccounts.length} accounts`, icon: '🔗' },
                  ].map(({ label, value, icon }) => (
                    <div key={label} style={{ background: '#F8FAFC', borderRadius: 10, padding: '14px 16px', border: '1px solid #E2E8F0' }}>
                      <div style={{ fontSize: 16, marginBottom: 6 }}>{icon}</div>
                      <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 3 }}>{label}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>{value}</div>
                    </div>
                  ))}
                </div>

                {/* Service Messages */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>
                    💬 Service Messages
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {profile.serviceMessages.map((msg, i) => {
                      const fraud = isFraudMsg(msg);
                      return (
                        <div key={i} style={{
                          padding: '10px 14px', borderRadius: 8,
                          background: fraud ? '#FEF2F2' : '#F8FAFC',
                          border: `1px solid ${fraud ? '#FECACA' : '#E2E8F0'}`,
                          display: 'flex', alignItems: 'flex-start', gap: 10,
                        }}>
                          <span style={{ fontSize: 14, flexShrink: 0 }}>{fraud ? '🚨' : '📋'}</span>
                          <span style={{ fontSize: 13, color: fraud ? '#991B1B' : '#334155', fontWeight: fraud ? 600 : 400, lineHeight: 1.5 }}>
                            {msg}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Related Accounts */}
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>
                    🔗 Related Account Numbers
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {profile.relatedAccounts.map(acc => (
                      <span key={acc} style={{
                        padding: '5px 12px', background: '#ECFDF5',
                        color: '#065F46', fontFamily: 'monospace',
                        fontSize: 12, fontWeight: 600, borderRadius: 6,
                        border: '1px solid #A7F3D0',
                      }}>{acc}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Fraud warning banner */}
            {profile.fraudFlags > 0 && (
              <div style={{ padding: '14px 18px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>🚨</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#991B1B', marginBottom: 3 }}>Fraud Alert Active</div>
                  <div style={{ fontSize: 12, color: '#B91C1C', lineHeight: 1.5 }}>
                    This customer has {profile.fraudFlags} active fraud alert{profile.fraudFlags > 1 ? 's' : ''}. Review service messages carefully before proceeding.
                  </div>
                </div>
              </div>
            )}

            <div style={{ padding: '12px 16px', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: 8 }}>
              <span style={{ fontSize: 12, color: '#065F46' }}>
                <strong>Auto-sync enabled:</strong> Customer profile loads automatically when you select cases in Epic or click "Open Customer Profile".
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
