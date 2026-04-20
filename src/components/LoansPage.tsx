'use client';
/* Loans page — active + inactive tabs */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, PageFrame, StatusPill } from '@/components/ui/primitives';
import { ACTIVE_LOANS, INACTIVE_LOANS, computeOutstanding, fmt$ } from '@/lib/data';
import type { ActiveLoan, InactiveLoan } from '@/lib/data';

export function LoansPage() {
  const router = useRouter();
  const activeLoans = ACTIVE_LOANS;
  const inactiveLoans = INACTIVE_LOANS;
  const [tab, setTab] = useState<'active' | 'inactive'>('active');

  const totalOutstanding = activeLoans.reduce((s, l) => s + computeOutstanding(l), 0);
  const nextPaymentDue = activeLoans.filter(l => l.paymentDue).reduce((s, l) => s + l.nextPaymentAmount, 0);
  const gracePeriod = activeLoans.filter(l => l.inGrace).length;

  return (
    <PageFrame wide>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 12px', borderRadius: 999,
            background: 'rgba(59,131,246,0.12)',
            color: '#3B83F6',
            fontSize: 12, fontWeight: 600, letterSpacing: '0.3px',
            textTransform: 'uppercase', marginBottom: 14,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3B83F6' }}/>
            My Loans
          </div>
          <h1 style={{ margin: 0, fontSize: 48, fontWeight: 500, letterSpacing: '-1.4px', lineHeight: 1.05, color: '#183758' }}>
            Your portfolio.
          </h1>
        </div>

        {/* Summary strip */}
        <div style={{
          display: 'flex', gap: 32,
          padding: '18px 28px',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: 16, background: '#FCFDFE',
        }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)' }}>
              Total outstanding
            </div>
            <div className="tabular" style={{ fontSize: 24, fontWeight: 500, marginTop: 4, letterSpacing: '-0.5px' }}>
              {fmt$(totalOutstanding)}
            </div>
          </div>
          <div style={{ width: 1, background: 'rgba(0,0,0,0.08)' }}/>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)' }}>
              Payment due
            </div>
            <div className="tabular" style={{ fontSize: 24, fontWeight: 500, marginTop: 4, color: nextPaymentDue ? '#EF4444' : '#000', letterSpacing: '-0.5px' }}>
              {fmt$(nextPaymentDue)}
            </div>
          </div>
          <div style={{ width: 1, background: 'rgba(0,0,0,0.08)' }}/>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)' }}>
              In grace period
            </div>
            <div className="tabular" style={{ fontSize: 24, fontWeight: 500, marginTop: 4, color: gracePeriod ? '#F59E0B' : '#000', letterSpacing: '-0.5px' }}>
              {gracePeriod}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(0,0,0,0.1)', marginBottom: 32 }}>
        <TabButton active={tab === 'active'}   count={activeLoans.length}   onClick={() => setTab('active')}>Active loans</TabButton>
        <TabButton active={tab === 'inactive'} count={inactiveLoans.length} onClick={() => setTab('inactive')}>Inactive loans</TabButton>
      </div>

      {tab === 'active' ? (
        <ActiveLoansTable loans={activeLoans} onRowClick={(id) => router.push('/loans/' + id)}/>
      ) : (
        <InactiveLoansTable loans={inactiveLoans} onRowClick={(id) => router.push('/loans/inactive/' + id)}/>
      )}
    </PageFrame>
  );
}

interface TabButtonProps {
  active: boolean;
  count: number;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ active, count, onClick, children }: TabButtonProps) {
  return (
    <button onClick={onClick} style={{
      padding: '16px 24px',
      fontSize: 14.5, fontWeight: 600,
      color: active ? '#000' : 'rgba(0,0,0,0.45)',
      borderBottom: active ? '2px solid #183758' : '2px solid transparent',
      marginBottom: -1,
      display: 'inline-flex', alignItems: 'center', gap: 10,
    }}>
      {children}
      <span style={{
        padding: '2px 10px', borderRadius: 999,
        background: active ? '#183758' : 'rgba(0,0,0,0.08)',
        color: active ? '#fff' : 'rgba(0,0,0,0.55)',
        fontSize: 11.5, fontWeight: 600,
      }}>{count}</span>
    </button>
  );
}

interface ActiveLoansTableProps {
  loans: ActiveLoan[];
  onRowClick: (id: string) => void;
}

