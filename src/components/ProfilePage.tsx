'use client';
import { useRouter } from 'next/navigation';
import { Icon, Button, PageFrame } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';
import { ACTIVE_LOANS, INACTIVE_LOANS, ACTIVITY_FEED, fmt$, computeOutstanding, shortTx } from '@/lib/data';

function StatTile({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ padding: '22px 24px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, background: '#fff' }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)' }}>{label}</div>
      <div className="tabular" style={{ fontSize: 30, fontWeight: 500, marginTop: 8, letterSpacing: '-0.6px' }}>{value}</div>
    </div>
  );
}

function HealthRing({ score }: { score: number }) {
  const circ = 2 * Math.PI * 32;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444';
  return (
    <div style={{ position: 'relative', width: 80, height: 80 }}>
      <svg width={80} height={80} viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="32" fill="none" stroke="#F0F0F0" strokeWidth="8"/>
        <circle cx="40" cy="40" r="32" fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          transform="rotate(-90 40 40)" style={{ transition: 'stroke-dashoffset 0.8s' }}/>
      </svg>
      <div className="tabular" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 600, letterSpacing: '-0.5px' }}>{score}</div>
    </div>
  );
}

function DetailRow({ icon, label, value, action }: {
  icon: keyof typeof Icon; label: string; value: string;
  action?: { label: string; onClick: () => void; primary?: boolean };
}) {
  const IconComp = Icon[icon];
  return (
    <div style={{ padding: '13px 0', borderBottom: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ color: 'rgba(0,0,0,0.45)' }}><IconComp size={14}/></span>
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.45)' }}>{label}</div>
          <div style={{ fontSize: 13.5, fontWeight: 500, marginTop: 2, fontFamily: label === 'Wallet' && value.includes('...') ? 'monospace' : 'inherit' }}>{value}</div>
        </div>
      </div>
      {action && (
        <button onClick={action.onClick} style={{
          padding: '7px 14px', borderRadius: 8,
          background: action.primary ? '#183758' : '#F0F0F0',
          color: action.primary ? '#fff' : '#183758',
          fontSize: 12.5, fontWeight: 600,
        }}>{action.label}</button>
      )}
    </div>
  );
}

