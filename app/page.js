'use client';
import { useEffect, useState } from 'react';
import { track } from '../lib/track';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const BUY = 'https://selar.com/0q94e9475g';
const buy = (l) => `${BUY}?utm_source=website&utm_medium=cta&utm_content=${l}`;
const click = (l) => () => track('buy_click', { location: l });
const TARGET = new Date('2027-01-23T08:00:00+01:00').getTime(); // 8am WAT

// Placeholder mark. Replace with the official logo file (public/logo.svg) when you have it.
function Logo({ size = 44 }) {
  return (
    <span className="logo">
      <svg width={size} height={size * 0.8} viewBox="0 0 60 48" fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M4 44 L26 6 L36 6" stroke="#6A2490" /><path d="M14 44 L32 13 L38 13 L52 44" stroke="#C92C86" />
        <path d="M24 44 L36 24" stroke="#3F1559" />
      </svg>
      <span><i>The</i><b>Audacity</b><i>Conference</i></span>
    </span>
  );
}

const ARCS = [
  { x: 0, y: 150, r: 330, c: 'var(--magenta)', a: 20, d: '1.7s' },
  { x: 1200, y: 120, r: 310, c: 'var(--sky)', a: 200, d: '1.95s' },
  { x: 0, y: 700, r: 320, c: 'var(--plum)', a: 300, d: '2.2s' },
  { x: 1200, y: 720, r: 300, c: 'var(--amber)', a: 110, d: '2.45s' },
];
function Arcs() {
  return (
    <svg className="arcs" viewBox="0 0 1200 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {ARCS.map((k, i) => (
        <circle key={i} className="arc" cx={k.x} cy={k.y} r={k.r} pathLength="1" stroke={k.c}
          style={{ '--a': `${k.a}deg`, '--d': k.d, '--ox': `${k.x}px`, '--oy': `${k.y}px` }} />
      ))}
    </svg>
  );
}

const T = 1.9; // seconds the curtain intro takes before the hero performs

function Intro() {
  const [gone, setGone] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) setGone(true); }, [reduce]);
  useEffect(() => { document.body.style.overflow = gone ? '' : 'hidden'; return () => { document.body.style.overflow = ''; }; }, [gone]);
  if (gone) return null;
  return (
    <motion.div className="intro" initial={{ y: 0 }} animate={{ y: '-108%' }} transition={{ delay: 1.35, duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => setGone(true)} aria-hidden="true">
      <svg width="130" height="104" viewBox="0 0 60 48" fill="none" strokeWidth="4" strokeLinecap="round">
        {['M4 44 L26 6 L36 6', 'M14 44 L32 13 L38 13 L52 44', 'M24 44 L36 24'].map((d, i) => (
          <motion.path key={i} d={d} stroke={['#3DBFEA', '#C92C86', '#F4A523'][i]} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15 + i * 0.25, duration: 0.7 }} />
        ))}
      </svg>
      <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.5 }}>The Audacity Conference 2027</motion.p>
      <motion.span className="sweep" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 1.1, ease: 'easeInOut' }} />
    </motion.div>
  );
}

function Plate({ text, cls, from, delay }) {
  return (
    <motion.span className={`plate ${cls}`} aria-hidden="true"
      initial={{ clipPath: from > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(-40% -10% -40% -10%)' }}
      transition={{ delay, duration: 0.7, ease: [0.77, 0, 0.18, 1] }}>
      {[...text].map((c, i) => (
        <motion.span key={i} style={{ display: 'inline-block' }} initial={{ y: -260, rotate: i % 2 ? 28 : -28, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 190, damping: 10, delay: delay + 0.3 + i * 0.07 }}>{c}</motion.span>
      ))}
    </motion.span>
  );
}

const DOTS = ['#C92C86', '#3DBFEA', '#F4A523', '#6A2490'];
function Burst({ delay }) {
  return (
    <span className="burst" aria-hidden="true">
      <motion.b className="ring" initial={{ scale: 0, opacity: 0.6 }} animate={{ scale: 9, opacity: 0 }} transition={{ delay, duration: 1.3, ease: 'easeOut' }} />
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2, d = 170 + (i % 3) * 70;
        return <motion.i key={i} style={{ background: DOTS[i % 4] }} initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d * 0.7, scale: [0, 1.4, 0], opacity: [1, 1, 0] }} transition={{ delay, duration: 1.15, ease: 'easeOut' }} />;
      })}
    </span>
  );
}

