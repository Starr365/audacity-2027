'use client';
import { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';

// SAMPLE DATA for the pitch. Replace with real numbers from GA4 / your analytics source.
const r = (i) => { const x = Math.sin(i * 97.3) * 10000; return x - Math.floor(x); };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(2026, 11, 12 + i), v = Math.round(90 + i * 8 + r(i) * 80);
  return { label: `${d.getDate()} ${MON[d.getMonth()]}`, v, c: Math.round(v * (0.17 + r(i + 40) * 0.09)) };
});
const SOURCES = [['Instagram', 41, 'var(--magenta)'], ['WhatsApp', 24, 'var(--sky)'], ['Direct', 14, 'var(--purple)'], ['X', 9, 'var(--amber)'], ['Google', 7, 'var(--plum)'], ['Other', 5, '#9a8fa6']];
const CITIES = [['Lagos', 58], ['Abuja', 11], ['Ibadan', 8], ['Port Harcourt', 6], ['Outside Nigeria', 9]];

function Count({ to, pre = '', suf = '' }) {
  const [v, setV] = useState(0);
  useEffect(() => { const a = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) }); return () => a.stop(); }, [to]);
  return <>{pre}{v.toLocaleString()}{suf}</>;
}

export default function Admin() {
  const [range, setRange] = useState(30);
  const [sales, setSales] = useState(412);
  const days = DAYS.slice(-range);
  const visitors = days.reduce((a, d) => a + d.v, 0), clicks = days.reduce((a, d) => a + d.c, 0);
  const scrolled = Math.round(visitors * 0.48), max = Math.max(...days.map((d) => d.v));
  const funnel = [['Visited the site', visitors, 'var(--sky)'], ['Reached the tickets section', scrolled, 'var(--plum)'], ['Clicked a Buy button', clicks, 'var(--magenta)'], ['Completed on Selar', Math.min(sales, clicks), 'var(--amber)']];
  const donut = (() => { let a = 0; return SOURCES.map(([, p, c]) => { const s = `${c} ${a}% ${a + p}%`; a += p; return s; }).join(','); })();

  return (
    <main className="adm">
      <header className="adm-top">
        <div><h1>Audacity 2027: website insights</h1><p>Admin view. Sample data for the demo.</p></div>
        <div className="seg" role="tablist">{[7, 14, 30].map((n) => <button key={n} className={range === n ? 'on' : ''} onClick={() => setRange(n)}>{n} days</button>)}</div>
      </header>

      <div className="kpis">
        {[['Visitors', visitors, '', 'var(--sky)'], ['Buy clicks', clicks, '', 'var(--magenta)'], ['Click rate', Math.round((clicks / visitors) * 100), '%', 'var(--amber)'], ['Mobile visitors', 82, '%', 'var(--plum)']].map(([t, n, suf, c], i) => (
          <motion.div key={t} className="kpi" style={{ '--c': c }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, type: 'spring' }}>
            <small>{t}</small><strong><Count to={n} suf={suf} /></strong>
          </motion.div>
        ))}
      </div>

      <section className="card wide">
        <h2>Daily visitors and buy clicks</h2>
        <div className="bars">
          {days.map((d, i) => (
            <div key={d.label} className="bcol" title={`${d.label}: ${d.v} visitors, ${d.c} buy clicks`}>
              <motion.i className="b1" initial={{ height: 0 }} animate={{ height: `${(d.v / max) * 100}%` }} transition={{ delay: i * 0.02, duration: 0.6 }}>
                <motion.i className="b2" initial={{ height: 0 }} animate={{ height: `${(d.c / d.v) * 100}%` }} transition={{ delay: 0.4 + i * 0.02, duration: 0.6 }} />
              </motion.i>
            </div>
          ))}
        </div>
        <p className="legend"><span style={{ background: 'var(--sky)' }} />Visitors <span style={{ background: 'var(--magenta)' }} />Buy clicks</p>
      </section>

      <div className="grid2">
        <section className="card">
          <h2>Where visitors come from</h2>
          <div className="srcrow">
            <div className="donut" style={{ background: `conic-gradient(${donut})` }} />
            <ul>{SOURCES.map(([n, p, c]) => <li key={n}><span style={{ background: c }} />{n}<b>{p}%</b></li>)}</ul>
          </div>
        </section>
        <section className="card">
          <h2>Which ticket gets the clicks</h2>
          <div className="split"><motion.div initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ duration: 0.9 }} style={{ background: 'var(--sky)' }}>General 68%</motion.div><motion.div initial={{ width: 0 }} animate={{ width: '32%' }} transition={{ duration: 0.9 }} style={{ background: 'var(--purple)', color: '#fff' }}>Prime 32%</motion.div></div>
          <h2 style={{ marginTop: 28 }}>Top locations</h2>
          {CITIES.map(([n, p]) => <div className="loc" key={n}><span>{n}</span><div><motion.i initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 0.8 }} /></div><b>{p}%</b></div>)}
        </section>
      </div>

      <section className="card wide">
        <h2>From visit to ticket</h2>
        {funnel.map(([t, n, c], i) => (
          <div className="frow" key={t}>
            <span>{t}</span>
            <div><motion.i style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${(n / visitors) * 100}%` }} transition={{ delay: i * 0.15, duration: 0.8 }} /></div>
            <b>{n.toLocaleString()}</b>
          </div>
        ))}
        <label className="sales">Tickets sold on Selar in this period (type it in from your Selar dashboard)
          <input type="number" value={sales} min="0" onChange={(e) => setSales(Math.max(0, +e.target.value || 0))} />
        </label>
        <p className="note">Of the people who clicked Buy, <strong>{clicks ? Math.round((Math.min(sales, clicks) / clicks) * 100) : 0}%</strong> finished checkout. Selar owns the payment step, so this site can’t see completed sales on its own.</p>
      </section>
    </main>
  );
}