function ActivityRow({ a }: { a: typeof ACTIVITY_FEED[0] }) {
  const meta = ({
    payment:  { bg: '#ECFDF5', color: '#10B981', icon: 'Check' as const },
    approval: { bg: '#EEF4FF', color: '#3B83F6', icon: 'Doc'   as const },
    warning:  { bg: '#FEF3C7', color: '#F59E0B', icon: 'Clock' as const },
  } as Record<string, { bg: string; color: string; icon: keyof typeof Icon }>)[a.type] || { bg: '#F0F0F0', color: '#000', icon: 'Doc' as const };
  const IconComp = Icon[meta.icon];
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <span style={{ width: 32, height: 32, borderRadius: 10, background: meta.bg, color: meta.color, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconComp size={14}/></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{a.title}</div>
        <div style={{ fontSize: 11.5, color: 'rgba(0,0,0,0.5)', marginTop: 2 }}>{a.sub} · {a.date}</div>
        {a.txHash && (
          <a href="#" onClick={e => e.preventDefault()} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 4, fontSize: 11, fontFamily: 'monospace', color: '#3B83F6' }}>
            {shortTx(a.txHash)} <Icon.Ext size={9}/>
          </a>
        )}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const router = useRouter();
  const { user, connectWallet, setSignInOpen } = useAuth();
  const activeLoans = ACTIVE_LOANS;
  const inactiveLoans = INACTIVE_LOANS;

  if (!user) {
    return (
      <PageFrame>
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Sign in to view your profile</div>
          <button onClick={() => setSignInOpen(true)} style={{ padding: '12px 28px', borderRadius: 10, background: '#183758', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', border: 'none' }}>Sign in</button>
        </div>
      </PageFrame>
    );
  }

  const totalOutstanding = activeLoans.reduce((s, l) => s + computeOutstanding(l), 0);
  const totalPaidToDate  = activeLoans.reduce((s, l) =>
    s + l.historicalPayments.reduce((ss, p) => ss + p.monthlyPayment + (p.gracePeriodPenalty || 0), 0), 0);
  const duePayments = activeLoans.filter(l => l.paymentDue).length;

  return (
    <PageFrame wide>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 40 }}>
        <div style={{ width: 72, height: 72, borderRadius: 20, background: '#183758', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 600 }}>{user.avatar}</div>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-1px', lineHeight: 1.1, color: '#183758' }}>{user.name}</h1>
          <div style={{ display: 'flex', gap: 18, marginTop: 8, fontSize: 13.5, color: 'rgba(0,0,0,0.55)', alignItems: 'center' }}>
            <span>{user.company}</span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
            <span>Since {user.joinedDate}</span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon.Mail size={12}/> {user.email}</span>
          </div>
        </div>
      </div>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24, marginBottom: 32 }}>
        <div style={{ padding: '32px', borderRadius: 20, background: '#183758', color: '#fff' }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.6)' }}>Portfolio overview</div>
          <div className="tabular" style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-1.8px', lineHeight: 1, marginTop: 10 }}>{fmt$(totalOutstanding)}</div>
          <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            Total outstanding across {activeLoans.length} active loan{activeLoans.length !== 1 ? 's' : ''}
          </div>
          <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 36, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            {[
              { l: 'Total equity invested', v: fmt$(user.totalEquityInvested) },
              { l: 'Total paid to date',    v: fmt$(totalPaidToDate) },
              { l: 'Fleet size',            v: `${user.fleetSize} vehicles` },
            ].map(x => (
              <div key={x.l}>
                <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.55)' }}>{x.l}</div>
                <div className="tabular" style={{ fontSize: 22, fontWeight: 500, marginTop: 6, letterSpacing: '-0.4px' }}>{x.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '28px 32px', borderRadius: 20, border: '1px solid rgba(0,0,0,0.08)', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)' }}>Borrower health score</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 14 }}>
              <HealthRing score={user.healthScore}/>
              <div>
                <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.5px' }}>Excellent</div>
                <div style={{ fontSize: 12.5, color: 'rgba(0,0,0,0.55)', marginTop: 2 }}>{user.onTimeRate}% on-time repayment</div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(0,0,0,0.08)', fontSize: 12, color: 'rgba(0,0,0,0.55)', lineHeight: 1.55 }}>
            Healthy scores unlock <strong style={{ color: '#183758' }}>lower APRs</strong> and <strong style={{ color: '#183758' }}>faster approvals</strong> on future loans.
          </div>
        </div>
      </div>

      {duePayments > 0 && (
        <div style={{ padding: '18px 24px', borderRadius: 14, background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ width: 36, height: 36, borderRadius: '50%', background: '#EF4444', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Clock size={16}/></span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{duePayments} payment{duePayments !== 1 ? 's' : ''} due now</div>
              <div style={{ fontSize: 12.5, color: 'rgba(0,0,0,0.6)', marginTop: 2 }}>
                Total: <strong className="tabular" style={{ color: '#B91C1C' }}>
                  {fmt$(activeLoans.filter(l => l.paymentDue).reduce((s, l) => s + l.nextPaymentAmount, 0))}
                </strong>
              </div>
            </div>
          </div>
          <Button variant="danger" onClick={() => router.push('/loans')}>Review now</Button>
        </div>
      )}

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ padding: '24px 28px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16 }}>
          <h3 style={{ margin: '0 0 18px', fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px' }}>Account</h3>
          <DetailRow icon="Mail"   label="Email"   value={user.email}/>
          <DetailRow icon="Clock"  label="Phone"   value={user.phone}/>
          <DetailRow icon="Box"    label="Company" value={user.company}/>
          <DetailRow icon="Wallet" label="Wallet"
            value={user.walletConnected ? user.walletShort : 'Not connected'}
            action={user.walletConnected
              ? { label: 'View', onClick: () => {} }
              : { label: 'Connect', onClick: connectWallet, primary: true }}
          />
        </div>
        <div style={{ padding: '24px 28px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16 }}>
          <h3 style={{ margin: '0 0 18px', fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px' }}>Recent activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 340, overflowY: 'auto' }} className="noscrollbar">
            {ACTIVITY_FEED.map((a, i) => <ActivityRow key={i} a={a}/>)}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>Portfolio breakdown</h3>
        <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          <StatTile label="Active loans" value={activeLoans.length}/>
          <StatTile label="Pending applications" value={inactiveLoans.filter(l => l.status === 'Pending').length}/>
          <StatTile label="Completed loans" value={inactiveLoans.filter(l => l.status === 'Completed').length}/>
          <StatTile label="Defaulted" value={inactiveLoans.filter(l => ['Defaulted','At Auction','Auctioned'].includes(l.status)).length}/>
        </div>
      </div>
    </PageFrame>
  );
}