function Orb({ s, c, x, y, depth, mx, my, dur }) {
  const tx = useTransform(mx, (v) => v * depth), ty = useTransform(my, (v) => v * depth);
  return (
    <motion.i className="orbw" style={{ left: x, top: y, x: tx, y: ty }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: T + 1.2, type: 'spring' }} aria-hidden="true">
      <b className="orb" style={{ width: s, height: s, animationDuration: dur, background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,.85) 0, ${c} 42%, rgba(27,15,38,.45) 100%)` }} />
    </motion.i>
  );
}

function Words({ t }) {
  return t.split(' ').map((w, i) => (
    <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '.12em', marginRight: '.25em' }}>
      <motion.span style={{ display: 'inline-block' }} initial={{ y: '115%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.65, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span>
    </span>
  ));
}

function Tilt({ className, children }) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 150, damping: 14 }), sy = useSpring(ry, { stiffness: 150, damping: 14 });
  return (
    <motion.div className={className} style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ type: 'spring', stiffness: 70, damping: 15 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 14); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}>{children}</motion.div>
  );
}

function Cell({ v, label }) {
  return (
    <div className="cell">
      <span className="num" aria-label={`${v} ${label}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={v} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.35 }}>
            {String(v).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </span>
      <small>{label}</small>
    </div>
  );
}

function Countdown() {
  const [ms, setMs] = useState(null);
  useEffect(() => {
    const t = () => setMs(Math.max(0, TARGET - Date.now()));
    t(); const id = setInterval(t, 1000); return () => clearInterval(id);
  }, []);
  if (ms === null) return <div className="clock" style={{ height: 150 }} />;
  const s = Math.floor(ms / 1000);
  return (
    <div className="clock">
      <Cell v={Math.floor(s / 86400)} label="days" /><Cell v={Math.floor(s / 3600) % 24} label="hours" />
      <Cell v={Math.floor(s / 60) % 60} label="minutes" /><Cell v={s % 60} label="seconds" />
    </div>
  );
}