function ActiveLoansTable({ loans, onRowClick }: ActiveLoansTableProps) {
  return (
    <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16, overflow: 'hidden' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1.2fr 1.2fr 1.2fr 1.2fr 120px',
        padding: '14px 24px', background: '#F0F0F0',
        fontSize: 11.5, fontWeight: 600, letterSpacing: '0.4px',
        textTransform: 'uppercase', color: 'rgba(0,0,0,0.55)',
      }}>
        <div>Vehicle</div>
        <div className="tabular">Outstanding</div>
        <div className="tabular">APR</div>
        <div>Next Payment</div>
        <div>Maturity</div>
        <div style={{ textAlign: 'right' }}>Status</div>
      </div>
      {loans.map((l, i) => {
        const outstanding = computeOutstanding(l);
        return (
          <div key={l.id} onClick={() => onRowClick(l.id)} style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1.2fr 1.2fr 1.2fr 1.2fr 120px',
            padding: '18px 24px',
            borderTop: i === 0 ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(0,0,0,0.06)',
            background: '#fff',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'background 0.12s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#FCFDFE')}
          onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 10,
                background: `url(${l.image}) center/cover`,
                flexShrink: 0,
              }}/>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{l.name}</div>
                {l.subtitle && <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)', marginTop: 2 }}>{l.subtitle}</div>}
              </div>
            </div>
            <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{fmt$(outstanding)}</div>
            <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{l.apr}%</div>
            <div>
              <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{fmt$(l.nextPaymentAmount)}</div>
              <div style={{ fontSize: 12, color: l.paymentDue ? '#EF4444' : 'rgba(0,0,0,0.5)', marginTop: 2 }}>
                {l.paymentDue ? 'Due now' : `Due ${l.nextPaymentDate}`}
              </div>
            </div>
            <div className="tabular" style={{ fontSize: 13.5, color: 'rgba(0,0,0,0.7)' }}>{l.maturityDate}</div>
            <div style={{ textAlign: 'right' }}>
              {l.inGrace ? (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '4px 10px', borderRadius: 999,
                  background: '#FEF3C7', color: '#92400E',
                  fontSize: 12, fontWeight: 600,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F59E0B' }}/>
                  Grace
                </span>
              ) : (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '4px 10px', borderRadius: 999,
                  background: '#ECFDF5', color: '#047857',
                  fontSize: 12, fontWeight: 600,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }}/>
                  Current
                </span>
              )}
            </div>
          </div>
        );
      })}
      {loans.length === 0 && (
        <div style={{ padding: '60px 24px', textAlign: 'center', background: '#FCFDFE', color: 'rgba(0,0,0,0.5)', fontSize: 14 }}>
          You have no active loans yet.
        </div>
      )}
    </div>
  );
}

interface InactiveLoansTableProps {
  loans: InactiveLoan[];
  onRowClick: (id: string) => void;
}

function InactiveLoansTable({ loans, onRowClick }: InactiveLoansTableProps) {
  const [statusFilter, setStatusFilter] = useState('All');
  const statuses = ['All', 'Pending', 'Defaulted', 'At Auction', 'Auctioned', 'Completed'];
  const filtered = statusFilter === 'All' ? loans : loans.filter(l => l.status === statusFilter);

  return (
    <div>
      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setStatusFilter(s)} style={{
            padding: '7px 14px', borderRadius: 999,
            background: statusFilter === s ? '#183758' : '#F0F0F0',
            color: statusFilter === s ? '#fff' : 'rgba(0,0,0,0.65)',
            fontSize: 12.5, fontWeight: 600,
            transition: 'background 0.15s',
          }}>
            {s}
            <span style={{ marginLeft: 8, opacity: 0.65 }}>
              {s === 'All' ? loans.length : loans.filter(l => l.status === s).length}
            </span>
          </button>
        ))}
      </div>

      <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16, overflow: 'hidden' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1.2fr 140px',
          padding: '14px 24px', background: '#F0F0F0',
          fontSize: 11.5, fontWeight: 600, letterSpacing: '0.4px',
          textTransform: 'uppercase', color: 'rgba(0,0,0,0.55)',
        }}>
          <div>Vehicle</div>
          <div className="tabular">Principal</div>
          <div className="tabular">APR</div>
          <div className="tabular">Total Paid</div>
          <div>Closed</div>
          <div style={{ textAlign: 'right' }}>Status</div>
        </div>

        {filtered.map((l, i) => (
          <div key={l.id} onClick={() => onRowClick(l.id)} style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1.2fr 140px',
            padding: '18px 24px',
            borderTop: i === 0 ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(0,0,0,0.06)',
            background: '#fff',
            alignItems: 'center', cursor: 'pointer',
            transition: 'background 0.12s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#FCFDFE')}
          onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 10,
                background: `url(${l.vehicleImage}) center/cover`,
                flexShrink: 0,
                filter: (l.status === 'Auctioned' || l.status === 'Completed' || l.status === 'Defaulted') ? 'grayscale(0.6)' : 'none',
              }}/>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{l.name}</div>
                {l.subtitle && <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)', marginTop: 2 }}>{l.subtitle}</div>}
              </div>
            </div>
            <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{fmt$(l.originalPrincipal)}</div>
            <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{l.apr}%</div>
            <div className="tabular" style={{ fontSize: 14, fontWeight: 500 }}>{fmt$(l.totalPaid)}</div>
            <div className="tabular" style={{ fontSize: 13.5, color: 'rgba(0,0,0,0.7)' }}>{l.closedDate}</div>
            <div style={{ textAlign: 'right' }}>
              <StatusPill status={l.status} completionRoute={l.completionRoute}/>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ padding: '60px 24px', textAlign: 'center', background: '#FCFDFE', color: 'rgba(0,0,0,0.5)', fontSize: 14 }}>
            No {statusFilter.toLowerCase()} loans.
          </div>
        )}
      </div>
    </div>
  );
}
