import { describe, expect, it } from 'vitest';
import { PAYS, SOINS, LIGNES, cabinets, centile, resume, total, juger, prix, plage, soinsDe } from './index';
import { P } from './params';

describe('figures', () => {
  it('computes percentiles by interpolation', () => {
    expect(centile([10], 0.75)).toBe(10);
    expect(centile([10, 20, 30, 40, 50], 0.25)).toBe(20);
    expect(centile([10, 20], 0.5)).toBe(15);
  });
  it('gives one voice per provider and town', () => {
    for (const p of PAYS) for (const s of SOINS) {
      const c = cabinets(s, p);
      expect(new Set(c.map((x) => `${x.qui}|${x.ville}`)).size).toBe(c.length);
    }
  });
  it('keeps every range in order and above zero', () => {
    for (const p of PAYS) for (const s of soinsDe(p)) {
      const r = resume(s, p)!;
      expect(r.bas).toBeGreaterThan(0);
      expect([r.bas, r.q1, r.milieu, r.q3, r.haut]).toEqual([r.bas, r.q1, r.milieu, r.q3, r.haut].sort((a, b) => a - b));
    }
  });
  it('ties every price to a source that was read', () => {
    const S = P.sources as Record<string, { url: string; retrieved: string }>;
    for (const l of LIGNES) { expect(S[l.src]?.url).toMatch(/^https?:/); expect(S[l.src].retrieved).toMatch(/^2026-/); }
  });
});
describe('bill', () => {
  it('multiplies by the quantity and adds up', () => {
    const a = resume('crown', 'UK')!, b = resume('filling_white', 'UK')!;
    const t = total([{ soin: 'crown', q: 2 }, { soin: 'filling_white', q: 1 }], 'UK')!;
    expect(t.milieu).toBeCloseTo(a.milieu * 2 + b.milieu);
    expect(t.bas).toBeCloseTo(a.q1 * 2 + b.q1);
  });
  it('returns nothing rather than zero for an empty bill', () => { expect(total([{ soin: 'crown', q: 0 }], 'UK')).toBeNull(); });
  it('judges a quote at the edges', () => {
    expect(juger(99, { bas: 100, haut: 200 })).toBe('bas');
    expect(juger(100, { bas: 100, haut: 200 })).toBe('courant');
    expect(juger(200, { bas: 100, haut: 200 })).toBe('courant');
    expect(juger(201, { bas: 100, haut: 200 })).toBe('haut');
  });
  it('writes money without decimals', () => { expect(prix(1234.4, 'UK')).toBe('£1,234'); expect(plage(10, 10.2, 'IE')).toBe('€10'); });
});

it('a chain with one price in several towns counts once', () => {
  for (const p of PAYS) for (const s of SOINS) { const c = cabinets(s, p); expect(new Set(c.map((x) => `${x.qui}|${Math.min(...x.lignes.map((l) => l.min))}|${Math.max(...x.lignes.map((l) => l.max))}`)).size).toBe(c.length); }
});