function Person({ name, role, photo, color }) {
  return (
    <motion.div className="person" style={{ '--c': color }} initial={{ opacity: 0, y: 60, rotate: 5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} whileHover={{ y: -8, rotate: -1.5 }} viewport={{ once: true, margin: '-40px' }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}>
      <span className="ini">{name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
      {photo && <img src={photo} alt={name} onError={(e) => (e.currentTarget.style.display = 'none')} />}
      <div><strong>{name}</strong><em>{role}</em></div>
    </motion.div>
  );
}


const SPONSOR_EMAIL = 'sponsors@example.com'; // TODO: replace with the organisers' real address

const FAQ = [
  ['When and where is it?', 'Saturday 23 January 2027 at Celebr8 Center HQ, Ikeja, Lagos. Doors open at 8:00 AM.'],
  ['Who is it for?', 'Students, entrepreneurs, career professionals and anyone who wants to be more intentional about their growth.'],
  ['What is the difference between the two tickets?', 'General access covers every session, the exhibition and the networking area. Prime adds reserved seating near the stage, priority check-in and complimentary refreshments.'],
  ['How do I get my ticket?', 'Tickets are sold on Selar. Pick a category, pay, and the full event information is sent to you after purchase.'],
  ['Is this the only city?', 'Lagos is the first stop in a 12-city Audacity Conference expansion. More cities will be announced.'],
];
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {FAQ.map(([q, a], i) => (
        <div key={q} className={`qa ${open === i ? 'on' : ''}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{q}</span><i aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}><p>{a}</p></motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// Drop photos in public/gallery/1.jpg ... 6.jpg. Until then, branded tiles show.
const MOMENTS = [['The room', 'var(--purple)'], ['On stage', 'var(--magenta)'], ['Networking', 'var(--sky)'], ['Q&A', 'var(--amber)'], ['Backstage', 'var(--plum)'], ['After the talks', 'var(--magenta)']];
function Gallery() {
  return (
    <div className="gal">
      {MOMENTS.map(([t, c], i) => (
        <motion.figure key={t} className={`g g${i}`} style={{ '--c': c }} whileHover={{ scale: 1.03, rotate: i % 2 ? 1.2 : -1.2 }}
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * 0.08 }}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="100" cy="0" r="60" /><circle cx="100" cy="0" r="38" /></svg>
          <img src={`/gallery/${i + 1}.jpg`} alt={t} onError={(e) => (e.currentTarget.style.display = 'none')} />
          <figcaption>{t}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

const slide = (from, delay) => ({ initial: { x: from, opacity: 0, rotate: from > 0 ? 4 : -4 }, animate: { x: 0, opacity: 1, rotate: 0 },
  transition: { type: 'spring', stiffness: 90, damping: 14, delay } });

export default function Page() {
  const { scrollY, scrollYProgress } = useScroll();
  const arcY = useTransform(scrollY, [0, 800], [0, 180]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const line = 'Success Systems Fearless Audacity Lagos 2027 ';
  return (
    <main>
      <Intro />
      <motion.div className="prog" style={{ scaleX: scrollYProgress }} />
      <header className="hero" onMouseMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}>
        <motion.div className="arcwrap" style={{ y: arcY }}><Arcs /></motion.div>
        <Orb s={96} c="#C92C86" x="9%" y="64%" depth={70} mx={mx} my={my} dur="7s" />
        <Orb s={64} c="#3DBFEA" x="84%" y="28%" depth={-90} mx={mx} my={my} dur="5.5s" />
        <Orb s={46} c="#F4A523" x="72%" y="76%" depth={55} mx={mx} my={my} dur="6.5s" />
        <div className="hero-in wrap">
          <motion.div initial={{ opacity: 0, y: -24, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: T, type: 'spring' }}><Logo /></motion.div>
          <h1 className="plates" aria-label="Success Systems">
            <Plate text="Success" cls="p1" from={-1} delay={T + 0.2} />
            <Plate text="Systems" cls="p2" from={1} delay={T + 0.7} />
            <Burst delay={T + 1.75} />
          </h1>
          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 1.9 }}>
            Don’t just desire success. Build the systems that make it possible.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 2.1 }}>
            <div className="facts">
              {[['cal', '23 January 2027', 'var(--magenta)'], ['clock', '8:00 AM', 'var(--sky)'], ['pin', 'Celebr8 Center HQ, Ikeja, Lagos', 'var(--amber)']].map(([ic, txt, col], i) => (
                <motion.span key={ic} className="chip" style={{ '--c': col }} initial={{ opacity: 0, scale: 0.6, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 12, delay: T + 2.2 + i * 0.12 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {ic === 'cal' && <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>}
                    {ic === 'clock' && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}
                    {ic === 'pin' && <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>}
                  </svg>
                  {txt}
                </motion.span>
              ))}
            </div>
            <a className="btn" href={buy('hero')} onClick={click('hero')}>Get your ticket</a>
          </motion.div>
        </div>
      </header>

      <div className="band" aria-hidden="true"><div className="track">{[0, 1, 2, 3].map((n) => <span key={n}>{line}</span>)}</div></div>

      <section className="count" id="countdown">
        <div className="wrap"><h2><Words t="Doors open in" /></h2><Countdown /></div>
      </section>

      <section className="s" id="about">
        <div className="wrap two">
          <div>
            <h2><Words t="What does it take to build a life that keeps producing results?" /></h2>
            <p>Desire alone isn’t enough. This year’s Lagos edition brings together people, ideas and practical insight on the systems behind lasting success.</p>
            <p>Whether you’re a student, an entrepreneur or a career professional, you’ll leave with a clearer way to build.</p>
          </div>
          <div className="people">
            <Person name="Olushola Olaleye" role="Host" color="var(--purple)" photo="/people/olushola.jpg" />
            <Person name="Debola Deji-Kurunmi" role="Guest" color="var(--magenta)" photo="/people/debola.jpg" />
          </div>
        </div>
      </section>

      <section className="s last" id="last-year">
        <div className="wrap">
          <h2><Words t="Last year: Fearless, turning bold ideas into breakthroughs" /></h2>
          <p style={{ maxWidth: 560, marginBottom: 30 }}>24 January 2026, Lagos. Hundreds of founders, creatives and professionals in the room, with virtual attendance open worldwide.</p>
          <div className="people">
            <Person name="Mrs Ibukun Awosika" role="Speaker" color="var(--plum)" photo="/people/ibukun.jpg" />
            <Person name="Apostle Emmanuel Iren" role="Speaker" color="var(--magenta)" photo="/people/iren.jpg" />
            <Person name="TriciaBiz" role="Speaker" color="var(--sky)" photo="/people/triciabiz.jpg" />
          </div>
        </div>
      </section>

      <div className="band rev" aria-hidden="true"><div className="track">{[0, 1, 2, 3].map((n) => <span key={n}>Build the systems. Make it possible. Lagos 2027. </span>)}</div></div>

      <section className="s" id="tickets">
        <div className="wrap">
          <h2><Words t="Pick your seat" /></h2>
          <div className="tix">
            <Tilt className="tk">
              <h3>General access</h3><div className="price">₦12,000</div>
              <ul><li>All conference sessions</li><li>Standard seating</li><li>Exhibition and partner booths</li><li>General networking area</li></ul>
              <a className="btn" href={buy('general')} onClick={click('general')}>Buy general access</a>
            </Tilt>
            <Tilt className="tk prime">
              <h3>Prime / Premium</h3><div className="price">₦60,000</div>
              <ul><li>Everything in General access</li><li>Reserved seating closer to the stage</li><li>Priority check-in</li><li>Complimentary refreshments</li></ul>
              <a className="btn alt" href={buy('prime')} onClick={click('prime')}>Buy prime</a>
            </Tilt>
          </div>
        </div>
      </section>

      <section className="s last" id="gallery">
        <div className="wrap"><h2><Words t="Moments from 2026" /></h2><Gallery /></div>
      </section>

      <section className="s" id="sponsors">
        <div className="wrap">
          <h2><Words t="Partners who backed the 2026 edition" /></h2>
          <div className="partners">{['Toptier', 'Ecobank Business', 'Echelon Strategy', 'Me Branding You'].map((p) => <span key={p}>{p}</span>)}</div>
          <div className="spons">
            <div><h3>Title partner</h3><p>Headline branding on stage, screens and the website, plus a speaking slot.</p></div>
            <div><h3>Session partner</h3><p>Your name on a session, a logo on the schedule and a mention to the online audience.</p></div>
            <div><h3>Exhibition partner</h3><p>A booth in front of attendees who are there to meet and learn.</p></div>
          </div>
          <a className="btn alt" href={`mailto:${SPONSOR_EMAIL}?subject=Sponsoring%20Audacity%20Conference%202027`}>Become a partner</a>
        </div>
      </section>

      <section className="s last" id="faq">
        <div className="wrap" style={{ maxWidth: 760 }}><h2><Words t="Questions, answered" /></h2><Faq /></div>
      </section>

      <section className="s cities" id="cities">
        <div className="wrap">
          <h2><Words t="Lagos is stop one of twelve" /></h2>
          <p>The Audacity Conference is going city to city. Lagos opens the tour.</p>
          <div className="dots" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <motion.i key={i} style={{ '--i': i }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', delay: i * 0.07 }} />)}</div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <Logo size={36} />
          <p style={{ margin: '18px 0 6px' }}>Celebr8 Center HQ, Ikeja, Lagos · 23 January 2027</p>
          <p><a href={buy('footer')} onClick={click('footer')}>Tickets on Selar</a> · <a href="https://www.instagram.com/the_olushola">Instagram</a></p>
        </div>
      </footer>
    </main>
  );
}
