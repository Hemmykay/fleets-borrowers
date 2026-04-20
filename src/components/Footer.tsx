'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/primitives';

export function Footer() {
  const router = useRouter();

  const cols = [
    { title: 'Product', links: [
      { label: 'Home', to: '/' },
      { label: 'Application', to: '/application' },
      { label: 'My Loans', to: '/loans' },
      { label: 'Profile', to: '/profile' },
    ]},
    { title: 'Resources', links: [
      { label: 'Documentation', ext: 'https://usefleetsgmailcom.mintlify.app/' },
      { label: 'Borrower Guide', to: '/guide' },
      { label: 'Blog', disabled: true },
      { label: 'FAQ', to: '/' },
    ]},
    { title: 'Company', links: [
      { label: 'About', disabled: true },
      { label: 'Careers', disabled: true },
      { label: 'Contact', disabled: true },
      { label: 'Press', disabled: true },
    ]},
    { title: 'Legal', links: [
      { label: 'Terms of Service', disabled: true },
      { label: 'Privacy Policy', disabled: true },
      { label: 'Cookie Policy', disabled: true },
    ]},
  ];

  return (
    <footer className="footer-grid-wrapper" style={{ background: '#0F2236', color: '#fff', padding: '72px 0 32px', marginTop: 80 }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 56px' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(4, 1fr)', gap: 48, marginBottom: 56 }}>
          {/* Logo column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <img src="/assets/logo-light.svg" alt="Fleets" style={{ height: 28 }}/>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.6)', maxWidth: 320 }}>
              Asset-backed loans for African transport operators. Raise capital, scale your fleet, power urban mobility.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              {['X', 'in', 'gh'].map(s => (
                <a key={s} href="#" style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)',
                }}>{s}</a>
              ))}
            </div>
            <a href="#" onClick={e => e.preventDefault()} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginTop: 24, padding: '10px 16px', borderRadius: 10,
              background: 'rgba(59,131,246,0.15)', color: '#7FB1FF',
              fontSize: 13, fontWeight: 600,
            }}>
              <Icon.Bolt size={12}/> Fleets Investor Portal
              <Icon.Arrow size={12}/>
            </a>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <h4 style={{ margin: '0 0 18px', fontSize: 12, fontWeight: 600, letterSpacing: '0.6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {col.links.map(l => (
                  <li key={l.label}>
                    {'ext' in l && l.ext ? (
                      <a href={l.ext} target="_blank" rel="noopener noreferrer"
                         style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.75)' }}>
                        {l.label}
                      </a>
                    ) : ('disabled' in l && l.disabled) ? (
                      <span style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.35)', cursor: 'not-allowed' }}>{l.label}</span>
                    ) : (
                      <Link href={('to' in l && l.to) ? l.to : '/'}
                         style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.75)', cursor: 'pointer' }}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 12.5, color: 'rgba(255,255,255,0.45)',
        }}>
          <span>© 2026 Fleets Africa Ltd. All rights reserved.</span>
          <span>Built in Lagos, for the continent.</span>
        </div>
      </div>
    </footer>
  );
}
