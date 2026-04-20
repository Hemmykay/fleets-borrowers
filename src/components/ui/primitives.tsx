'use client';
/* Primitives — small shared components */
import { useState, useEffect, ReactNode, CSSProperties } from 'react';
import { INACTIVE_STATUS_STYLE } from '@/lib/data';

/* ─── Icons ─────────────────────────────────────────────── */
interface IconProps { size?: number; style?: CSSProperties; }

export const Icon = {
  Check:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M2 7.5l3.5 3.5L12 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Close:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  ChevL:    (p: IconProps) => <svg width={p.size||10} height={(p.size||10)*1.8} viewBox="0 0 10 18" fill="none"><path d="M8 1L2 9l6 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  ChevR:    (p: IconProps) => <svg width={p.size||10} height={(p.size||10)*1.8} viewBox="0 0 10 18" fill="none"><path d="M2 1l6 8-6 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  ChevDown: (p: IconProps) => <svg width={p.size||10} height={(p.size||10)*0.6} viewBox="0 0 10 6" fill="none" style={p.style}><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Search:   (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.3"/><path d="M9.5 9.5l3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Ext:      (p: IconProps) => <svg width={p.size||11} height={p.size||11} viewBox="0 0 11 11" fill="none"><path d="M4 1h6v6M10 1L4.5 6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><path d="M9 6.5V10H1V2h3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Arrow:    (p: IconProps) => <svg width={p.size||12} height={p.size||12} viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Seats:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M4 12V7c0-1 .5-2 1.5-2h3C9.5 5 10 6 10 7v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><circle cx="7" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Box:      (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3.5" width="11" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M4 3.5V2.5a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Calendar: (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3" width="11" height="9.5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M1.5 6h11M4 1.5v3M10 1.5v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Wallet:   (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M9.5 7.5h1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M1.5 5.5h11" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Mail:     (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M2 4l5 4 5-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Shield:   (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M7 1l5 2v4c0 3-2.5 5-5 6-2.5-1-5-3-5-6V3l5-2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M5 7l1.5 1.5L9.5 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Doc:      (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M3 1.5h5l3 3v8H3v-11z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M8 1.5v3h3" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Truck:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><rect x="1" y="4" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M9 6h3l1 2v2H9" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><circle cx="4" cy="11" r="1.3" stroke="currentColor" strokeWidth="1.3"/><circle cx="11" cy="11" r="1.3" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Clock:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 4v3.3L9 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Bolt:     (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M8 1L2 8h4l-1 5 6-7H7l1-5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Plus:     (p: IconProps) => <svg width={p.size||12} height={p.size||12} viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  User:     (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M2 12c0-2.5 2.3-4 5-4s5 1.5 5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Filter:   (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M1.5 3h11L9 7.5V12l-4-1.5V7.5L1.5 3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Gavel:    (p: IconProps) => <svg width={p.size||14} height={p.size||14} viewBox="0 0 14 14" fill="none"><path d="M2 10l4-4M5 7l3-3M7 5l3-3M9 7l3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><path d="M1 13h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
};

/* ─── Primary button ────────────────────────────────────── */
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
}

export function Button({ children, variant = 'primary', size = 'md', full = false, onClick, disabled, style, ...rest }: ButtonProps) {
  const base = ({
    primary:   { bg: '#183758', color: '#fff', hover: '#1e4a74' },
    secondary: { bg: '#fff', color: '#000', border: '1px solid rgba(0,0,0,0.1)', hover: '#f5f5f5' },
    ghost:     { bg: 'transparent', color: '#183758', hover: 'rgba(24,55,88,0.06)' },
    danger:    { bg: '#EF4444', color: '#fff', hover: '#DC2626' },
    success:   { bg: '#10B981', color: '#fff', hover: '#059669' },
  } as Record<string, { bg: string; color: string; border?: string; hover?: string }>)[variant] || { bg: '#183758', color: '#fff' };

  const pads = ({ sm: '8px 14px', md: '11px 20px', lg: '15px 28px' } as Record<string, string>)[size];
  const fsize = ({ sm: 13, md: 13.5, lg: 15 } as Record<string, number>)[size];

  const [hover, setHover] = useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: disabled ? (base.bg === '#183758' ? 'rgba(24,55,88,0.4)' : '#E5E5E5') : (hover && base.hover ? base.hover : base.bg),
        color: base.color,
        border: base.border || 'none',
        padding: pads,
        borderRadius: 10,
        fontSize: fsize,
        fontWeight: 600,
        letterSpacing: '-0.1px',
        width: full ? '100%' : 'auto',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        ...style,
      }}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

/* ─── Page frame ────────────────────────────────────────── */
interface PageFrameProps { children: ReactNode; wide?: boolean; }

export function PageFrame({ children, wide = false }: PageFrameProps) {
  return (
    <div className="page-container" style={{
      maxWidth: wide ? 1440 : 1280,
      margin: '0 auto',
      padding: '32px 56px 80px',
    }}>
      {children}
    </div>
  );
}

/* ─── Section title ─────────────────────────────────────── */
interface SectionTitleProps {
  label: string;
  eyebrow?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

export function SectionTitle({ label, eyebrow, align = 'left', light = false }: SectionTitleProps) {
  return (
    <div style={{ textAlign: align, marginBottom: 40 }}>
      {eyebrow && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 12px', borderRadius: 999,
          background: light ? 'rgba(255,255,255,0.12)' : 'rgba(59,131,246,0.12)',
          color: light ? 'rgba(255,255,255,0.85)' : '#3B83F6',
          fontSize: 12, fontWeight: 600, letterSpacing: '0.3px',
          textTransform: 'uppercase', marginBottom: 16,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: light ? '#fff' : '#3B83F6' }}/>
          {eyebrow}
        </div>
      )}
      <h2 style={{
        margin: 0,
        fontSize: 52, fontWeight: 500, lineHeight: 1.05, letterSpacing: '-1.6px',
        color: light ? '#fff' : '#183758',
      }}>
        {label}
      </h2>
    </div>
  );
}

/* ─── Status pill ───────────────────────────────────────── */
interface StatusPillProps { status: string; completionRoute?: string; }

export function StatusPill({ status, completionRoute }: StatusPillProps) {
  const key = (status === 'Completed' && completionRoute === 'auction-absorbed') ? 'Completed-auction' : status;
  const s = INACTIVE_STATUS_STYLE[key] || INACTIVE_STATUS_STYLE[status] || INACTIVE_STATUS_STYLE['Pending'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: s.bg, color: s.text,
      fontSize: 12, fontWeight: 600,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot }}/>
      {s.label}
    </span>
  );
}

/* ─── Toast ─────────────────────────────────────────────── */
interface ToastProps { msg: string; onDone: () => void; }

export function Toast({ msg, onDone }: ToastProps) {
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [msg]);
  if (!msg) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)',
      background: '#183758', color: '#fff', padding: '12px 20px',
      borderRadius: 999, fontSize: 13, fontWeight: 500,
      boxShadow: '0 12px 32px rgba(0,0,0,0.18)', zIndex: 200,
    }}>
      {msg}
    </div>
  );
}

/* ─── Token pill (USDC-like) ────────────────────────────── */
interface TokenPillProps { label?: string; color?: string; }

export function TokenPill({ label = 'USDC', color = '#3B83F6' }: TokenPillProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 12px 4px 4px', borderRadius: 999,
      background: 'rgba(59,131,246,0.15)',
    }}>
      <span style={{
        width: 22, height: 22, borderRadius: '50%', background: color,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: 10, fontWeight: 700,
      }}>$</span>
      <span style={{ fontSize: 13.5, fontWeight: 500, color: 'rgba(0,0,0,0.75)' }}>{label}</span>
    </span>
  );
}
