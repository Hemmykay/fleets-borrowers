'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, PageFrame, SectionTitle } from '@/components/ui/primitives';
import { FAQ_ITEMS } from '@/lib/data';

export function GuidePage() {
  const router = useRouter();
  const [open, setOpen] = useState<number | null>(null);

  const sections = [
    {
      icon: 'Doc' as const,
      title: 'How Fleets Works',
      body: 'Fleets connects African transport operators with vehicle financing backed by real fleet contracts. Browse available vehicles, submit an equity deposit, and repay monthly from route revenue.',
    },
    {
      icon: 'Wallet' as const,
      title: 'Equity & Down Payments',
      body: "Most contracts require 20% equity upfront. First-time borrowers or used vehicles may require 25%. You pay this before funding begins — it's your skin in the game and reduces your loan principal.",
    },
    {
      icon: 'Calendar' as const,
      title: 'Repayment Schedule',
      body: 'Payments are monthly, fixed-rate for the full term (24–60 months). Your schedule is published at funding and never changes. Payments hit your Fleets wallet on the due date.',
    },
    {
      icon: 'Clock' as const,
      title: 'Grace Periods & Late Fees',
      body: "Missing a payment opens a 60-day grace window. Interest accrues at an elevated 25% APR daily. After 30 days you're flagged At Risk; after 60 days the loan moves to Defaulted.",
    },
    {
      icon: 'Shield' as const,
      title: 'Defaults & Auction',
      body: "Defaulted vehicles enter the At Auction state. Fleets will either auction the vehicle or refinance it to another operator to recover the outstanding balance. Once resolved, the loan is marked Completed. If the sale generates a surplus after settling the outstanding principal, accrued interest, and recovery fees, any remaining amount is returned to you.",
    },
    {
      icon: 'Bolt' as const,
      title: 'Early Repayment',
      body: 'Prepay any amount at any time, with no fee. Extra payments reduce principal directly and cut your future interest bill. Use the prepayment tool on your loan detail page to preview savings.',
    },
  ];

  return (
    <PageFrame>
      <div style={{ maxWidth: 720 }}>
        <button
          onClick={() => router.push('/')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(0,0,0,0.5)', marginBottom: 28, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <Icon.ChevL size={12}/> Back to home
        </button>

        <SectionTitle
          eyebrow="Borrower Guide"
          label="Everything you need to know"
        />
        <p style={{ marginTop: 12, marginBottom: 40, fontSize: 15, color: 'rgba(0,0,0,0.6)', lineHeight: 1.6, maxWidth: 560 }}>
          A complete reference for Fleets borrowers — from applying to repaying and beyond.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
          {sections.map((s, i) => {
            const IconComp = Icon[s.icon];
            return (
              <div key={i} style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 14, overflow: 'hidden' }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '18px 22px', background: '#fff', cursor: 'pointer', border: 'none', textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ width: 36, height: 36, borderRadius: 10, background: '#EEF4FF', color: '#3B83F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <IconComp size={16}/>
                    </span>
                    <span style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: '-0.2px' }}>{s.title}</span>
                  </div>
                  <span style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', color: 'rgba(0,0,0,0.4)', display: 'flex' }}>
                    <Icon.ChevDown size={14}/>
                  </span>
                </button>
                {open === i && (
                  <div style={{ padding: '0 22px 20px 22px', fontSize: 14, color: 'rgba(0,0,0,0.65)', lineHeight: 1.65 }}>
                    {s.body}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ borderRadius: 20, background: '#183758', color: '#fff', padding: '36px 40px', marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>FAQ</div>
          <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.4px', marginBottom: 28 }}>Frequently asked questions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '18px 0' }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{item.q}</div>
                <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
