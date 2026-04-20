'use client';
/* Sign-in Modal: email → OTP → wallet connect */
import { useState, useEffect, useRef } from 'react';
import { Icon, Button } from '@/components/ui/primitives';
import { useAuth } from '@/context/AuthContext';

export function SignInModal() {
  const { signInOpen, setSignInOpen, signIn, connectWallet } = useAuth();
  const [step, setStep] = useState(1); // 1:email, 2:otp, 3:wallet
  const [email, setEmail] = useState('seun@shuttlers.africa');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [wallet, setWallet] = useState<{ type: string; address: string } | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (signInOpen) { setStep(1); setOtp(['', '', '', '', '', '']); setWallet(null); }
  }, [signInOpen]);

  if (!signInOpen) return null;

  const onClose = () => setSignInOpen(false);

  const submitEmail = () => { if (email.includes('@')) setStep(2); };

  const handleOtp = (i: number, v: string) => {
    if (v.length > 1) v = v.slice(-1);
    if (!/^\d*$/.test(v)) return;
    const next = [...otp]; next[i] = v; setOtp(next);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
    if (next.every(d => d) && next.join('').length === 6) {
      setTimeout(() => setStep(3), 400);
    }
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }
  };

  const connect = (type: string) => {
    setWallet({ type, address: '5gth...9abc' });
    setTimeout(() => {
      signIn(email, { walletConnected: true });
    }, 600);
  };

  const skipWallet = () => {
    signIn(email);
  };

  const wallets = [
    {
      id: 'phantom',
      name: 'Phantom',
      sub: 'Solana · Most popular',
      logo: (
        <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" width={36} height={36} style={{ borderRadius: 10 }}>
          <rect width="128" height="128" rx="26" fill="#AB9FF2"/>
          <path d="M110.584 64.9142H99.142C99.142 41.7651 80.5923 23 57.7266 23C35.1029 23 16.6924 41.4385 16.4158 64.0468C16.1313 87.4382 35.7234 107 58.8445 107H62.2378C83.5565 107 110.584 89.3316 110.584 64.9142Z" fill="white"/>
          <path d="M75.1072 75.2108C72.1761 75.2108 69.7983 72.8122 69.7983 69.8555C69.7983 66.8988 72.1761 64.5002 75.1072 64.5002C78.0383 64.5002 80.4161 66.8988 80.4161 69.8555C80.4161 72.8122 78.0383 75.2108 75.1072 75.2108Z" fill="#AB9FF2"/>
          <path d="M90.2379 75.2108C87.3068 75.2108 84.929 72.8122 84.929 69.8555C84.929 66.8988 87.3068 64.5002 90.2379 64.5002C93.169 64.5002 95.5468 66.8988 95.5468 69.8555C95.5468 72.8122 93.169 75.2108 90.2379 75.2108Z" fill="#AB9FF2"/>
        </svg>
      ),
    },
    {
      id: 'solflare',
      name: 'Solflare',
      sub: 'Solana · Web & mobile',
      logo: (
        <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" width={36} height={36} style={{ borderRadius: 10 }}>
          <rect width="128" height="128" rx="26" fill="#FC7227"/>
          <path d="M87.5 40C87.5 40 79 52 64 52C49 52 40.5 40 40.5 40C40.5 40 32 60 44 76C50.5 84.5 57 88 64 88C71 88 77.5 84.5 84 76C96 60 87.5 40 87.5 40Z" fill="white" fillOpacity="0.9"/>
        </svg>
      ),
    },
    {
      id: 'backpack',
      name: 'Backpack',
      sub: 'Solana · xNFT-ready',
      logo: (
        <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" width={36} height={36} style={{ borderRadius: 10 }}>
          <rect width="128" height="128" rx="26" fill="#E33B3B"/>
          <path d="M82 52H46C43.8 52 42 53.8 42 56V86C42 88.2 43.8 90 46 90H82C84.2 90 86 88.2 86 86V56C86 53.8 84.2 52 82 52Z" fill="white"/>
          <path d="M55 52V48C55 44.7 57.7 42 61 42H67C70.3 42 73 44.7 73 48V52" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          <path d="M55 68H73" stroke="#E33B3B" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,34,54,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} className="fade-in" style={{
        width: '100%', maxWidth: 460,
        background: '#fff', borderRadius: 22,
        boxShadow: '0 32px 80px rgba(0,0,0,0.24)',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '28px 32px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/assets/logo.svg" alt="Fleets" style={{ height: 22 }}/>
          </div>
          <button onClick={onClose} style={{ color: 'rgba(0,0,0,0.5)', padding: 4 }}>
            <Icon.Close size={14}/>
          </button>
        </div>

        <div style={{ padding: '8px 32px 32px' }}>
          {/* Step indicator */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
            {[1, 2, 3].map(n => (
              <div key={n} style={{
                flex: 1, height: 3, borderRadius: 2,
                background: step >= n ? '#183758' : '#E5E5E5',
                transition: 'background 0.3s',
              }}/>
            ))}
          </div>

          {step === 1 && (
            <div key="s1" className="fade-in">
              <h2 style={{ margin: '0 0 8px', fontSize: 26, fontWeight: 600, letterSpacing: '-0.6px' }}>Welcome to Fleets</h2>
              <p style={{ margin: '0 0 28px', color: 'rgba(0,0,0,0.55)', fontSize: 14 }}>
                Enter your work email to continue. We&apos;ll send a 6-digit code to verify.
              </p>
              <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitEmail()}
                autoFocus
                style={{
                  width: '100%', marginTop: 8, padding: '13px 14px',
                  fontSize: 14, border: '1px solid rgba(0,0,0,0.14)', borderRadius: 10,
                  outline: 'none', boxSizing: 'border-box',
                }}/>
              <Button full variant="primary" size="lg" onClick={submitEmail} style={{ marginTop: 24 }}>
                Send code
              </Button>
              <p style={{ margin: '20px 0 0', fontSize: 11.5, color: 'rgba(0,0,0,0.4)', lineHeight: 1.55, textAlign: 'center' }}>
                By signing in, you agree to our Terms of Service and acknowledge the Privacy Policy.
              </p>
            </div>
          )}

          {step === 2 && (
            <div key="s2" className="fade-in">
              <h2 style={{ margin: '0 0 8px', fontSize: 26, fontWeight: 600, letterSpacing: '-0.6px' }}>Check your email</h2>
              <p style={{ margin: '0 0 24px', color: 'rgba(0,0,0,0.55)', fontSize: 14 }}>
                We sent a 6-digit code to <strong style={{ color: '#000' }}>{email}</strong>. Try <code style={{ background: '#F0F0F0', padding: '2px 6px', borderRadius: 4, fontSize: 12 }}>123456</code>.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between' }}>
                {otp.map((d, i) => (
                  <input key={i}
                    ref={el => { otpRefs.current[i] = el; }}
                    value={d}
                    onChange={e => handleOtp(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    maxLength={1}
                    autoFocus={i === 0}
                    inputMode="numeric"
                    style={{
                      width: 50, height: 56, textAlign: 'center',
                      fontSize: 22, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
                      border: '1.5px solid rgba(0,0,0,0.14)',
                      borderRadius: 10, outline: 'none',
                      borderColor: d ? '#183758' : 'rgba(0,0,0,0.14)',
                      transition: 'border-color 0.15s',
                    }}/>
                ))}
              </div>
              <button onClick={() => setStep(1)}
                style={{ marginTop: 24, fontSize: 13, color: 'rgba(0,0,0,0.55)', fontWeight: 500 }}>
                ← Back to email
              </button>
            </div>
          )}

          {step === 3 && (
            <div key="s3" className="fade-in">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: '#ECFDF5', color: '#10B981',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon.Check size={24}/>
                </div>
              </div>
              <h2 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 600, letterSpacing: '-0.5px', textAlign: 'center' }}>
                {wallet ? 'Wallet connected' : 'Connect a wallet'}
              </h2>
              <p style={{ margin: '0 0 24px', color: 'rgba(0,0,0,0.55)', fontSize: 14, textAlign: 'center' }}>
                {wallet
                  ? `Connected as ${wallet.address}. Signing you in...`
                  : 'Required to receive funding and make on-chain repayments. You can also skip and add this later from your profile.'}
              </p>
              {!wallet && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {wallets.map(w => (
                    <button key={w.id} onClick={() => connect(w.id)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        padding: '12px 14px', borderRadius: 12,
                        border: '1px solid rgba(0,0,0,0.1)',
                        background: '#fff',
                        transition: 'background 0.15s, border-color 0.15s',
                        textAlign: 'left',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#F5F5F5'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.18)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)'; }}
                    >
                      {w.logo}
                      <span style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{w.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.5)' }}>{w.sub}</div>
                      </span>
                      <Icon.ChevR size={8}/>
                    </button>
                  ))}
                  <button onClick={skipWallet}
                    style={{ marginTop: 4, padding: '10px', fontSize: 13, fontWeight: 500, color: 'rgba(0,0,0,0.5)' }}>
                    Skip for now
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
