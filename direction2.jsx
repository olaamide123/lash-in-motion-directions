// DIRECTION 2 — Bauhaus Motion Grid
// strict grid, bold all-caps, geometric accents (lines/circles/blocks)
// full homepage: nav → hero → marquee → reel → work → case studies → studio → capabilities → process → contact → footer

const D2_PALETTE = {
  light: {
    bg:    '#EFECE3',
    paper: '#E5E1D4',
    chip:  '#DCD7C6',
    ink:   '#0E0E0E',
    sub:   '#5A5650',
    rule:  '#0E0E0E',
    soft:  '#B7B0A1',
    brick: '#B23B2A',
    mustard: '#C99A2E',
    pine:  '#2F5D4F',
    blue:  '#3E5D80',
    onDark:'#EFECE3',
  },
  dark: {
    bg:    '#0E1620',
    paper: '#121C28',
    chip:  '#16202D',
    ink:   '#ECE7DB',
    sub:   '#8A8678',
    rule:  '#ECE7DB',
    soft:  '#2A3340',
    brick: '#C3604E',
    mustard: '#D7B255',
    pine:  '#7BA28C',
    blue:  '#8AA9C8',
    onDark:'#0E1620',
  },
};

const D2_TICK_COLOR = (p) => p.ink;

/* ─── Nav ──────────────────────────────────────────────────────────────── */
function D2Nav({ p }) {
  const link = { color: p.ink, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none' };
  return (
    <div style={{ borderBottom: `1px solid ${p.rule}`, color: p.ink, background: p.bg }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr auto', alignItems: 'center', padding: '18px 56px' }}>
        <LIM color={p.ink} />
        <nav className="mono" style={{ display: 'flex', gap: 28, justifyContent: 'center' }}>
          {NAV.map((n, i) => <a key={n.label} href={n.href} style={link}>({String(i + 1).padStart(2,'0')}) {n.label}</a>)}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: p.sub, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, background: p.brick, display: 'inline-block' }} />
            Spring ’26 Open
          </span>
          <a className="mono" style={{ ...link, padding: '10px 16px', border: `1px solid ${p.rule}`, color: p.ink }}>Start a project →</a>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', borderTop: `1px solid ${p.rule}`, color: p.sub }} className="mono">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ borderRight: i < 11 ? `1px solid ${p.rule}` : 'none', padding: '6px 10px', fontSize: 10, letterSpacing: '0.16em' }}>
            {String(i + 1).padStart(2, '0')}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────────── */
function D2Hero({ p }) {
  return (
    <section style={{ padding: '56px 56px 80px', color: p.ink, position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: p.sub, display: 'flex', gap: 20 }}>
            <span>REEL / 2026</span>
            <span style={{ flex: 1, borderBottom: `1px solid ${p.rule}`, marginBottom: 5 }} />
            <span>VOL. 04</span>
          </div>
          <h1 className="archivo" style={{ margin: '36px 0 0', fontSize: 152, lineHeight: 0.88, fontWeight: 800, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
            Motion <br />
            <span style={{ color: p.brick }}>Built</span> <br />
            on a <br />
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 24 }}>
              <span>Grid</span>
              <span style={{ width: 96, height: 96, borderRadius: '50%', background: p.mustard, display: 'inline-block', verticalAlign: 'middle' }} />
              <span>.</span>
            </span>
          </h1>
          <p style={{ margin: '40px 0 0', maxWidth: 520, fontSize: 17, lineHeight: 1.55, color: p.sub }}>
            A Chicago motion studio building <span style={{ color: p.ink, fontWeight: 500 }}>brand-led films</span>, identity systems, and title work. We design on a grid and animate to a metronome.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, marginTop: 40, borderTop: `1px solid ${p.rule}`, paddingTop: 18 }} className="mono">
            {[
              ['STUDIO', 'CHICAGO'],
              ['DISC.', 'MOTION DESIGN'],
              ['EST.', '2018'],
              ['REEL', '02:14 / 24FPS'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 10, letterSpacing: '0.18em', color: p.sub }}>{k}</span>
                <span style={{ fontSize: 13, letterSpacing: '0.04em', color: p.ink }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
            <a className="archivo" style={{ padding: '16px 24px', background: p.ink, color: p.bg, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none' }}>▶  Play Reel — 02:14</a>
            <a className="archivo" style={{ padding: '16px 24px', border: `1px solid ${p.rule}`, color: p.ink, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none' }}>Selected Work →</a>
          </div>
        </div>
        {/* reel framed in geometric outline */}
        <div style={{ position: 'relative', alignSelf: 'start' }}>
          <div style={{ position: 'absolute', inset: '-24px -24px 24px 24px', border: `1px solid ${p.rule}`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -36, top: -36, width: 72, height: 72, border: `1px solid ${p.rule}`, borderRadius: '50%' }} />
          <div style={{ position: 'absolute', right: -8, bottom: -8, width: 56, height: 56, background: p.brick }} />
          <Reel tone="tone-ink" style={{ aspectRatio: '4/5' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#ECE7DB' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
                <PlayLine size={96} color="#ECE7DB" />
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.24em' }}>PLAY · REEL 2026</span>
              </div>
            </div>
            <div className="mono" style={{ position: 'absolute', left: 16, top: 14, color: '#ECE7DB', opacity: 0.85, fontSize: 10, letterSpacing: '0.2em' }}>LIM/REEL/04</div>
            <div className="mono" style={{ position: 'absolute', right: 16, top: 14, color: '#ECE7DB', opacity: 0.85, fontSize: 10, letterSpacing: '0.2em' }}>00:00 / 02:14</div>
            <div className="mono" style={{ position: 'absolute', left: 16, bottom: 14, color: '#ECE7DB', opacity: 0.7, fontSize: 10, letterSpacing: '0.2em' }}>16:9 · 24FPS · PRORES</div>
            <div className="mono" style={{ position: 'absolute', right: 16, bottom: 14, color: '#ECE7DB', opacity: 0.7, fontSize: 10, letterSpacing: '0.2em' }}>CHI · MMXXVI</div>
          </Reel>
        </div>
      </div>
    </section>
  );
}

/* ─── Marquee ──────────────────────────────────────────────────────────── */
function D2Marquee({ p }) {
  const items = ['MOTION', 'DIRECTION', 'BRAND', 'ANIMATION', 'IDENTITY', 'TYPE', 'POST', '3D', 'FILM'];
  return (
    <div style={{ borderTop: `1px solid ${p.rule}`, borderBottom: `1px solid ${p.rule}`, padding: '22px 0', color: p.ink, overflow: 'hidden' }}>
      <div className="archivo" style={{ display: 'flex', gap: 32, fontSize: 28, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        {[...items, ...items, ...items].map((it, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 32 }}>
            <span>{it}</span>
            <span style={{ width: 8, height: 8, background: p.mustard, borderRadius: '50%' }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Reel section ─────────────────────────────────────────────────────── */
function D2ReelSection({ p }) {
  return (
    <section id="reel" style={{ padding: '90px 56px', color: p.ink, borderBottom: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'start' }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: p.sub }}>02 / STUDIO REEL</div>
          <h2 className="archivo" style={{ margin: '24px 0 0', fontSize: 88, fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.025em', textTransform: 'uppercase' }}>
            Reel <br /> 2026.
          </h2>
          <p style={{ marginTop: 26, fontSize: 16, lineHeight: 1.55, color: p.sub, maxWidth: 380 }}>
            A two-minute cut of the work we shipped this year — brand films, titles, identity systems, and one stubborn product story.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '34px 0 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Brand Films', 'Title Sequences', 'Product Stories', 'Motion Identity'].map((c, i) => (
              <li key={c} className="mono" style={{ display: 'grid', gridTemplateColumns: '24px 1fr 80px', gap: 14, fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase', color: p.ink, borderTop: `1px solid ${p.rule}`, paddingTop: 12 }}>
                <span style={{ color: p.brick }}>·{String(i + 1).padStart(2, '0')}</span>
                <span>{c}</span>
                <span style={{ color: p.sub, textAlign: 'right' }}>0{i + 2} mins</span>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ position: 'relative' }}>
          {/* big outline grid */}
          <div style={{ position: 'absolute', inset: -16, border: `1px solid ${p.rule}`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -16, right: -16, top: '50%', height: 1, background: p.rule, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: -16, bottom: -16, left: '50%', width: 1, background: p.rule, pointerEvents: 'none' }} />
          <Reel tone="tone-ink" style={{ aspectRatio: '16/9' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#ECE7DB' }}>
              <PlayLine size={120} color="#ECE7DB" />
            </div>
            <div className="archivo" style={{ position: 'absolute', left: 24, bottom: 24, color: '#ECE7DB', fontSize: 22, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.005em' }}>STUDIO REEL — 2026</div>
            <div className="mono" style={{ position: 'absolute', right: 24, bottom: 28, color: '#ECE7DB', fontSize: 11, letterSpacing: '0.22em', opacity: 0.85 }}>02:14 · 16:9 · 24fps</div>
          </Reel>
        </div>
      </div>
    </section>
  );
}

/* ─── Selected Work ────────────────────────────────────────────────────── */
function D2Work({ p }) {
  return (
    <section id="work" style={{ padding: '100px 56px', color: p.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: p.sub, marginBottom: 10 }}>03 / Selected Work</div>
          <h2 className="archivo" style={{ margin: 0, fontSize: 96, fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
            Index, <span style={{ color: p.brick }}>2024–26</span>
          </h2>
        </div>
        <a className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.ink, textTransform: 'uppercase' }}>View all — 24 projects →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: 24 }}>
        {WORK.map((w, i) => {
          const layouts = [
            { col: '1 / span 7', ratio: '16/10', off: 0   },
            { col: '8 / span 5', ratio: '4/5',   off: 60  },
            { col: '1 / span 5', ratio: '4/5',   off: 80  },
            { col: '6 / span 7', ratio: '16/9',  off: -40 },
            { col: '1 / span 6', ratio: '4/3',   off: 60  },
            { col: '7 / span 6', ratio: '4/3',   off: 120 },
          ][i];
          return (
            <div key={w.title} style={{ gridColumn: layouts.col, marginTop: layouts.off }}>
              <div style={{ position: 'relative' }}>
                <Thumb tone={w.tone} style={{ aspectRatio: layouts.ratio }} />
                {/* corner ticks */}
                {[{l:0,t:0,bL:1,bT:1},{r:0,t:0,bR:1,bT:1},{l:0,b:0,bL:1,bB:1},{r:0,b:0,bR:1,bB:1}].map((c,j) => (
                  <span key={j} style={{ position: 'absolute', left: c.l, right: c.r, top: c.t, bottom: c.b, width: 12, height: 12, borderLeft: c.bL?`1px solid #ECE7DB`:'none', borderTop: c.bT?`1px solid #ECE7DB`:'none', borderRight: c.bR?`1px solid #ECE7DB`:'none', borderBottom: c.bB?`1px solid #ECE7DB`:'none', opacity: 0.6 }} />
                ))}
                <div className="mono" style={{ position: 'absolute', left: 12, top: 12, background: p.ink, color: p.bg, fontSize: 10, letterSpacing: '0.18em', padding: '4px 8px' }}>
                  0{i + 1} · {w.kind.toUpperCase()}
                </div>
                <div className="mono" style={{ position: 'absolute', right: 12, top: 12, color: '#ECE7DB', opacity: 0.85, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  {w.year}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'baseline', borderBottom: `1px solid ${p.rule}`, marginTop: 18, paddingBottom: 10 }}>
                <h3 className="archivo" style={{ margin: 0, fontSize: 32, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.005em' }}>
                  {w.title}
                </h3>
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: p.sub, textTransform: 'uppercase' }}>{w.cat}</span>
              </div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: p.sub, textTransform: 'uppercase', marginTop: 8 }}>{w.client} · {w.year}</div>
              <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.55, color: p.sub, maxWidth: 480 }}>{w.blurb}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Case Studies ─────────────────────────────────────────────────────── */
function D2CaseStudies({ p }) {
  return (
    <section style={{ padding: '110px 56px', color: p.ink, borderTop: `1px solid ${p.rule}`, background: p.paper }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 10 }}>04 / Case Studies</div>
          <h2 className="archivo" style={{ margin: 0, fontSize: 88, fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
            Deep <span style={{ color: p.brick }}>cuts</span>.
          </h2>
        </div>
        <a className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.ink, textTransform: 'uppercase' }}>All case studies →</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {CASES.map((c, i) => (
          <article key={c.n} style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40, border: `1px solid ${p.rule}`, background: p.bg }}>
            <Thumb tone={c.tone} style={{ aspectRatio: '5/4', minHeight: 360 }}>
              <div className="mono" style={{ position: 'absolute', left: 16, top: 14, color: '#ECE7DB', opacity: 0.85, fontSize: 10, letterSpacing: '0.22em' }}>CASE · {c.n}</div>
              <div className="mono" style={{ position: 'absolute', right: 16, top: 14, color: '#ECE7DB', opacity: 0.85, fontSize: 10, letterSpacing: '0.22em' }}>{c.runtime}</div>
              <div style={{ position: 'absolute', left: 16, bottom: 16, color: '#ECE7DB' }}>
                <div className="archivo" style={{ fontSize: 36, fontWeight: 800, textTransform: 'uppercase' }}>{c.client}</div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', opacity: 0.8, marginTop: 4 }}>{c.tag.toUpperCase()} · {c.year}</div>
              </div>
              <div style={{ position: 'absolute', right: 18, bottom: 18, width: 56, height: 56, border: '1px solid #ECE7DB', borderRadius: '50%', display: 'grid', placeItems: 'center', color: '#ECE7DB' }}>
                <span style={{ width: 0, height: 0, borderLeft: '10px solid #ECE7DB', borderTop: '6px solid transparent', borderBottom: '6px solid transparent', marginLeft: 3 }} />
              </div>
            </Thumb>
            <div style={{ padding: '36px 36px 36px 8px' }}>
              <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase' }}>
                <span>· {c.n} / {c.client}</span>
                <span>{c.tag}</span>
              </div>
              <h3 className="archivo" style={{ margin: '20px 0 24px', fontSize: 40, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.015em', lineHeight: 1.02 }}>{c.title}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
                {[['Challenge', c.challenge], ['Approach', c.approach], ['Result', c.result]].map(([k, v]) => (
                  <div key={k} style={{ borderTop: `2px solid ${p.ink}`, paddingTop: 14 }}>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{k}</span>
                    <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.55, color: p.ink }}>{v}</p>
                  </div>
                ))}
              </div>
              <a className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginTop: 28, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: p.ink }}>
                <span style={{ width: 36, height: 1, background: p.ink }} />
                Read full study
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─── Studio / About ───────────────────────────────────────────────────── */
function D2Studio({ p }) {
  return (
    <section id="studio" style={{ padding: '110px 56px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 360px', gap: 60, alignItems: 'start' }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', borderTop: `2px solid ${p.rule}`, paddingTop: 12 }}>
          05 / Studio
        </div>
        <p className="archivo" style={{ margin: 0, fontSize: 42, lineHeight: 1.15, fontWeight: 500, letterSpacing: '-0.01em', color: p.ink, textTransform: 'uppercase' }}>
          A Chicago motion studio building <span style={{ color: p.brick }}>brand-led films</span>, identity systems, and title work. Eight people, in one room, working on a strict grid and a slow metronome.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span style={{ width: 48, height: 48, background: p.pine }} />
            <span style={{ width: 48, height: 48, border: `1px solid ${p.rule}`, borderRadius: '50%' }} />
            <span style={{ width: 48, height: 48, background: p.mustard }} />
            <span style={{ width: 48, height: 48, background: p.brick, transform: 'rotate(45deg)', transformOrigin: 'center' }} />
          </div>
          <p className="mono" style={{ margin: 0, fontSize: 11, letterSpacing: '0.16em', color: p.sub, textTransform: 'uppercase' }}>
            System: 12-col / 8px base / 4 accents.
          </p>
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[['EST.', '2018'], ['TEAM', '8 in-house'], ['HQ', 'Chicago'], ['CLIENTS', '40+']].map(([k, v]) => (
              <div key={k} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 10 }}>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: p.sub }}>{k}</div>
                <div className="archivo" style={{ fontSize: 22, fontWeight: 700, textTransform: 'uppercase', marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Capabilities ─────────────────────────────────────────────────────── */
function D2Capabilities({ p }) {
  const glyphs = (i) => {
    const g = [
      <span style={{ width: 36, height: 36, background: p.brick, display: 'inline-block' }} />,
      <span style={{ width: 36, height: 36, border: `1px solid ${p.ink}`, borderRadius: '50%', display: 'inline-block' }} />,
      <span style={{ width: 36, height: 36, background: 'transparent', display: 'inline-block', position: 'relative' }}><span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: p.ink }} /><span style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 1, background: p.ink }} /></span>,
      <span style={{ width: 36, height: 36, background: p.mustard, transform: 'rotate(45deg)', display: 'inline-block' }} />,
      <span style={{ width: 36, height: 18, background: p.pine, display: 'inline-block', alignSelf: 'center' }} />,
      <span style={{ width: 36, height: 36, background: 'transparent', display: 'inline-block', position: 'relative' }}>
        <span style={{ position: 'absolute', inset: 0, border: `1px solid ${p.ink}` }} />
        <span style={{ position: 'absolute', inset: 9, background: p.brick }} />
      </span>,
    ];
    return g[i];
  };
  return (
    <section style={{ padding: '110px 56px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 60 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>06 / Capabilities</div>
          <h2 className="archivo" style={{ margin: 0, fontSize: 92, fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
            Built <br /> in <span style={{ color: p.brick }}>steps</span>.
          </h2>
          <p style={{ marginTop: 26, fontSize: 16, lineHeight: 1.55, color: p.sub, maxWidth: 380 }}>
            Six disciplines we maintain in-house, so a project never leaves the room.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {CAPS.map((c, i) => (
            <div key={c.n} style={{ border: `1px solid ${p.rule}`, padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', gap: 22, background: p.bg }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {glyphs(i)}
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub }}>{c.n}</span>
              </div>
              <div>
                <h3 className="archivo" style={{ margin: 0, fontSize: 26, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.005em' }}>{c.name}</h3>
                <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.5, color: p.sub }}>{c.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process ──────────────────────────────────────────────────────────── */
function D2Process({ p }) {
  return (
    <section style={{ padding: '110px 56px', color: p.ink, borderTop: `1px solid ${p.rule}`, background: p.paper }}>
      <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>07 / Process</div>
      <h2 className="archivo" style={{ margin: 0, fontSize: 88, fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 0.95 }}>
        Four <span style={{ color: p.brick }}>movements</span>.
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, marginTop: 56, borderTop: `2px solid ${p.ink}`, borderBottom: `2px solid ${p.ink}` }}>
        {PROCESS.map((s, i) => (
          <div key={s.n} style={{ padding: '28px 24px 32px', borderRight: i < 3 ? `1px solid ${p.rule}` : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="archivo" style={{ fontSize: 64, fontWeight: 800, letterSpacing: '-0.02em', color: p.brick }}>{s.n}</span>
              <span className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: p.sub }}>STEP {i + 1}/4</span>
            </div>
            <h3 className="archivo" style={{ margin: '20px 0 14px', fontSize: 28, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.005em' }}>{s.name}</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: p.sub }}>{s.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Contact CTA ──────────────────────────────────────────────────────── */
function D2Contact({ p }) {
  return (
    <section id="contact" style={{ color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ padding: '90px 56px', position: 'relative' }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase' }}>08 / Inquiries</div>
        <h2 className="archivo" style={{ margin: '28px 0 50px', fontSize: 200, fontWeight: 800, lineHeight: 0.88, letterSpacing: '-0.035em', textTransform: 'uppercase' }}>
          Start a <br />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
            <span style={{ width: 120, height: 120, borderRadius: '50%', background: p.mustard, display: 'inline-block' }} />
            <span>Project</span>
          </span> <br />
          <span style={{ color: p.brick }}>—— 2026.</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 28, borderTop: `1px solid ${p.rule}`, paddingTop: 28 }}>
          <D2Cell p={p} k="MAIL" v="hello@lashin.studio" big />
          <D2Cell p={p} k="STUDIO" v={'1147 W Fulton\nChicago IL 60607'} />
          <D2Cell p={p} k="CAPACITY" v={'Two slots\nSpring 2026'} />
          <D2Cell p={p} k="SOCIAL" v={'@lashinmotion\nVimeo · Are.na · IG'} />
        </div>
      </div>
    </section>
  );
}

function D2Cell({ p, k, v, big = false }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 10 }}>{k}</div>
      <div className={big ? 'archivo' : ''} style={{ fontSize: big ? 26 : 14, lineHeight: 1.4, fontWeight: big ? 700 : 400, whiteSpace: 'pre-line', textTransform: big ? 'uppercase' : 'none' }}>{v}</div>
    </div>
  );
}

/* ─── Footer ───────────────────────────────────────────────────────────── */
function D2Footer({ p }) {
  return (
    <footer style={{ borderTop: `1px solid ${p.rule}`, color: p.ink, background: p.bg }}>
      <div style={{ padding: '70px 56px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <h3 className="archivo" style={{ margin: 0, fontSize: 80, fontWeight: 800, lineHeight: 0.92, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
            Lash <br /> in <br /> <span style={{ color: p.brick }}>Motion</span>.
          </h3>
          <p style={{ marginTop: 22, fontSize: 14, lineHeight: 1.55, color: p.sub, maxWidth: 340 }}>
            A Chicago motion studio. Brand films, identity systems, and title work — designed on a grid, animated to a metronome.
          </p>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Navigate</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Work', 'Reel', 'Case Studies', 'Studio', 'Process', 'Contact'].map(l => <li key={l}><a className="archivo" style={{ fontSize: 14, fontWeight: 600, color: p.ink, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Elsewhere</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SOCIAL.map(l => <li key={l}><a className="archivo" style={{ fontSize: 14, fontWeight: 600, color: p.ink, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{l} ↗</a></li>)}
          </ul>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Signal</div>
          <p style={{ margin: 0, fontSize: 13, color: p.sub, lineHeight: 1.5 }}>Two letters a year. Studio notes, new work, no noise.</p>
          <div style={{ marginTop: 14, display: 'flex', borderBottom: `1px solid ${p.rule}`, paddingBottom: 8 }}>
            <span style={{ flex: 1, fontSize: 14, color: p.sub }}>you@studio.com</span>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: p.ink, textTransform: 'uppercase' }}>Join →</span>
          </div>
        </div>
      </div>
      <div className="mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', borderTop: `1px solid ${p.rule}`, color: p.sub }}>
        {['LIM','/','REEL','/','WORK','/','STUDIO','/','PROCESS','/','JOURNAL','/'].map((t, i) => (
          <div key={i} style={{ borderRight: i < 11 ? `1px solid ${p.rule}` : 'none', padding: '14px 10px', fontSize: 11, letterSpacing: '0.2em' }}>{t}</div>
        ))}
      </div>
      <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 56px', fontSize: 11, letterSpacing: '0.18em', color: p.sub, textTransform: 'uppercase' }}>
        <span>© LASH IN MOTION · MMXXVI</span>
        <span>·</span>
        <span>Designed on a grid · Chicago</span>
      </div>
    </footer>
  );
}

function D2({ theme }) {
  const p = D2_PALETTE[theme];
  return (
    <div className="lim-site" style={{ background: p.bg, color: p.ink }}>
      <D2Nav p={p} />
      <D2Hero p={p} />
      <D2Marquee p={p} />
      <D2ReelSection p={p} />
      <D2Work p={p} />
      <D2CaseStudies p={p} />
      <D2Studio p={p} />
      <D2Capabilities p={p} />
      <D2Process p={p} />
      <D2Contact p={p} />
      <D2Footer p={p} />
    </div>
  );
}

Object.assign(window, { D2 });
