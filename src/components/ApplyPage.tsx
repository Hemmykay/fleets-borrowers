'use client';
/* Contract detail + Apply flow */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Icon, Button, PageFrame, SectionTitle } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';
import { AVAILABLE_CONTRACTS, computeAmortization, parseTermYears, fmt$, fmtNum } from '@/lib/data';
import type { Amortization } from '@/lib/data';

interface ApplyPageProps {
  contractId: string;
}

export function ApplyPage({ contractId }: ApplyPageProps) {
  const router = useRouter();
  const { user, setSignInOpen, setToast } = useAuth();
  const c = AVAILABLE_CONTRACTS.find(x => x.id === contractId);
  const [imgIdx, setImgIdx] = useState(0);
  const [termIdx, setTermIdx] = useState(0);
  const [showApplyModal, setShowApplyModal] = useState(false);

  if (!c) {
    return (
      <PageFrame>
        <p style={{ padding: '80px 0', textAlign: 'center', color: 'rgba(0,0,0,0.5)' }}>
          Contract not found.{' '}
          <Link href="/application" style={{ color: '#3B83F6' }}>Back to listings</Link>
        </p>
      </PageFrame>
    );
  }

  const termYears = parseTermYears(c.terms[termIdx]);
  const vehiclePrice = c.principal;
  const amort = computeAmortization(vehiclePrice, c.apr, termYears, c.equityPct);

  const handleApply = () => {
    if (!user) { setSignInOpen(true); return; }
    setShowApplyModal(true);
  };

  return (
    <PageFrame wide>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(0,0,0,0.5)', marginBottom: 28 }}>
        <Link href="/" style={{ cursor: 'pointer' }}>Home</Link>
        <span>/</span>
        <Link href="/application" style={{ cursor: 'pointer' }}>Application</Link>
        <span>/</span>
        <span style={{ color: '#000' }}>{c.vehicle}</span>
      </div>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 56 }}>
        {/* Left: gallery + details */}
        <div>
          {/* Gallery */}
          <div style={{
            aspectRatio: '16/10',
            background: `url(${c.gallery[imgIdx]}) center/cover`,
            borderRadius: 20, overflow: 'hidden',
            position: 'relative', marginBottom: 12,
          }}>
            <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 6 }}>
              <span style={{
                padding: '5px 12px', borderRadius: 999,
                background: c.condition === 'New' ? '#183758' : 'rgba(255,255,255,0.92)',
                color: c.condition === 'New' ? '#fff' : '#183758',
                fontSize: 12, fontWeight: 600,
              }}>{c.condition}</span>
              <span style={{
                padding: '5px 12px', borderRadius: 999,
                background: 'rgba(15,34,54,0.72)', color: '#fff',
                fontSize: 12, fontWeight: 600, backdropFilter: 'blur(6px)',
              }}>{c.galleryLabels[imgIdx]}</span>
            </div>
            <div style={{
              position: 'absolute', bottom: 16, right: 16,
              padding: '6px 12px', borderRadius: 999,
              background: 'rgba(15,34,54,0.72)', color: '#fff',
              fontSize: 12, fontWeight: 600, backdropFilter: 'blur(6px)',
            }}>
              {imgIdx + 1} / {c.gallery.length}
            </div>
            {/* Arrow nav */}
            <button
              onClick={() => setImgIdx((imgIdx - 1 + c.gallery.length) % c.gallery.length)}
              style={{
                position: 'absolute', top: '50%', left: 16, transform: 'translateY(-50%)',
                width: 42, height: 42, borderRadius: '50%',
                background: 'rgba(255,255,255,0.92)', color: '#183758',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(6px)',
              }}
            ><Icon.ChevL size={10}/></button>
            <button
              onClick={() => setImgIdx((imgIdx + 1) % c.gallery.length)}
              style={{
                position: 'absolute', top: '50%', right: 16, transform: 'translateY(-50%)',
                width: 42, height: 42, borderRadius: '50%',
                background: 'rgba(255,255,255,0.92)', color: '#183758',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(6px)',
              }}
            ><Icon.ChevR size={10}/></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {c.gallery.map((src, i) => (
              <button key={i} onClick={() => setImgIdx(i)} style={{
                aspectRatio: '16/10',
                background: `url(${src}) center/cover`,
                borderRadius: 10, cursor: 'pointer',
                border: imgIdx === i ? '2px solid #183758' : '2px solid transparent',
                opacity: imgIdx === i ? 1 : 0.75,
                transition: 'opacity 0.15s',
              }}/>
            ))}
          </div>

          {/* Title + description */}
          <div style={{ marginTop: 36 }}>
            <h1 style={{ margin: '0 0 10px', fontSize: 38, fontWeight: 500, letterSpacing: '-1px', lineHeight: 1.1, color: '#183758' }}>
              {c.vehicle}
            </h1>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', color: 'rgba(0,0,0,0.55)', fontSize: 13.5 }}>
              <span>{c.category}</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
              <span>{c.manufacturer}</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
              <span>{c.year}</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
              <span>{c.transmission}</span>
            </div>

            <p style={{ margin: '28px 0 0', fontSize: 15.5, lineHeight: 1.65, color: 'rgba(0,0,0,0.7)' }}>
              {c.description}
            </p>

            {/* Quick specs */}
            <div style={{ marginTop: 36, padding: '24px 28px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16 }}>
              <h3 style={{ margin: '0 0 18px', fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)' }}>
                Specifications
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px 32px' }}>
                {Object.entries(c.specs).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 8 }}>
                    <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>{k}</span>
                    <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>Capacity</span>
                  <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{c.capacity} seats</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>Fuel</span>
                  <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{c.fuel}</span>
                </div>
                {c.mileage > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.06)', paddingBottom: 8 }}>
                    <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>Mileage</span>
                    <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtNum(c.mileage)} km</span>
                  </div>
                )}
              </div>
            </div>

            {/* Protection callout */}
            <div style={{ marginTop: 24, padding: '20px 24px', borderRadius: 14, background: '#EEF4FF', display: 'flex', gap: 16 }}>
              <span style={{ color: '#3B83F6', flexShrink: 0, marginTop: 2 }}><Icon.Shield size={22}/></span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#183758', marginBottom: 4 }}>Fleets warranty &amp; inspection</div>
                <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.65)', lineHeight: 1.55 }}>
                  All vehicles pass a 120-point inspection by our engineering team. New vehicles include full manufacturer warranty; certified pre-owned includes 12-month Fleets warranty.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: offer card / calculator */}
        <div>
          <div style={{
            position: 'sticky', top: 88,
            background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: 20, overflow: 'hidden',
          }}>
            <div style={{ padding: '28px 28px 24px', background: '#183758', color: '#fff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                    Vehicle price
                  </div>
                  <div className="tabular" style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-1px', marginTop: 4 }}>
                    {fmt$(vehiclePrice)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>
                    Fixed APR
                  </div>
                  <div className="tabular" style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-1px', marginTop: 4 }}>
                    {c.apr}%
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>
                {c.unitsAvailable} unit{c.unitsAvailable !== 1 ? 's' : ''} available · {c.equityPct}% equity required
              </div>
            </div>

            <div style={{ padding: 28 }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.55)' }}>
                Your terms
              </h3>

              {/* Term selector */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Loan term</div>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${c.terms.length}, 1fr)`, gap: 6, padding: 4, background: '#F0F0F0', borderRadius: 10 }}>
                  {c.terms.map((t, i) => (
                    <button key={t} onClick={() => setTermIdx(i)} style={{
                      padding: '9px', borderRadius: 7,
                      fontSize: 13, fontWeight: 600,
                      background: termIdx === i ? '#fff' : 'transparent',
                      color: termIdx === i ? '#183758' : 'rgba(0,0,0,0.5)',
                      boxShadow: termIdx === i ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                      transition: 'all 0.15s',
                    }}>{t}</button>
                  ))}
                </div>
              </div>

              {/* Breakdown rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '18px 0', borderTop: '1px solid rgba(0,0,0,0.06)', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <Row label="Equity required" value={fmt$(amort.equityRequired)} strong/>
                <Row label={`Loan principal (${100 - c.equityPct}%)`} value={fmt$(amort.loanPrincipal)}/>
                <Row label="Interest rate" value={`${c.apr}% APR, fixed`}/>
                <Row label="Number of payments" value={String(amort.numPayments)}/>
              </div>
              <div style={{ padding: '18px 0', display: 'flex', flexDirection: 'column', gap: 14, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <Row label="Monthly payment" value={fmt$(amort.monthlyPayment, 0)} big highlight/>
              </div>
              <div style={{ padding: '18px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Row label="Total interest" value={fmt$(amort.totalInterest)}/>
                <Row label="Total repayment" value={fmt$(amort.totalRepayment)}/>
              </div>

              <Button full variant="primary" size="lg" onClick={handleApply} style={{ marginTop: 24 }}>
                {user ? 'Apply for this contract' : 'Sign in to apply'}
                <Icon.Arrow size={14}/>
              </Button>
              <p style={{ margin: '14px 0 0', fontSize: 11.5, color: 'rgba(0,0,0,0.45)', textAlign: 'center', lineHeight: 1.5 }}>
                Equity deposit only due on approval. Pre-qualification in &lt;24 hrs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Funding stages timeline */}
      <section style={{ marginTop: 96 }}>
        <SectionTitle eyebrow="Next steps" label="What happens after you apply."/>
        <FundingStages/>
      </section>

      {showApplyModal && (
        <ApplyModal c={c} amort={amort} termYears={termYears}
          onClose={() => setShowApplyModal(false)}
          onSubmit={() => {
            setShowApplyModal(false);
            setToast('Application submitted · Moved to Loans → Inactive');
            setTimeout(() => router.push('/loans'), 800);
          }}
        />
      )}
    </PageFrame>
  );
}

interface RowProps {
  label: string;
  value: string;
  strong?: boolean;
  big?: boolean;
  highlight?: boolean;
}

export function Row({ label, value, strong, big, highlight }: RowProps) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13.5, color: 'rgba(0,0,0,0.6)' }}>{label}</span>
      <span className="tabular" style={{
        fontSize: big ? 28 : (strong ? 16 : 14),
        fontWeight: big ? 600 : (strong ? 600 : 500),
        letterSpacing: big ? '-0.5px' : 0,
        color: highlight ? '#183758' : '#000',
      }}>{value}</span>
    </div>
  );
}

function FundingStages() {
  const stages = [
    { title: 'Application',       days: 'Day 0',       body: 'Submit equity deposit and contract selection.' },
    { title: 'Borrower Intake',   days: 'Day 1–3',     body: 'KYC, business verification, route check.' },
    { title: 'Due Diligence',     days: 'Day 3–10',    body: 'Underwriting and risk review by Fleets team.' },
    { title: 'Purchase Order',    days: 'Day 10–14',   body: 'Vehicle procured from manufacturer partner.' },
    { title: 'Funding & Delivery', days: 'Day 14–21', body: 'Funds disbursed, vehicle delivered, you begin operations.' },
  ];
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0,
      border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16, overflow: 'hidden',
    }}>
      {stages.map((s, i) => (
        <div key={i} style={{
          padding: '24px 20px',
          background: '#fff',
          borderRight: i < stages.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none',
          position: 'relative',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: '#183758', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 600,
          }}>{i + 1}</div>
          <div style={{ marginTop: 14, fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px' }}>{s.title}</div>
          <div style={{ marginTop: 4, fontSize: 12, color: '#3B83F6', fontWeight: 500 }}>{s.days}</div>
          <div style={{ marginTop: 10, fontSize: 12.5, color: 'rgba(0,0,0,0.55)', lineHeight: 1.55 }}>{s.body}</div>
        </div>
      ))}
    </div>
  );
}

interface ApplyModalProps {
  c: typeof AVAILABLE_CONTRACTS[0];
  amort: Amortization;
  termYears: number;
  onClose: () => void;
  onSubmit: () => void;
}

function ApplyModal({ c, amort, termYears, onClose, onSubmit }: ApplyModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setLoading(true);
    setTimeout(() => { onSubmit(); }, 900);
  };

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,34,54,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} className="fade-in" style={{
        width: '100%', maxWidth: 520, background: '#fff',
        borderRadius: 22, boxShadow: '0 32px 80px rgba(0,0,0,0.25)',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '28px 32px', background: '#F0F0F0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.55)', marginBottom: 6 }}>
                Confirm application
              </div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.4px' }}>{c.vehicle}</h2>
              <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>
                {termYears}-year term · {c.apr}% fixed APR
              </div>
            </div>
            <button onClick={onClose} style={{ color: 'rgba(0,0,0,0.5)' }}><Icon.Close size={14}/></button>
          </div>
        </div>

        <div style={{ padding: '28px 32px' }}>
          <div style={{ padding: 18, borderRadius: 12, background: '#FCFDFE', border: '1px solid rgba(0,0,0,0.06)' }}>
            <Row label="Equity deposit due on approval" value={fmt$(amort.equityRequired)} strong/>
            <div style={{ height: 10 }}/>
            <Row label="Monthly payment" value={fmt$(amort.monthlyPayment, 0)}/>
            <div style={{ height: 10 }}/>
            <Row label="Total repayment" value={fmt$(amort.totalRepayment)}/>
          </div>

          <label style={{ display: 'flex', gap: 10, marginTop: 22, cursor: 'pointer' }}>
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
              style={{ marginTop: 3, width: 16, height: 16, accentColor: '#183758', cursor: 'pointer' }}/>
            <span style={{ fontSize: 13, lineHeight: 1.55, color: 'rgba(0,0,0,0.65)' }}>
              I confirm that my business is registered and operational, I have the required equity deposit available, and I agree to Fleets&apos; <a href="#" style={{ color: '#3B83F6' }}>Loan Agreement</a> terms.
            </span>
          </label>

          <Button full variant="primary" size="lg" disabled={!agreed || loading} onClick={submit} style={{ marginTop: 24 }}>
            {loading ? 'Submitting…' : 'Submit application'}
            {!loading && <Icon.Arrow size={13}/>}
          </Button>
          <p style={{ margin: '14px 0 0', fontSize: 12, color: 'rgba(0,0,0,0.5)', textAlign: 'center', lineHeight: 1.5 }}>
            You&apos;ll be notified via email when your application moves stages.
          </p>
        </div>
      </div>
    </div>
  );
}
