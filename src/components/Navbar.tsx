'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Icon, Button } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, signOut, connectWallet, setSignInOpen } = useAuth();
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const open = () => { if (timer.current) clearTimeout(timer.current); setResourcesOpen(true); };
  const close = () => { timer.current = setTimeout(() => setResourcesOpen(false), 300); };

  // Close profile dropdown on outside click
  useEffect(() => {
    if (!profileOpen) return;
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [profileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const linkStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 14px', borderRadius: 8,
    fontSize: 13.5, fontWeight: active ? 600 : 500,
    color: active ? '#000' : 'rgba(0,0,0,0.5)',
    cursor: 'pointer', transition: 'color 0.15s',
  });

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 40,
      background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.06)',
    }}>
      <div style={{
        maxWidth: 1440, margin: '0 auto',
        padding: '0 24px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Link href="/" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/assets/logo.svg" alt="Fleets" style={{ height: 32 }}/>
        </Link>

        <div className="nav-links" style={{
          display: 'flex', alignItems: 'center', gap: 4,
          background: '#f0f0f0', padding: '6px 8px', borderRadius: 13,
        }}>
          <Link href="/" style={linkStyle(isActive('/') && pathname === '/')}>Home</Link>
          <Link href="/application" style={linkStyle(isActive('/application') || isActive('/apply'))}>Application</Link>
          <span
            style={{ ...linkStyle(isActive('/loans')),
                     opacity: user ? 1 : 0.35, cursor: user ? 'pointer' : 'not-allowed' }}
            onClick={() => user && router.push('/loans')}
            title={!user ? 'Sign in to view your loans' : ''}
          >
            Loans
          </span>

          <div onMouseEnter={open} onMouseLeave={close} style={{ position: 'relative' }}>
            <div style={{ ...linkStyle(false), display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              Resources
              <Icon.ChevDown size={8}/>
            </div>
            {resourcesOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 50,
                width: 280, padding: 8, borderRadius: 18,
                background: '#fff', border: '1px solid rgba(0,0,0,0.07)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }}>
                <a href="https://usefleetsgmailcom.mintlify.app/" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', gap: 12, padding: 10, borderRadius: 12, cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f5')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#183758' }}>
                    <Icon.Doc size={18}/>
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600 }}>Documentation</span>
                    <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)' }}>Protocol &amp; contract specs</span>
                  </span>
                </a>
                <div onClick={() => { router.push('/guide'); setResourcesOpen(false); }}
                  style={{ display: 'flex', gap: 12, padding: 10, borderRadius: 12, cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f5')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#183758' }}>
                    <Icon.Shield size={18}/>
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600 }}>Borrower Guide</span>
                    <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)' }}>How financing works</span>
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 12, padding: 10, borderRadius: 12, opacity: 0.4, cursor: 'not-allowed' }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#183758' }}>
                    <Icon.Doc size={18}/>
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      Blog
                      <span style={{ fontSize: 10, background: 'rgba(0,0,0,0.1)', padding: '2px 7px', borderRadius: 999, color: 'rgba(0,0,0,0.5)' }}>Soon</span>
                    </span>
                    <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)' }}>Updates and insights</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Mobile hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(v => !v)}
            style={{ display: 'none', padding: 8, borderRadius: 8, background: '#F0F0F0' }}
            aria-label="Menu"
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M1 1h16M1 7h16M1 13h16" stroke="#183758" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>

          {!user ? (
            <Button variant="primary" size="md" onClick={() => setSignInOpen(true)}>Sign in</Button>
          ) : (
            <div ref={profileRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setProfileOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 9,
                  padding: '6px 12px 6px 6px', borderRadius: 10,
                  border: `1px solid ${profileOpen ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.1)'}`,
                  background: profileOpen ? '#F5F5F5' : '#fff',
                  transition: 'background 0.15s, border-color 0.15s',
                }}
              >
                <span style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: '#183758', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 600,
                }}>{user.avatar}</span>
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{user.company.split(' ')[0]}</span>
                <span style={{ transform: profileOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', display: 'flex' }}>
                  <Icon.ChevDown size={8}/>
                </span>
              </button>
              {profileOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0, zIndex: 50,
                  width: 240, borderRadius: 16,
                  background: '#fff', border: '1px solid rgba(0,0,0,0.07)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)', overflow: 'hidden',
                }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{user.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)' }}>{user.email}</div>
                  </div>
                  <div onClick={() => { router.push('/profile'); setProfileOpen(false); }}
                    style={{ padding: '11px 16px', fontSize: 13.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f5')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <Icon.User size={14}/> Profile
                  </div>
                  {!user.walletConnected && (
                    <div onClick={() => { connectWallet(); setProfileOpen(false); }}
                      style={{ padding: '11px 16px', fontSize: 13.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, color: '#3B83F6' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#EEF4FF')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <Icon.Wallet size={14}/> Connect Wallet
                    </div>
                  )}
                  {user.walletConnected && (
                    <div style={{ padding: '11px 16px', fontSize: 12, color: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Icon.Wallet size={14}/> {user.walletShort}
                    </div>
                  )}
                  <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '0 12px' }}/>
                  <div onClick={() => { signOut(); setProfileOpen(false); router.push('/'); }}
                    style={{ padding: '11px 16px', fontSize: 13.5, fontWeight: 500, color: '#EF4444', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FEF2F2')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    Sign out
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: 64, left: 0, right: 0, zIndex: 49,
          background: '#fff', borderBottom: '1px solid rgba(0,0,0,0.08)',
          padding: '12px 24px 20px', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {[
            { label: 'Home', href: '/' },
            { label: 'Application', href: '/application' },
            { label: 'My Loans', href: '/loans', requiresAuth: true },
            { label: 'Profile', href: '/profile', requiresAuth: true },
            { label: 'Borrower Guide', href: '/guide' },
          ].map(item => (
            <div key={item.href}
              onClick={() => {
                if (item.requiresAuth && !user) { setSignInOpen(true); }
                else { router.push(item.href); }
                setMenuOpen(false);
              }}
              style={{
                padding: '12px 14px', borderRadius: 10, fontSize: 15, fontWeight: 500,
                color: pathname === item.href ? '#183758' : '#000',
                background: pathname === item.href ? '#F0F0F0' : 'transparent',
                cursor: 'pointer', opacity: item.requiresAuth && !user ? 0.4 : 1,
              }}
            >
              {item.label}
            </div>
          ))}
          {!user ? (
            <Button variant="primary" full onClick={() => { setSignInOpen(true); setMenuOpen(false); }} style={{ marginTop: 8 }}>
              Sign in
            </Button>
          ) : (
            <button
              onClick={() => { signOut(); setMenuOpen(false); router.push('/'); }}
              style={{ padding: '12px 14px', borderRadius: 10, fontSize: 15, fontWeight: 500, color: '#EF4444', textAlign: 'left', marginTop: 4 }}
            >
              Sign out
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
