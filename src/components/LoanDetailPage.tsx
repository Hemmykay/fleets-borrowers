'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, PageFrame, TokenPill } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';
import { ACTIVE_LOANS, fmt$, computeOutstanding, shortTx } from '@/lib/data';
import type { ActiveLoan, Payment } from '@/lib/data';

interface LoanDetailPageProps {
  loanId: string;
}

function StatTile({ label, value, sub, danger }: { label: string; value: string | number; sub?: string; danger?: boolean }) {
  return (
    <div style={{ padding: '22px 24px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, background: '#fff' }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)' }}>
        {label}
      </div>
      <div className="tabular" style={{ fontSize: 30, fontWeight: 500, marginTop: 8, letterSpacing: '-0.6px', color: danger ? '#EF4444' : '#000' }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function RowItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.6)' }}>{label}</span>
      <span className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function RepaymentSchedule({ loan }: { loan: ActiveLoan }) {
  const rows: Array<{ date: string; principal: number; interest: number; monthlyPayment: number; status: string }> = [];
  loan.historicalPayments.forEach(p => rows.push({ ...p, status: 'paid' }));
  let remaining = loan.originalPrincipal - loan.historicalPayments.reduce((s, p) => s + p.principal, 0);
  for (let i = 0; i < 6; i++) {
    const interest = remaining * loan.apr / 100 / 12;
    const principal = loan.nextPaymentPrincipal;
    rows.push({
      date: `(projected) M+${i}`,
      principal,
      interest: Math.round(interest),
      monthlyPayment: principal + Math.round(interest),
      status: i === 0 ? 'next' : 'upcoming',
    });
    remaining = Math.max(0, remaining - principal);
  }

  return (
    <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 1fr 120px',
        padding: '14px 24px', background: '#F0F0F0',
        fontSize: 11.5, fontWeight: 600, letterSpacing: '0.4px',
        textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.55)',
      }}>
        <div>Date</div><div className="tabular">Principal</div>
        <div className="tabular">Interest</div><div className="tabular">Total</div>
        <div style={{ textAlign: 'right' }}>Status</div>
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 1fr 120px',
          padding: '14px 24px', borderTop: '1px solid rgba(0,0,0,0.06)',
          background: r.status === 'next' ? '#FCFDFE' : '#fff',
          alignItems: 'center', opacity: r.status === 'upcoming' ? 0.6 : 1,
        }}>
          <div className="tabular" style={{ fontSize: 13.5 }}>{r.date}</div>
          <div className="tabular" style={{ fontSize: 13.5, fontWeight: 500 }}>{fmt$(r.principal)}</div>
          <div className="tabular" style={{ fontSize: 13.5 }}>{fmt$(r.interest)}</div>
          <div className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{fmt$(r.monthlyPayment)}</div>
          <div style={{ textAlign: 'right' }}>
            {r.status === 'paid' ? (
              <span style={{ fontSize: 12, color: '#10B981', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}><Icon.Check size={11}/> Paid</span>
            ) : r.status === 'next' ? (
              <span style={{ fontSize: 12, color: '#3B83F6', fontWeight: 600 }}>Next</span>
            ) : (
              <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>Upcoming</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PaymentHistory({ payments }: { payments: Payment[] }) {
  return (
    <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 160px',
        padding: '14px 24px', background: '#F0F0F0',
        fontSize: 11.5, fontWeight: 600, letterSpacing: '0.4px',
        textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.55)',
      }}>
        <div>Date</div><div className="tabular">Principal</div>
        <div className="tabular">Interest</div><div className="tabular">Penalty</div>
        <div className="tabular">Total</div><div style={{ textAlign: 'right' }}>Tx</div>
      </div>
      {payments.slice().reverse().map((p, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 160px',
          padding: '14px 24px', borderTop: '1px solid rgba(0,0,0,0.06)',
          background: '#fff', alignItems: 'center',
        }}>
          <div className="tabular" style={{ fontSize: 13.5 }}>{p.date}</div>
          <div className="tabular" style={{ fontSize: 13.5, fontWeight: 500 }}>{fmt$(p.principal)}</div>
          <div className="tabular" style={{ fontSize: 13.5 }}>{fmt$(p.interest)}</div>
          <div className="tabular" style={{ fontSize: 13.5, color: p.gracePeriodPenalty > 0 ? '#B91C1C' : 'rgba(0,0,0,0.45)' }}>
            {p.gracePeriodPenalty > 0 ? fmt$(p.gracePeriodPenalty) : '—'}
          </div>
          <div className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{fmt$(p.monthlyPayment + (p.gracePeriodPenalty || 0))}</div>
          <div style={{ textAlign: 'right' }}>
            <a href="#" onClick={e => e.preventDefault()} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 999, background: '#F0F0F0',
              fontSize: 12, fontFamily: 'monospace', color: '#3B83F6', fontWeight: 500,
            }}>
              {shortTx(p.txHash)}<Icon.Ext size={10}/>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function PaymentModal({ loan, onClose, onConfirm }: { loan: ActiveLoan; onClose: () => void; onConfirm: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const total = loan.nextPaymentAmount + (loan.gracePeriodPenalty || 0);
  const handleConfirm = () => { setConfirming(true); setTimeout(onConfirm, 1200); };

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,34,54,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} className="fade-in" style={{
        width: '100%', maxWidth: 440, background: '#fff',
        borderRadius: 22, boxShadow: '0 32px 80px rgba(0,0,0,0.25)', overflow: 'hidden',
      }}>
        <div style={{ padding: '28px 32px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.55)', marginBottom: 6 }}>Confirm payment</div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.4px' }}>{loan.name}</h2>
            </div>
            <button onClick={onClose} style={{ color: 'rgba(0,0,0,0.5)' }}><Icon.Close size={14}/></button>
          </div>
        </div>
        <div style={{ padding: '0 32px 32px' }}>
          <div style={{ padding: 18, borderRadius: 12, background: '#FCFDFE', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.6)' }}>Total due</span>
              <span className="tabular" style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.5px' }}>{fmt$(total)}</span>
            </div>
            <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '14px 0' }}/>
            <RowItem label="Principal" value={fmt$(loan.nextPaymentPrincipal)}/>
            <div style={{ height: 8 }}/>
            <RowItem label="Interest" value={fmt$(loan.nextPaymentInterest)}/>
            {loan.gracePeriodPenalty > 0 && (
              <><div style={{ height: 8 }}/><RowItem label="Grace penalty" value={fmt$(loan.gracePeriodPenalty)}/></>
            )}
          </div>
          <div style={{ marginTop: 18, padding: '14px 16px', borderRadius: 10, background: 'rgba(59,131,246,0.08)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <TokenPill/>
            <div style={{ fontSize: 12.5, color: 'rgba(0,0,0,0.65)', lineHeight: 1.5 }}>Paid via connected wallet · Settlement recorded on-chain</div>
          </div>
          <Button full variant="primary" size="lg" onClick={handleConfirm} disabled={confirming} style={{ marginTop: 22 }}>
            {confirming ? 'Signing transaction…' : 'Confirm payment'}
            {!confirming && <Icon.Arrow size={13}/>}
          </Button>
        </div>
      </div>
    </div>
  );
}

function PrepayModal({ loan, onClose, onConfirm }: { loan: ActiveLoan; onClose: () => void; onConfirm: () => void }) {
  const outstanding = computeOutstanding(loan);
  const [amount, setAmount] = useState(Math.round(outstanding * 0.25));
  const monthsLeft = 24;
  const interestSaved = Math.round(amount * loan.apr / 100 * (monthsLeft / 12) * 0.5);

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,34,54,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} className="fade-in" style={{
        width: '100%', maxWidth: 480, background: '#fff',
        borderRadius: 22, boxShadow: '0 32px 80px rgba(0,0,0,0.25)', overflow: 'hidden',
      }}>
        <div style={{ padding: '28px 32px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: '#3B83F6', marginBottom: 6 }}>Prepay &amp; save interest</div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.4px' }}>Reduce your principal</h2>
              <p style={{ margin: '8px 0 0', fontSize: 13.5, color: 'rgba(0,0,0,0.55)' }}>
                Outstanding: <strong className="tabular" style={{ color: '#000' }}>{fmt$(outstanding)}</strong>. No prepayment fees.
              </p>
            </div>
            <button onClick={onClose} style={{ color: 'rgba(0,0,0,0.5)' }}><Icon.Close size={14}/></button>
          </div>
        </div>
        <div style={{ padding: '0 32px 32px' }}>
          <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.55)' }}>Prepayment amount</label>
          <div style={{ marginTop: 10, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontSize: 22, fontWeight: 600, color: 'rgba(0,0,0,0.4)' }}>$</span>
            <input type="number" value={amount}
              onChange={e => setAmount(Math.max(0, Math.min(outstanding, +e.target.value || 0)))}
              style={{ width: '100%', padding: '16px 16px 16px 34px', fontSize: 24, fontWeight: 600, fontVariantNumeric: 'tabular-nums', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: 12, outline: 'none' }}/>
          </div>
          <input type="range" className="fl-range" min={0} max={outstanding} value={amount}
            onChange={e => setAmount(+e.target.value)} style={{ marginTop: 18 }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(0,0,0,0.4)', marginTop: 4 }}>
            <span>$0</span><span>{fmt$(outstanding)}</span>
          </div>
          <div style={{ marginTop: 22, padding: '18px 20px', borderRadius: 14, background: '#EEF4FF', border: '1px solid rgba(59,131,246,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.7)' }}>Projected interest savings</span>
              <span className="tabular" style={{ fontSize: 26, fontWeight: 600, color: '#3B83F6', letterSpacing: '-0.5px' }}>{fmt$(interestSaved)}</span>
            </div>
          </div>
          <Button full variant="primary" size="lg" onClick={onConfirm} disabled={amount <= 0} style={{ marginTop: 22 }}>
            Prepay {fmt$(amount)}<Icon.Arrow size={13}/>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function LoanDetailPage({ loanId }: LoanDetailPageProps) {
  const router = useRouter();
  const { setToast } = useAuth();
  const loan = ACTIVE_LOANS.find(l => l.id === loanId);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [prepayModalOpen, setPrepayModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'history'>('overview');

  if (!loan) {
    return <PageFrame><p style={{ padding: '80px 0', textAlign: 'center' }}>Loan not found.</p></PageFrame>;
  }

  const outstanding = computeOutstanding(loan);
  const totalPrincipalPaid = loan.historicalPayments.reduce((s, p) => s + p.principal, 0);
  const totalInterestPaid  = loan.historicalPayments.reduce((s, p) => s + p.interest, 0);
  const totalPenaltiesPaid = loan.historicalPayments.reduce((s, p) => s + (p.gracePeriodPenalty || 0), 0);
  const progress = totalPrincipalPaid / loan.originalPrincipal;

  return (
    <PageFrame wide>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(0,0,0,0.5)', marginBottom: 22 }}>
        <a href="#" onClick={e => { e.preventDefault(); router.push('/loans'); }} style={{ cursor: 'pointer' }}>My Loans</a>
        <span>/</span>
        <span style={{ color: '#000' }}>{loan.name}</span>
      </div>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, marginBottom: 48 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 32 }}>
            <div style={{ width: 160, height: 110, borderRadius: 14, background: `url(${loan.image}) center/cover`, flexShrink: 0 }}/>
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                {loan.inGrace ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: '#FEF3C7', color: '#92400E', fontSize: 11.5, fontWeight: 600 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F59E0B' }}/>In grace period
                  </span>
                ) : (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: '#ECFDF5', color: '#047857', fontSize: 11.5, fontWeight: 600 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }}/>Current
                  </span>
                )}
              </div>
              <h1 style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-1px', lineHeight: 1.1, color: '#183758' }}>{loan.name}</h1>
              {loan.subtitle && <p style={{ margin: '6px 0 0', color: 'rgba(0,0,0,0.55)', fontSize: 14 }}>{loan.subtitle}</p>}
            </div>
          </div>

          <div style={{ padding: '32px', background: '#183758', color: '#fff', borderRadius: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.6)' }}>Outstanding principal</div>
            <div className="tabular" style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-1.8px', lineHeight: 1, marginTop: 8 }}>{fmt$(outstanding)}</div>
            <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Original {fmt$(loan.originalPrincipal)} · {loan.apr}% APR · Matures {loan.maturityDate}</div>
            <div style={{ marginTop: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>
                <span>{fmt$(totalPrincipalPaid)} repaid</span>
                <span>{Math.round(progress * 100)}%</span>
              </div>
              <div style={{ height: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress * 100}%`, background: 'linear-gradient(90deg, #3B83F6, #60A5FA)', borderRadius: 999, transition: 'width 0.5s ease' }}/>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div style={{
            padding: 28, border: `1.5px solid ${loan.paymentDue ? '#EF4444' : 'rgba(0,0,0,0.08)'}`,
            borderRadius: 20, background: loan.paymentDue ? '#FEF2F2' : '#fff',
            position: 'sticky', top: 88,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
              <Icon.Calendar size={14}/>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase' as const }}>
                {loan.paymentDue ? 'Payment due' : 'Next payment'}
              </span>
            </div>
            <div className="tabular" style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-1.2px', lineHeight: 1 }}>{fmt$(loan.nextPaymentAmount)}</div>
            <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>Due {loan.nextPaymentDate}</div>
            <div style={{ marginTop: 22, padding: '14px 16px', borderRadius: 12, background: 'rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                <span style={{ color: 'rgba(0,0,0,0.6)' }}>Principal</span>
                <span className="tabular" style={{ fontWeight: 600 }}>{fmt$(loan.nextPaymentPrincipal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginTop: 8 }}>
                <span style={{ color: 'rgba(0,0,0,0.6)' }}>Interest</span>
                <span className="tabular" style={{ fontWeight: 600 }}>{fmt$(loan.nextPaymentInterest)}</span>
              </div>
              {loan.gracePeriodPenalty > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginTop: 8, paddingTop: 8, borderTop: '1px dashed rgba(0,0,0,0.1)' }}>
                  <span style={{ color: '#B91C1C' }}>Grace period penalty</span>
                  <span className="tabular" style={{ fontWeight: 600, color: '#B91C1C' }}>+{fmt$(loan.gracePeriodPenalty)}</span>
                </div>
              )}
            </div>
            {loan.inGrace && (
              <div style={{ marginTop: 16, padding: '12px 14px', borderRadius: 10, background: 'rgba(245,158,11,0.12)', fontSize: 12.5, color: '#92400E', lineHeight: 1.55 }}>
                <strong>In grace period</strong> · {loan.graceRemainingDays} days remaining at {loan.gracePeriodAPR}% penalty APR. After 60 days, loan defaults.
              </div>
            )}
            <Button full variant="primary" size="lg" onClick={() => setPayModalOpen(true)} style={{ marginTop: 20 }}>
              Make payment<Icon.Arrow size={13}/>
            </Button>
            <Button full variant="secondary" size="md" onClick={() => setPrepayModalOpen(true)} style={{ marginTop: 10 }}>
              Prepay &amp; save interest
            </Button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0, border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16, marginBottom: 40, overflow: 'hidden' }}>
        {[
          { l: 'Original principal', v: fmt$(loan.originalPrincipal) },
          { l: 'LTV', v: `${loan.ltvPercentage}%` },
          { l: 'APR (fixed)', v: `${loan.apr}%` },
          { l: 'Grace period', v: `${loan.gracePeriodDays} days` },
          { l: 'Maturity', v: loan.maturityDate },
        ].map((x, i) => (
          <div key={i} style={{ padding: '20px 24px', borderRight: i < 4 ? '1px solid rgba(0,0,0,0.08)' : 'none', background: '#FCFDFE' }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)' }}>{x.l}</div>
            <div className="tabular" style={{ fontSize: 20, fontWeight: 500, marginTop: 6, letterSpacing: '-0.3px' }}>{x.v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(0,0,0,0.1)', marginBottom: 28 }}>
        {([
          { id: 'overview', label: 'Overview' },
          { id: 'schedule', label: 'Repayment schedule' },
          { id: 'history', label: `Payment history (${loan.historicalPayments.length})` },
        ] as { id: 'overview' | 'schedule' | 'history'; label: string }[]).map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: '14px 20px', fontSize: 14, fontWeight: 600,
            color: activeTab === t.id ? '#000' : 'rgba(0,0,0,0.45)',
            borderBottom: activeTab === t.id ? '2px solid #183758' : '2px solid transparent',
            marginBottom: -1,
          }}>{t.label}</button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <StatTile label="Total principal paid" value={fmt$(totalPrincipalPaid)} sub={`of ${fmt$(loan.originalPrincipal)}`}/>
          <StatTile label="Total interest paid" value={fmt$(totalInterestPaid)}/>
          <StatTile label="Total grace penalties" value={fmt$(totalPenaltiesPaid)} danger={totalPenaltiesPaid > 0}/>
          <StatTile label="Payments made" value={`${loan.historicalPayments.length}`} sub="on time"/>
        </div>
      )}
      {activeTab === 'schedule' && <RepaymentSchedule loan={loan}/>}
      {activeTab === 'history'  && <PaymentHistory payments={loan.historicalPayments}/>}

      {payModalOpen && (
        <PaymentModal loan={loan} onClose={() => setPayModalOpen(false)}
          onConfirm={() => { setPayModalOpen(false); setToast('Payment confirmed · On-chain settlement recorded'); }}/>
      )}
      {prepayModalOpen && (
        <PrepayModal loan={loan} onClose={() => setPrepayModalOpen(false)}
          onConfirm={() => { setPrepayModalOpen(false); setToast('Prepayment confirmed · Principal reduced'); }}/>
      )}
    </PageFrame>
  );
}
