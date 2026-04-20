'use client';
import { useRouter } from 'next/navigation';
import { Icon, PageFrame, StatusPill } from '@/components/ui/primitives';
import { INACTIVE_LOANS, fmt$ } from '@/lib/data';
import { PaymentHistory } from '@/components/LoanDetailPage';
import type { InactiveLoan } from '@/lib/data';

interface InactiveDetailPageProps {
  loanId: string;
}

function StatTile({ label, value, danger }: { label: string; value: string | number; danger?: boolean }) {
  return (
    <div style={{ padding: '22px 24px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, background: '#fff' }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)' }}>{label}</div>
      <div className="tabular" style={{ fontSize: 26, fontWeight: 500, marginTop: 8, letterSpacing: '-0.5px', color: danger ? '#EF4444' : '#000' }}>{value}</div>
    </div>
  );
}

function RowItem({ label, value, strong }: { label: string; value: string | number; strong?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13.5, color: 'rgba(0,0,0,0.6)' }}>{label}</span>
      <span className="tabular" style={{ fontSize: strong ? 16 : 14, fontWeight: strong ? 600 : 500 }}>{value}</span>
    </div>
  );
}

function PendingState({ loan }: { loan: InactiveLoan }) {
  const stages = ['Application', 'Borrower Intake', 'Due Diligence', 'Purchase Order', 'Funding & Delivery'];
  const currentIdx = stages.indexOf(loan.currentStage || '');
  return (
    <>
      <div style={{ padding: '28px 32px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 20, marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>Application progress</h3>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>
              Currently in <strong style={{ color: '#183758' }}>{loan.currentStage}</strong>
            </p>
          </div>
          <span className="tabular" style={{ fontSize: 13, fontWeight: 500, color: 'rgba(0,0,0,0.55)' }}>
            Step {currentIdx + 1} of {stages.length}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stages.length}, 1fr)`, gap: 8 }}>
          {stages.map((s, i) => (
            <div key={s} style={{ textAlign: 'center' }}>
              <div style={{ width: '100%', height: 4, borderRadius: 2, background: i <= currentIdx ? '#183758' : '#E5E5E5', marginBottom: 10, transition: 'background 0.3s' }}/>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 24, height: 24, borderRadius: '50%',
                background: i < currentIdx ? '#10B981' : (i === currentIdx ? '#183758' : '#E5E5E5'),
                color: i <= currentIdx ? '#fff' : 'rgba(0,0,0,0.4)',
                margin: '0 auto 8px', fontSize: 11, fontWeight: 600,
              }}>
                {i < currentIdx ? <Icon.Check size={11}/> : i + 1}
              </div>
              <div style={{ fontSize: 12, fontWeight: i === currentIdx ? 600 : 500, color: i === currentIdx ? '#000' : 'rgba(0,0,0,0.5)' }}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
        <div style={{ padding: '24px 28px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px' }}>Contract summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <RowItem label="Vehicle price" value={fmt$(loan.vehiclePrice ?? 0)}/>
            <RowItem label="Equity paid (20%)" value={fmt$(loan.equityPaid ?? 0)} strong/>
            <RowItem label="Loan principal" value={fmt$(loan.originalPrincipal)}/>
            <RowItem label="Monthly payment" value={fmt$(loan.monthlyPayment ?? 0)}/>
            <RowItem label="APR" value={`${loan.apr}%`}/>
            <RowItem label="Term" value={loan.term}/>
          </div>
        </div>
        <div style={{ padding: '24px 28px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px' }}>Documents</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {(loan.documents || []).map((d, i) => (
              <div key={i} style={{ padding: '12px 0', borderBottom: i < (loan.documents?.length ?? 0) - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: d.status === 'submitted' ? '#10B981' : 'rgba(0,0,0,0.3)' }}><Icon.Doc size={14}/></span>
                  <span style={{ fontSize: 13.5, fontWeight: 500 }}>{d.name}</span>
                </div>
                {d.status === 'submitted' ? (
                  <span style={{ fontSize: 11.5, color: '#10B981', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon.Check size={10}/> Submitted</span>
                ) : (
                  <button style={{ fontSize: 12, fontWeight: 600, color: '#3B83F6' }}>Upload</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function DefaultedState({ loan }: { loan: InactiveLoan }) {
  const outstanding = loan.originalPrincipal - loan.historicalPayments.reduce((s, p) => s + p.principal, 0);
  return (
    <>
      <div style={{ padding: '24px 28px', borderRadius: 16, background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.25)', display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: '#EF4444', color: '#fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Shield size={20}/></div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600, color: '#B91C1C' }}>This loan has defaulted</h3>
          <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(0,0,0,0.7)', lineHeight: 1.6 }}>
            Grace period (60 days) was exhausted {loan.daysSinceDefault} days ago without payment. Fleets will repossess the vehicle and list it for auction or refinance. You remain liable for the outstanding balance until recovery is complete.
          </p>
        </div>
      </div>
      <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatTile label="Outstanding principal" value={fmt$(outstanding)} danger/>
        <StatTile label="Total paid" value={fmt$(loan.totalPaid)}/>
        <StatTile label="Days since default" value={`${loan.daysSinceDefault}`} danger/>
      </div>
      <div style={{ marginTop: 24, padding: '20px 24px', borderRadius: 14, background: '#FCFDFE', border: '1px solid rgba(0,0,0,0.08)' }}>
        <h4 style={{ margin: '0 0 10px', fontSize: 14, fontWeight: 600 }}>What happens next</h4>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: 'rgba(0,0,0,0.7)', lineHeight: 1.8 }}>
          <li>Fleets repossesses the vehicle (typical timeline: 7–14 days).</li>
          <li>The vehicle is either refinanced to another operator or listed at public auction.</li>
          <li>Proceeds from auction/refinancing are applied to the outstanding balance.</li>
          <li>Any deficit remaining after recovery is absorbed by Fleets, not passed back to you.</li>
        </ol>
      </div>
    </>
  );
}

function AtAuctionState({ loan }: { loan: InactiveLoan }) {
  const route = loan.auctionRoute;
  return (
    <>
      <div style={{ padding: '24px 28px', borderRadius: 16, background: '#FEF3C7', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: '#F59E0B', color: '#fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Gavel size={20}/></div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600, color: '#92400E' }}>
            {route === 'auctioning' ? 'Listed for public auction' : 'Being refinanced to another operator'}
          </h3>
          <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(0,0,0,0.7)', lineHeight: 1.6 }}>
            {route === 'auctioning'
              ? 'The vehicle is being auctioned to recover the outstanding balance. Proceeds will be applied to your loan.'
              : `Fleets is refinancing this vehicle to ${loan.refinanceTargetBorrower}. The new borrower will assume operation; you receive credit for recovery.`}
          </p>
        </div>
      </div>
      <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatTile label="Outstanding at default" value={fmt$(loan.outstandingAtDefault ?? 0)} danger/>
        {route === 'auctioning' ? (
          <StatTile label="List price" value={fmt$(loan.auctionListPrice ?? 0)}/>
        ) : (
          <StatTile label="Refinance target" value={loan.refinanceTargetBorrower ?? '—'}/>
        )}
        <StatTile label={route === 'auctioning' ? 'Auction start' : 'Transfer date'} value={loan.auctionStartDate ?? '—'}/>
      </div>
      <div style={{ marginTop: 24, padding: '20px 24px', borderRadius: 14, background: '#FCFDFE', border: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 6, height: 48, background: '#F59E0B', borderRadius: 3 }}/>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' as const, color: 'rgba(0,0,0,0.5)', marginBottom: 4 }}>Next update expected</div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>
              {route === 'auctioning' ? 'Auction results published within 5 business days' : 'Refinancing completes within 10 business days'}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function AuctionedState({ loan }: { loan: InactiveLoan }) {
  const deficit = (loan.outstandingAtDefault ?? 0) - (loan.amountRecouped ?? 0);
  return (
    <>
      <div style={{ padding: '24px 28px', borderRadius: 16, background: '#F3E8FF', border: '1px solid rgba(168,85,247,0.25)', display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: '#A855F7', color: '#fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Gavel size={20}/></div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600, color: '#6B21A8' }}>Vehicle sold at auction</h3>
          <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(0,0,0,0.7)', lineHeight: 1.6 }}>
            Sold to <code style={{ background: 'rgba(0,0,0,0.06)', padding: '2px 7px', borderRadius: 4, fontSize: 12 }}>{loan.soldTo}</code>. Proceeds applied to your outstanding balance. Deficit absorbed by Fleets.
          </p>
        </div>
      </div>
      <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <StatTile label="Outstanding at default" value={fmt$(loan.outstandingAtDefault ?? 0)}/>
        <StatTile label="Amount recouped" value={fmt$(loan.amountRecouped ?? 0)}/>
        <StatTile label="Deficit absorbed" value={fmt$(deficit)} danger/>
        <StatTile label="Final status" value="Closed"/>
      </div>
    </>
  );
}

function CompletedState({ loan }: { loan: InactiveLoan }) {
  const isAuctionAbsorbed = loan.completionRoute === 'auction-absorbed';
  return (
    <>
      {!isAuctionAbsorbed ? (
        <div style={{ padding: '28px 32px', borderRadius: 20, background: 'linear-gradient(135deg, #10B981 0%, #047857 100%)', color: '#fff', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Check size={22}/></div>
            <div>
              <h3 style={{ margin: '0 0 2px', fontSize: 20, fontWeight: 600, letterSpacing: '-0.3px' }}>Loan repaid in full</h3>
              <p style={{ margin: 0, fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>Closed {loan.closedDate} · You now own the vehicle outright</p>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: '24px 28px', borderRadius: 16, background: '#FEF2F2', border: '1px solid rgba(239,68,68,0.25)', display: 'flex', gap: 16, marginBottom: 24 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#EF4444', color: '#fff', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon.Gavel size={20}/></div>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600, color: '#B91C1C' }}>Closed after auction</h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(0,0,0,0.7)', lineHeight: 1.6 }}>
              Loan closed after vehicle was sold at auction and recovery completed. The remaining deficit was absorbed by Fleets — you have no further obligation on this loan.
            </p>
          </div>
        </div>
      )}
      <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <StatTile label="Original principal" value={fmt$(loan.originalPrincipal)}/>
        <StatTile label="Total paid" value={fmt$(loan.totalPaid)}/>
        {isAuctionAbsorbed ? (
          <>
            <StatTile label="Amount recouped" value={fmt$(loan.amountRecouped ?? 0)}/>
            <StatTile label="Deficit absorbed" value={fmt$(loan.deficitAbsorbed ?? 0)}/>
          </>
        ) : (
          <>
            <StatTile label="Term" value={loan.term}/>
            <StatTile label="APR" value={`${loan.apr}%`}/>
          </>
        )}
      </div>
    </>
  );
}

export function InactiveDetailPage({ loanId }: InactiveDetailPageProps) {
  const router = useRouter();
  const loan = INACTIVE_LOANS.find(l => l.id === loanId);

  if (!loan) return <PageFrame><p style={{ padding: '80px 0', textAlign: 'center' }}>Loan not found.</p></PageFrame>;

  return (
    <PageFrame wide>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(0,0,0,0.5)', marginBottom: 22 }}>
        <a href="#" onClick={e => { e.preventDefault(); router.push('/loans'); }} style={{ cursor: 'pointer' }}>My Loans</a>
        <span>/</span>
        <span style={{ color: 'rgba(0,0,0,0.5)' }}>Inactive</span>
        <span>/</span>
        <span style={{ color: '#000' }}>{loan.name}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 40 }}>
        <div style={{
          width: 200, height: 140, borderRadius: 14,
          background: `url(${loan.vehicleImage}) center/cover`, flexShrink: 0,
          filter: (loan.status !== 'Pending' && loan.status !== 'Active') ? 'grayscale(0.4)' : 'none',
        }}/>
        <div style={{ flex: 1 }}>
          <StatusPill status={loan.status} completionRoute={loan.completionRoute}/>
          <h1 style={{ margin: '12px 0 8px', fontSize: 40, fontWeight: 500, letterSpacing: '-1.2px', lineHeight: 1.1, color: '#183758' }}>{loan.name}</h1>
          {loan.subtitle && <p style={{ margin: 0, color: 'rgba(0,0,0,0.55)', fontSize: 15 }}>{loan.subtitle}</p>}
          <div style={{ display: 'flex', gap: 24, marginTop: 20, fontSize: 13, color: 'rgba(0,0,0,0.6)' }}>
            <span><strong style={{ color: '#000' }}>{fmt$(loan.originalPrincipal)}</strong> principal</span>
            <span><strong style={{ color: '#000' }}>{loan.apr}%</strong> APR</span>
            {loan.term && <span><strong style={{ color: '#000' }}>{loan.term}</strong> term</span>}
            <span>Closed <strong style={{ color: '#000' }}>{loan.closedDate}</strong></span>
          </div>
        </div>
      </div>

      {loan.status === 'Pending'    && <PendingState   loan={loan}/>}
      {loan.status === 'Defaulted'  && <DefaultedState loan={loan}/>}
      {loan.status === 'At Auction' && <AtAuctionState loan={loan}/>}
      {loan.status === 'Auctioned'  && <AuctionedState loan={loan}/>}
      {loan.status === 'Completed'  && <CompletedState loan={loan}/>}

      {loan.historicalPayments && loan.historicalPayments.length > 0 && (
        <div style={{ marginTop: 48 }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>Payment history ({loan.historicalPayments.length})</h3>
          <PaymentHistory payments={loan.historicalPayments}/>
        </div>
      )}
    </PageFrame>
  );
}
