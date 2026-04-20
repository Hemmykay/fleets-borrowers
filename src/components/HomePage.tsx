'use client';
/* Home / Landing page */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, SectionTitle } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';
import { AVAILABLE_CONTRACTS, FAQ_ITEMS, BUS_IMG, fmt$ } from '@/lib/data';

export function HomePage() {
  const router = useRouter();
  const { user, setSignInOpen } = useAuth();

  return (
    <div>
      <HomeHero/>
      <HomeMarquee/>
      <HomeHowItWorks/>
      <HomeContractShowcase/>
      <HomeTestimonial/>
      <HomeFAQ/>
      <HomeCTA/>
    </div>
  );
}

function HomeHero() {
  const router = useRouter();
  const { user, setSignInOpen } = useAuth();
  return (
    <section style={{
      position: 'relative',
      padding: '120px 56px 140px',
      color: '#fff',
      background: `linear-gradient(180deg, rgba(15,34,54,0.65) 0%, rgba(15,34,54,0.85) 70%, #0F2236 100%), url(${BUS_IMG.hero})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          padding: '6px 6px 6px 14px', borderRadius: 999,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.14)',
          fontSize: 12.5, fontWeight: 500,
          backdropFilter: 'blur(8px)',
          marginBottom: 32,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981' }}/>
          $14.2M funded · 286 vehicles financed
          <span style={{ padding: '3px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.15)', fontSize: 11, fontWeight: 600 }}>
            Live
          </span>
        </div>

        <h1 style={{
          margin: 0, maxWidth: 900,
          fontSize: 84, fontWeight: 500,
          lineHeight: 0.98, letterSpacing: '-2.8px',
        }}>
          Finance your next vehicle.<br/>
          <span style={{ color: 'rgba(255,255,255,0.55)', fontStyle: 'italic' }}>Scale your fleet.</span>
        </h1>

        <p style={{
          margin: '32px 0 0', maxWidth: 560,
          fontSize: 17, lineHeight: 1.55,
          color: 'rgba(255,255,255,0.75)',
        }}>
          Fleets connects African transport operators with global capital. Asset-backed loans, fixed rates, on-chain transparency — funded in weeks, not months.
        </p>

        <div style={{ display: 'flex', gap: 12, marginTop: 44 }}>
          <Button variant="primary" size="lg" onClick={() => router.push('/application')}
                  style={{ background: '#fff', color: '#183758' }}>
            Browse available contracts
            <Icon.Arrow size={14}/>
          </Button>
          <Button variant="ghost" size="lg"
                  onClick={() => user ? router.push('/loans') : setSignInOpen(true)}
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.18)' }}>
            {user ? 'Go to my loans' : 'Sign in'}
          </Button>
        </div>

        {/* Hero stats strip */}
        <div className="stats-grid" style={{
          marginTop: 96,
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48,
          paddingTop: 36, borderTop: '1px solid rgba(255,255,255,0.12)',
        }}>
          {[
            { big: '286',   sub: 'Vehicles financed',    detail: 'Across 7 African markets' },
            { big: '13%',   sub: 'Average APR',           detail: '2pts below bank financing' },
            { big: '94%',   sub: 'On-time repayment',    detail: 'Across active portfolio' },
            { big: '2-3wk', sub: 'Average time to fund', detail: 'From application to disbursement' },
          ].map(s => (
            <div key={s.sub}>
              <div className="tabular" style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-1.2px', lineHeight: 1 }}>{s.big}</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 10, color: 'rgba(255,255,255,0.85)' }}>{s.sub}</div>
              <div style={{ fontSize: 12.5, marginTop: 3, color: 'rgba(255,255,255,0.45)' }}>{s.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeMarquee() {
  const logos = [
    'SHUTTLERS', 'PRIMERO', 'TREEPZ', 'PLENTYWAKA', 'DANFOX',
    'LAGOS BRT', 'RIDE-IT', 'ZIPLINE', 'TRANSPOCARE', 'MOVEMENT',
  ];
  const dup = [...logos, ...logos];
  return (
    <section style={{
      background: '#F0F0F0',
      padding: '36px 0',
      borderBottom: '1px solid rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 56px 16px' }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, letterSpacing: '0.6px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.45)', textAlign: 'center' }}>
          Trusted by leading operators across the continent
        </p>
      </div>
      <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
        <div className="marquee-track" style={{ display: 'flex', gap: 64, width: 'max-content' }}>
          {dup.map((name, i) => (
            <div key={i} style={{
              fontSize: 20, fontWeight: 600, letterSpacing: '1.2px',
              color: 'rgba(0,0,0,0.35)', whiteSpace: 'nowrap',
              padding: '16px 0',
            }}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeHowItWorks() {
  const steps = [
    { n: '01', title: 'Apply for a contract', body: 'Browse available vehicles, pick your term, and submit your application with equity deposit. Pre-qualification in minutes.', icon: 'Doc' as const },
    { n: '02', title: 'Pass due diligence',   body: 'Our team verifies your operational history, routes, and KYC. Approval typically takes 5–7 business days.', icon: 'Shield' as const },
    { n: '03', title: 'Receive funding',      body: "Vehicle is purchased via Fleets' partner network. You take delivery and begin operations immediately.", icon: 'Truck' as const },
    { n: '04', title: 'Repay on-chain',       body: 'Fixed monthly repayments in USDC. Every payment is recorded transparently. Early payoff incurs no fee.', icon: 'Bolt' as const },
  ];
  return (
    <section style={{ padding: '120px 56px', background: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle
          eyebrow="How it works"
          label="Capital where operators need it."
        />
        <div className="four-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 56 }}>
          {steps.map(s => {
            const IconComp = Icon[s.icon];
            return (
              <div key={s.n} style={{
                padding: 28, borderRadius: 20,
                background: '#fff', border: '1px solid rgba(0,0,0,0.08)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column', gap: 16,
                minHeight: 240,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: '#183758', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <IconComp size={20}/>
                  </span>
                  <span style={{ fontSize: 32, fontWeight: 500, color: 'rgba(0,0,0,0.12)', letterSpacing: '-1px' }}>{s.n}</span>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <h3 style={{ margin: '0 0 10px', fontSize: 19, fontWeight: 600, letterSpacing: '-0.3px' }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'rgba(0,0,0,0.6)' }}>{s.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomeContractShowcase() {
  const router = useRouter();
  const featured = AVAILABLE_CONTRACTS.filter(c => c.featured).slice(0, 3);
  return (
    <section style={{ padding: '80px 56px 120px', background: '#F0F0F0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
          <SectionTitle
            eyebrow="Featured contracts"
            label="Available this cycle."
          />
          <button onClick={() => router.push('/application')} style={{
            padding: '11px 20px', borderRadius: 10,
            background: '#183758', color: '#fff',
            fontSize: 13.5, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', gap: 8,
            marginBottom: 40,
          }}>
            View all {AVAILABLE_CONTRACTS.length} contracts <Icon.Arrow size={12}/>
          </button>
        </div>

        <div className="contract-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {featured.map(c => (
            <div key={c.id} onClick={() => router.push('/apply/' + c.id)}
              style={{
                background: '#fff', borderRadius: 20, overflow: 'hidden',
                cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.04)'; }}
            >
              <div style={{ aspectRatio: '16/10', background: `url(${c.image}) center/cover`, position: 'relative' }}>
                <span style={{
                  position: 'absolute', top: 14, left: 14,
                  padding: '4px 10px', borderRadius: 999,
                  background: 'rgba(255,255,255,0.92)',
                  fontSize: 11.5, fontWeight: 600, color: '#183758',
                  backdropFilter: 'blur(6px)',
                }}>{c.condition}</span>
              </div>
              <div style={{ padding: 22 }}>
                <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px' }}>{c.vehicle}</h3>
                <p style={{ margin: '0 0 16px', fontSize: 13, color: 'rgba(0,0,0,0.5)' }}>{c.category} · {c.capacity} seats</p>

                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.45)', fontWeight: 500, letterSpacing: '0.3px', textTransform: 'uppercase' }}>From</div>
                    <div className="tabular" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>{fmt$(c.principal)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.45)', fontWeight: 500, letterSpacing: '0.3px', textTransform: 'uppercase' }}>APR</div>
                    <div className="tabular" style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color: '#183758' }}>{c.apr}%</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeTestimonial() {
  return (
    <section style={{ padding: '120px 56px', background: '#183758', color: '#fff' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 12px', borderRadius: 999,
          background: 'rgba(255,255,255,0.12)',
          fontSize: 12, fontWeight: 600, letterSpacing: '0.3px',
          textTransform: 'uppercase', marginBottom: 32,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }}/>
          Operator story
        </div>
        <p style={{
          margin: 0,
          fontSize: 40, fontWeight: 500, lineHeight: 1.2, letterSpacing: '-1px',
          color: 'rgba(255,255,255,0.95)',
        }}>
          &ldquo;We financed three Coasters in four months through Fleets. The process was fast, the rates were fair, and the on-chain ledger meant we never had a single dispute with our financier. This is how lending should work.&rdquo;
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 40 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: '#3B83F6', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 600,
          }}>AO</div>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 600 }}>Adaeze Okonkwo</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>COO, Shuttlers Africa</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeFAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section id="faq" style={{ padding: '120px 56px', background: '#fff' }}>
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <SectionTitle eyebrow="FAQ" label="Everything you need to know." align="center"/>
        <div style={{ marginTop: 56 }}>
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} style={{ borderTop: i === 0 ? '1px solid rgba(0,0,0,0.08)' : 'none', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
                <button onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  style={{ width: '100%', padding: '24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                  <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.2px' }}>{item.q}</span>
                  <span style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: isOpen ? '#183758' : '#F0F0F0',
                    color: isOpen ? '#fff' : '#183758',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    flexShrink: 0,
                  }}>
                    <Icon.Plus size={14}/>
                  </span>
                </button>
                {isOpen && (
                  <div className="fade-in" style={{ padding: '0 0 28px', paddingRight: 54 }}>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(0,0,0,0.65)' }}>
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HomeCTA() {
  const router = useRouter();
  const { user, setSignInOpen } = useAuth();
  return (
    <section style={{ padding: '80px 56px 0' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        borderRadius: 28, padding: '80px 64px',
        background: 'linear-gradient(135deg, #183758 0%, #0F2236 100%)',
        color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,131,246,0.3) 0%, transparent 70%)',
        }}/>
        <div style={{ position: 'relative', maxWidth: 620 }}>
          <h2 style={{ margin: 0, fontSize: 52, fontWeight: 500, lineHeight: 1.05, letterSpacing: '-1.4px' }}>
            Start your application today.
          </h2>
          <p style={{ margin: '20px 0 0', fontSize: 17, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)' }}>
            Pre-qualify in minutes. No credit checks, no paperwork until you&apos;re matched with a contract.
          </p>
        </div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button variant="primary" size="lg" onClick={() => router.push('/application')}
                  style={{ background: '#fff', color: '#183758', whiteSpace: 'nowrap' }}>
            Browse contracts <Icon.Arrow size={14}/>
          </Button>
          {!user && (
            <Button variant="ghost" size="lg" onClick={() => setSignInOpen(true)}
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', whiteSpace: 'nowrap' }}>
              Sign in to your account
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
