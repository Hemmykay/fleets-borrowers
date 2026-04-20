'use client';
/* Application listing — all available contracts */
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, PageFrame } from '@/components/ui/primitives';
import { AVAILABLE_CONTRACTS, fmt$ } from '@/lib/data';

export function ApplicationPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [condition, setCondition] = useState('All');
  const [sort, setSort] = useState('Recommended');

  const categories = ['All', ...Array.from(new Set(AVAILABLE_CONTRACTS.map(c => c.category)))];
  const conditions = ['All', 'New', 'Used'];

  const filtered = useMemo(() => {
    let list = AVAILABLE_CONTRACTS.filter(c => {
      if (search && !c.vehicle.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== 'All' && c.category !== category) return false;
      if (condition !== 'All' && c.condition !== condition) return false;
      return true;
    });
    if (sort === 'Price: Low to High') list = [...list].sort((a, b) => a.principal - b.principal);
    if (sort === 'Price: High to Low') list = [...list].sort((a, b) => b.principal - a.principal);
    if (sort === 'Lowest APR')         list = [...list].sort((a, b) => a.apr - b.apr);
    return list;
  }, [search, category, condition, sort]);

  return (
    <PageFrame wide>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, gap: 32 }}>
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
            Available contracts
          </div>
          <h1 style={{ margin: 0, fontSize: 48, fontWeight: 500, letterSpacing: '-1.4px', lineHeight: 1.05, color: '#183758' }}>
            Browse &amp; apply.
          </h1>
          <p style={{ margin: '14px 0 0', fontSize: 15, color: 'rgba(0,0,0,0.6)', maxWidth: 560, lineHeight: 1.55 }}>
            All contracts are funded by Fleets&apos; global lender pool. Pick a vehicle, pick a term, and begin your application. Equity deposit only due upon approval.
          </p>
        </div>
        <div style={{
          padding: '16px 24px', borderRadius: 16,
          border: '1px solid rgba(0,0,0,0.08)',
          display: 'flex', gap: 32,
        }}>
          <div>
            <div style={{ fontSize: 11.5, color: 'rgba(0,0,0,0.5)', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>Available this cycle</div>
            <div className="tabular" style={{ fontSize: 26, fontWeight: 500, marginTop: 4, letterSpacing: '-0.6px' }}>{AVAILABLE_CONTRACTS.length}</div>
          </div>
          <div style={{ width: 1, background: 'rgba(0,0,0,0.08)' }}/>
          <div>
            <div style={{ fontSize: 11.5, color: 'rgba(0,0,0,0.5)', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>Total units</div>
            <div className="tabular" style={{ fontSize: 26, fontWeight: 500, marginTop: 4, letterSpacing: '-0.6px' }}>
              {AVAILABLE_CONTRACTS.reduce((s, c) => s + c.unitsAvailable, 0)}
            </div>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{
        display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center',
        padding: '12px', borderRadius: 14, border: '1px solid rgba(0,0,0,0.08)', background: '#FCFDFE',
      }}>
        <div style={{ position: 'relative', flex: '1 1 260px' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(0,0,0,0.4)' }}>
            <Icon.Search size={14}/>
          </span>
          <input
            type="text" placeholder="Search vehicle, manufacturer…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '11px 14px 11px 38px',
              borderRadius: 10, border: '1px solid rgba(0,0,0,0.1)',
              fontSize: 13.5, outline: 'none', background: '#fff',
            }}/>
        </div>
        <FilterSelect label="Category" value={category} options={categories} onChange={setCategory}/>
        <FilterSelect label="Condition" value={condition} options={conditions} onChange={setCondition}/>
        <FilterSelect label="Sort" value={sort} options={['Recommended', 'Price: Low to High', 'Price: High to Low', 'Lowest APR']} onChange={setSort}/>
      </div>

      {/* Grid */}
      <div className="contract-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {filtered.map(c => (
          <ContractCard key={c.id} c={c} onClick={() => router.push('/apply/' + c.id)}/>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{
          padding: 80, textAlign: 'center',
          background: '#F0F0F0', borderRadius: 16,
          color: 'rgba(0,0,0,0.5)', fontSize: 14,
        }}>
          No contracts match your filters. Try clearing the search or category.
        </div>
      )}
    </PageFrame>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  return (
    <div style={{ position: 'relative' }}>
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{
          padding: '11px 34px 11px 14px',
          borderRadius: 10, border: '1px solid rgba(0,0,0,0.1)',
          fontSize: 13.5, fontWeight: 500,
          background: '#fff',
          appearance: 'none', WebkitAppearance: 'none',
          cursor: 'pointer', outline: 'none',
        }}>
        {options.map(o => <option key={o} value={o}>{label}: {o}</option>)}
      </select>
      <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'rgba(0,0,0,0.4)' }}>
        <Icon.ChevDown size={8}/>
      </span>
    </div>
  );
}

interface ContractCardProps {
  c: typeof AVAILABLE_CONTRACTS[0];
  onClick: () => void;
}

function ContractCard({ c, onClick }: ContractCardProps) {
  return (
    <div onClick={onClick} style={{
      background: '#fff', borderRadius: 18, overflow: 'hidden',
      cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
      border: '1px solid rgba(0,0,0,0.06)',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 36px rgba(0,0,0,0.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ aspectRatio: '16/10', background: `url(${c.image}) center/cover`, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
          <span style={{
            padding: '4px 10px', borderRadius: 999,
            background: c.condition === 'New' ? '#183758' : 'rgba(255,255,255,0.92)',
            color: c.condition === 'New' ? '#fff' : '#183758',
            fontSize: 11.5, fontWeight: 600,
          }}>{c.condition}</span>
          {c.featured && (
            <span style={{
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(59,131,246,0.92)',
              color: '#fff', fontSize: 11.5, fontWeight: 600,
              backdropFilter: 'blur(6px)',
            }}>Featured</span>
          )}
        </div>
        <div style={{
          position: 'absolute', top: 12, right: 12,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(15,34,54,0.72)', color: '#fff',
          fontSize: 11.5, fontWeight: 600,
          backdropFilter: 'blur(6px)',
        }}>
          {c.unitsAvailable} unit{c.unitsAvailable !== 1 ? 's' : ''}
        </div>
      </div>
      <div style={{ padding: '20px 22px 22px' }}>
        <h3 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 600, letterSpacing: '-0.3px' }}>{c.vehicle}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'rgba(0,0,0,0.55)', marginBottom: 18 }}>
          {c.category}
          <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }}/>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon.Seats size={11}/> {c.capacity} seats</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, paddingTop: 14, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <div>
            <div style={{ fontSize: 10.5, color: 'rgba(0,0,0,0.5)', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>Price</div>
            <div className="tabular" style={{ fontSize: 16, fontWeight: 600, marginTop: 2, letterSpacing: '-0.2px' }}>{fmt$(c.principal)}</div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, color: 'rgba(0,0,0,0.5)', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>APR</div>
            <div className="tabular" style={{ fontSize: 16, fontWeight: 600, marginTop: 2, color: '#183758' }}>{c.apr}%</div>
          </div>
          <div>
            <div style={{ fontSize: 10.5, color: 'rgba(0,0,0,0.5)', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>Terms</div>
            <div className="tabular" style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>{c.terms.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
