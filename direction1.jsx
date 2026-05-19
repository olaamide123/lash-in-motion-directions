// DIRECTION 1 — Editorial Reel First
// magazine-grade, serif display, generous whitespace, asymmetric grid
// full homepage: nav → hero → reel → work → case studies → studio → capabilities → process → contact → footer

const D1_PALETTE = {
  light: {
    bg:    '#F2EDE2',
    paper: '#EBE4D5',
    chip:  '#E4DBC8',
    ink:   '#241D17',
    sub:   '#6F6358',
    soft:  '#9C9082',
    rule:  '#C7BBA6',
    fineRule: 'rgba(36,29,23,0.12)',
    clay:  '#8C5A3C',
    olive: '#65694A',
    accent:'#8C5A3C',
    onDark:'#F2EDE2',
  },
  dark: {
    bg:    '#1B1612',
    paper: '#221C18',
    chip:  '#2B2520',
    ink:   '#EFE6D5',
    sub:   '#9C8F7E',
    soft:  '#6B6256',
    rule:  '#3A322B',
    fineRule: 'rgba(239,230,213,0.12)',
    clay:  '#C8956A',
    olive: '#A8A085',
    accent:'#C8956A',
    onDark:'#1B1612',
  },
};

/* ─── Nav ──────────────────────────────────────────────────────────────── */
function D1Nav({ p }) {
  const link = { color: p.ink, fontSize: 13, letterSpacing: '0.01em', textDecoration: 'none' };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', padding: '32px 80px 0', color: p.ink }}>
      <div><Wordmark color={p.ink} /></div>
      <nav style={{ display: 'flex', gap: 40 }}>
        {NAV.map(n => <a key={n.label} href={n.href} style={link}>{n.label}</a>)}
      </nav>
      <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: 14 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: p.sub }}>Chicago · 41.88°N</span>
        <a style={{ ...link, padding: '9px 16px', border: `1px solid ${p.rule}`, borderRadius: 999 }}>Start a project →</a>
      </div>
    </div>
  );
}

function Meta({ p, k, v }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: p.sub }}>{k}</span>
      <span style={{ fontSize: 14, color: p.ink }}>{v}</span>
    </div>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────────── */
function D1Hero({ p }) {
  return (
    <section style={{ padding: '110px 80px 60px', color: p.ink }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'end' }}>
        <div>
          <Eyebrow color={p.sub}>Reel — Vol. 04 · 2026</Eyebrow>
          <h1 className="serif" style={{ margin: '24px 0 0', fontWeight: 400, fontSize: 132, lineHeight: 0.94, letterSpacing: '-0.02em' }}>
            Motion <br />
            with <em style={{ color: p.clay }}>intention.</em>
          </h1>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 18 }}>
          <p className="serif" style={{ margin: 0, fontSize: 26, lineHeight: 1.35, color: p.ink, maxWidth: 480 }}>
            A small motion studio in Chicago making thoughtful, type-led work for brands with something quiet to say.
          </p>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            <Meta p={p} k="Studio" v="Chicago Motion Studio" />
            <Meta p={p} k="Reel" v="2026 — Vol. 04" />
            <Meta p={p} k="Disciplines" v="Direction · Animation · Design" />
          </div>
          <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
            <a style={{ padding: '14px 22px', background: p.ink, color: p.bg, fontSize: 14, textDecoration: 'none', borderRadius: 999 }}>Watch the reel — 02:14 →</a>
            <a style={{ padding: '14px 22px', border: `1px solid ${p.rule}`, color: p.ink, fontSize: 14, textDecoration: 'none', borderRadius: 999 }}>Selected work</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Reel ─────────────────────────────────────────────────────────────── */
function D1Reel({ p }) {
  return (
    <section id="reel" style={{ padding: '40px 80px 110px', color: p.ink }}>
      <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 220px', gap: 32, alignItems: 'start' }}>
        <div style={{ paddingTop: 20 }}>
          <Eyebrow color={p.sub}>01 — Reel</Eyebrow>
          <div className="mono" style={{ marginTop: 20, fontSize: 11, color: p.sub, lineHeight: 1.8 }}>
            <div>Run · 02:14</div>
            <div>Aspect · 16:9</div>
            <div>Frames · 24fps</div>
            <div>Format · ProRes 422</div>
            <div>Score · Cole Pulice</div>
          </div>
        </div>
        <Reel tone="tone-clay" style={{ aspectRatio: '16/9', borderRadius: 2 }}>
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            <div style={{ color: '#F2EDE2', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
              <PlayGlyph size={72} color="#F2EDE2" opacity={0.92} />
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em' }}>PLAY REEL — 2026</span>
            </div>
          </div>
          <div style={{ position: 'absolute', left: 24, top: 22, color: '#F2EDE2', opacity: 0.82 }} className="mono">
            <span style={{ fontSize: 10, letterSpacing: '0.18em' }}>LIM · 04 · CHI</span>
          </div>
          <div style={{ position: 'absolute', right: 24, top: 22, color: '#F2EDE2', opacity: 0.82 }} className="mono">
            <span style={{ fontSize: 10, letterSpacing: '0.18em' }}>STUDIO REEL — 2026</span>
          </div>
          <div style={{ position: 'absolute', right: 24, bottom: 22, color: '#F2EDE2', opacity: 0.82 }} className="mono">
            <span style={{ fontSize: 10, letterSpacing: '0.18em' }}>[ 00:00 / 02:14 ]</span>
          </div>
          {/* scrubber */}
          <div style={{ position: 'absolute', left: 24, right: 24, bottom: 56, height: 1, background: 'rgba(242,237,226,0.25)' }}>
            <div style={{ width: '38%', height: '100%', background: '#F2EDE2' }} />
          </div>
        </Reel>
        <div style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="serif" style={{ fontStyle: 'italic', fontSize: 22, lineHeight: 1.25, color: p.ink }}>“A year of small films, quietly assembled.”</span>
          <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: p.sub, textTransform: 'uppercase' }}>— Studio note, Feb 2026</span>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Brand Films', 'Title Sequences', 'Product Stories', 'Identity in Motion'].map((c, i) => (
              <div key={c} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px dotted ${p.rule}`, paddingBottom: 6, fontSize: 13, color: p.ink }}>
                <span>{c}</span>
                <span className="mono" style={{ fontSize: 10, color: p.sub, letterSpacing: '0.12em' }}>0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Selected Work ────────────────────────────────────────────────────── */
function D1Work({ p }) {
  return (
    <section id="work" style={{ padding: '60px 80px 80px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 60, marginBottom: 60 }}>
        <div>
          <Eyebrow color={p.sub}>02 — Selected Work</Eyebrow>
          <h2 className="serif" style={{ margin: '18px 0 0', fontSize: 80, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em' }}>
            Recent <em style={{ color: p.clay }}>frames.</em>
          </h2>
        </div>
        <a style={{ fontSize: 14, color: p.ink, textDecoration: 'none', borderBottom: `1px solid ${p.ink}`, paddingBottom: 2 }}>Index, all years →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 60, rowGap: 100 }}>
        {WORK.map((w, i) => {
          const wide = i === 0 || i === 3 || i === 4;
          const offset = i === 1 || i === 5 ? 80 : 0;
          return (
            <div key={w.title} style={{ marginTop: offset }}>
              <Thumb tone={w.tone} style={{ aspectRatio: wide ? '16/10' : '4/5', borderRadius: 2 }}>
                <div style={{ position: 'absolute', left: 16, top: 14 }} className="mono">
                  <span style={{ fontSize: 10, letterSpacing: '0.18em', color: '#F2EDE2', opacity: 0.85 }}>0{i + 1}</span>
                </div>
                <div style={{ position: 'absolute', right: 16, top: 14 }} className="mono">
                  <span style={{ fontSize: 10, letterSpacing: '0.18em', color: '#F2EDE2', opacity: 0.75 }}>{w.kind.toUpperCase()}</span>
                </div>
                <div style={{ position: 'absolute', right: 16, bottom: 14 }} className="mono">
                  <span style={{ fontSize: 10, letterSpacing: '0.18em', color: '#F2EDE2', opacity: 0.6 }}>{w.year}</span>
                </div>
              </Thumb>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 22, paddingBottom: 14, borderBottom: `1px solid ${p.rule}` }}>
                <h3 className="serif" style={{ margin: 0, fontSize: 38, fontWeight: 400, letterSpacing: '-0.01em' }}>{w.title}</h3>
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: p.sub }}>{w.cat.toUpperCase()}</span>
              </div>
              <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 14, color: p.sub }}>{w.client} · {w.year}</span>
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', color: p.sub }}>VIEW PROJECT ↗</span>
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.55, color: p.sub, maxWidth: 520 }}>{w.blurb}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Case Studies ─────────────────────────────────────────────────────── */
function D1CaseStudies({ p }) {
  return (
    <section style={{ padding: '140px 80px 60px', color: p.ink, background: p.paper, borderTop: `1px solid ${p.rule}`, borderBottom: `1px solid ${p.rule}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 56 }}>
        <div>
          <Eyebrow color={p.sub}>03 — Case Studies</Eyebrow>
          <h2 className="serif" style={{ margin: '18px 0 0', fontSize: 72, fontWeight: 400, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
            A closer <em style={{ color: p.clay }}>look</em>.
          </h2>
        </div>
        <a style={{ fontSize: 14, color: p.ink, textDecoration: 'none', borderBottom: `1px solid ${p.ink}`, paddingBottom: 2 }}>All case studies →</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        {CASES.map((c, i) => (
          <article key={c.n} style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1.1fr 1fr' : '1fr 1.1fr', gap: 60, alignItems: 'center' }}>
            <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <Thumb tone={c.tone} style={{ aspectRatio: '5/4', borderRadius: 2 }}>
                <div style={{ position: 'absolute', left: 18, top: 16 }} className="mono">
                  <span style={{ fontSize: 10, letterSpacing: '0.2em', color: '#F2EDE2', opacity: 0.85 }}>CASE STUDY · {c.n}</span>
                </div>
                <div style={{ position: 'absolute', right: 18, top: 16 }} className="mono">
                  <span style={{ fontSize: 10, letterSpacing: '0.2em', color: '#F2EDE2', opacity: 0.7 }}>{c.runtime}</span>
                </div>
                <div style={{ position: 'absolute', left: 18, bottom: 18, color: '#F2EDE2' }}>
                  <span className="serif" style={{ fontSize: 30 }}>{c.client}</span>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', opacity: 0.8, marginTop: 4 }}>{c.tag.toUpperCase()} · {c.year}</div>
                </div>
              </Thumb>
            </div>
            <div>
              <Eyebrow color={p.sub} mark={false}>{c.client} · {c.year}</Eyebrow>
              <h3 className="serif" style={{ margin: '12px 0 28px', fontSize: 48, fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.015em' }}>
                {c.title}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {[['Challenge', c.challenge], ['Approach', c.approach], ['Result', c.result]].map(([k, v]) => (
                  <div key={k} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 24, borderTop: `1px solid ${p.rule}`, paddingTop: 14 }}>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: p.sub, textTransform: 'uppercase' }}>{k}</span>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: p.ink }}>{v}</p>
                  </div>
                ))}
              </div>
              <a style={{ display: 'inline-block', marginTop: 28, fontSize: 14, color: p.ink, textDecoration: 'none', borderBottom: `1px solid ${p.ink}`, paddingBottom: 3 }}>Read the full study →</a>
            </div>
          </article>
        ))}
      </div>
      <div style={{ marginTop: 100 }} />
    </section>
  );
}

/* ─── Studio / About ───────────────────────────────────────────────────── */
function D1Studio({ p }) {
  return (
    <section id="studio" style={{ padding: '140px 80px 80px', color: p.ink }}>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 320px', gap: 80, alignItems: 'start' }}>
        <div>
          <Eyebrow color={p.sub}>04 — Studio</Eyebrow>
          <p className="serif" style={{ marginTop: 24, fontSize: 22, fontStyle: 'italic', lineHeight: 1.4, color: p.ink, maxWidth: 280 }}>
            Founded 2018. Independent. <br />Eight people in a brick room on Fulton.
          </p>
        </div>
        <p className="serif" style={{ margin: 0, fontSize: 40, lineHeight: 1.2, color: p.ink, fontWeight: 400, letterSpacing: '-0.005em' }}>
          We are a small, independent studio working at the seam of <em style={{ color: p.clay }}>brand</em>, <em style={{ color: p.olive }}>type</em>, and motion. We make films, title sequences, and identity systems that prefer restraint over volume — and we stay close to every project from first sketch to final frame.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Eyebrow color={p.sub} mark={false}>Recently with</Eyebrow>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {['Aesop', 'Lumen Audio', 'Lindeman & Co', 'Standard Issue', 'Field Press', 'Casa Atlántico'].map(c => (
              <li key={c} style={{ fontSize: 15, color: p.ink, display: 'flex', justifyContent: 'space-between', borderBottom: `1px dotted ${p.rule}`, paddingBottom: 6 }}>
                <span>{c}</span><span className="mono" style={{ fontSize: 10, color: p.sub, letterSpacing: '0.12em' }}>2024–26</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* studio strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, marginTop: 96 }}>
        {[
          { k: 'Founded', v: '2018' },
          { k: 'Team', v: 'Eight, in-house' },
          { k: 'Address', v: '1147 W Fulton, 3F\nChicago IL 60607' },
          { k: 'Recognition', v: 'AIGA · Brand New · STA 100' },
        ].map(s => (
          <div key={s.k} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 18 }}>
            <Eyebrow color={p.sub} mark={false}>{s.k}</Eyebrow>
            <div style={{ marginTop: 8, fontSize: 16, lineHeight: 1.5, color: p.ink, whiteSpace: 'pre-line' }}>{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Capabilities ─────────────────────────────────────────────────────── */
function D1Capabilities({ p }) {
  return (
    <section style={{ padding: '120px 80px 80px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'start' }}>
        <div>
          <Eyebrow color={p.sub}>05 — Capabilities</Eyebrow>
          <h2 className="serif" style={{ margin: '18px 0 0', fontSize: 64, fontWeight: 400, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
            What the studio <em style={{ color: p.clay }}>makes</em>.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          {CAPS.map(c => (
            <div key={c.n} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="serif" style={{ fontSize: 30, color: p.ink, letterSpacing: '-0.005em' }}>{c.name}</span>
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: p.sub }}>{c.n}</span>
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.55, color: p.sub }}>{c.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process ──────────────────────────────────────────────────────────── */
function D1Process({ p }) {
  return (
    <section style={{ padding: '120px 80px 80px', color: p.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 56 }}>
        <div>
          <Eyebrow color={p.sub}>06 — Process</Eyebrow>
          <h2 className="serif" style={{ margin: '18px 0 0', fontSize: 64, fontWeight: 400, lineHeight: 1.02, letterSpacing: '-0.02em' }}>
            Four <em style={{ color: p.clay }}>movements</em>.
          </h2>
        </div>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: p.sub, textTransform: 'uppercase' }}>Avg. project · 8–10 weeks</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 40 }}>
        {PROCESS.map((s, i) => (
          <div key={s.n} style={{ borderTop: `2px solid ${p.ink}`, paddingTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="serif" style={{ fontSize: 56, fontWeight: 400, letterSpacing: '-0.02em', color: p.ink, fontStyle: 'italic' }}>{s.n}</span>
              <span className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: p.sub }}>STEP {i + 1} / 4</span>
            </div>
            <h3 className="serif" style={{ margin: '18px 0 14px', fontSize: 30, fontWeight: 400, letterSpacing: '-0.01em' }}>{s.name}</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: p.sub }}>{s.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Contact CTA ──────────────────────────────────────────────────────── */
function D1Contact({ p }) {
  return (
    <section id="contact" style={{ padding: '140px 80px 110px', color: p.ink, background: p.paper, borderTop: `1px solid ${p.rule}` }}>
      <Eyebrow color={p.sub}>07 — Inquiries</Eyebrow>
      <h2 className="serif" style={{ margin: '32px 0 56px', fontSize: 168, lineHeight: 0.94, fontWeight: 400, letterSpacing: '-0.035em', maxWidth: 1280 }}>
        Let's make <em style={{ color: p.clay }}>something</em> <br /> quietly remarkable.
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 40, borderTop: `1px solid ${p.rule}`, paddingTop: 36 }}>
        <div>
          <Eyebrow color={p.sub} mark={false}>Project inquiries</Eyebrow>
          <a className="serif" style={{ display: 'block', marginTop: 10, fontSize: 30, color: p.ink, textDecoration: 'none' }}>hello@lashin.studio</a>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Press &amp; talks</Eyebrow>
          <a className="serif" style={{ display: 'block', marginTop: 10, fontSize: 30, color: p.ink, textDecoration: 'none' }}>press@lashin.studio</a>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Studio</Eyebrow>
          <div style={{ marginTop: 10, fontSize: 16, lineHeight: 1.5, color: p.ink }}>1147 W Fulton, 3F<br />Chicago IL 60607</div>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Capacity</Eyebrow>
          <div style={{ marginTop: 10, fontSize: 16, lineHeight: 1.5, color: p.ink }}>Two slots, Spring 2026 — booking through Q3.</div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ───────────────────────────────────────────────────────────── */
function D1Footer({ p }) {
  return (
    <footer style={{ background: p.bg, color: p.ink, padding: '80px 80px 32px', borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, alignItems: 'start' }}>
        <div>
          <Wordmark color={p.ink} />
          <p className="serif" style={{ margin: '24px 0 0', fontStyle: 'italic', fontSize: 24, lineHeight: 1.35, color: p.ink, maxWidth: 380 }}>
            Thoughtful motion design <br />for brands with something quiet to say.
          </p>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Navigate</Eyebrow>
          <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Work', 'Reel', 'Case Studies', 'Studio', 'Journal', 'Contact'].map(l => <li key={l}><a style={{ fontSize: 14, color: p.ink, textDecoration: 'none' }}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Elsewhere</Eyebrow>
          <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {SOCIAL.map(l => <li key={l}><a style={{ fontSize: 14, color: p.ink, textDecoration: 'none' }}>{l} ↗</a></li>)}
          </ul>
        </div>
        <div>
          <Eyebrow color={p.sub} mark={false}>Subscribe</Eyebrow>
          <p style={{ margin: '12px 0 14px', fontSize: 13, color: p.sub, lineHeight: 1.5 }}>Two letters a year. Studio notes, new work, no noise.</p>
          <div style={{ display: 'flex', borderBottom: `1px solid ${p.rule}`, paddingBottom: 8 }}>
            <span style={{ flex: 1, fontSize: 14, color: p.sub }}>you@studio.com</span>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: p.ink, textTransform: 'uppercase' }}>Join →</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 80, paddingTop: 18, borderTop: `1px solid ${p.rule}`, color: p.sub, fontSize: 12 }} className="mono">
        <span>© LASH IN MOTION · MMXXVI</span>
        <span>STUDIO REEL · VOL. 04 — 2026</span>
        <span>CHI · 41.88°N / 87.62°W</span>
      </div>
    </footer>
  );
}

function D1({ theme }) {
  const p = D1_PALETTE[theme];
  return (
    <div className="lim-site" style={{ background: p.bg, color: p.ink }}>
      <D1Nav p={p} />
      <D1Hero p={p} />
      <D1Reel p={p} />
      <D1Work p={p} />
      <D1CaseStudies p={p} />
      <D1Studio p={p} />
      <D1Capabilities p={p} />
      <D1Process p={p} />
      <D1Contact p={p} />
      <D1Footer p={p} />
    </div>
  );
}

Object.assign(window, { D1 });
