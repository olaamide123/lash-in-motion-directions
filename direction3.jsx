// DIRECTION 3 — Cinematic Minimal Studio
// most video-led, immersive, atmospheric, film-poster typography
// full homepage: nav → hero(full-bleed reel) → reel section → work → case studies → studio → capabilities → process → contact → footer

const D3_PALETTE = {
  light: {
    bg:    '#EFEAE1',
    paper: '#E3DDD0',
    chip:  '#DAD3C2',
    ink:   '#101010',
    sub:   '#5C544A',
    rule:  'rgba(16,16,16,0.18)',
    fineRule: 'rgba(16,16,16,0.08)',
    amber: '#B8753A',
    onDark:'#EFEAE1',
  },
  dark: {
    bg:    '#14110C',
    paper: '#1B1712',
    chip:  '#23201A',
    ink:   '#EFE5D2',
    sub:   '#857A66',
    rule:  'rgba(239,229,210,0.16)',
    fineRule: 'rgba(239,229,210,0.08)',
    amber: '#D89554',
    onDark:'#14110C',
  },
};

/* ─── Nav ──────────────────────────────────────────────────────────────── */
function D3Nav({ p, overlay = false }) {
  const link = { color: overlay ? '#EFE5D2' : p.ink, fontSize: 13, letterSpacing: '0.01em', textDecoration: 'none' };
  return (
    <div style={{ position: overlay ? 'absolute' : 'static', top: 0, left: 0, right: 0, zIndex: 10, padding: '28px 64px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', color: overlay ? '#EFE5D2' : p.ink }}>
      <div className="brico" style={{ fontWeight: 600, fontSize: 16, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 22, height: 22, border: `1px solid ${overlay ? '#EFE5D2' : p.ink}`, borderRadius: '50%', display: 'inline-block', position: 'relative' }}>
          <span style={{ position: 'absolute', inset: 6, background: overlay ? '#EFE5D2' : p.ink, borderRadius: '50%' }} />
        </span>
        Lash in Motion
      </div>
      <nav className="brico" style={{ display: 'flex', gap: 32, fontSize: 13 }}>
        {NAV.map(n => <a key={n.label} href={n.href} style={link}>{n.label}</a>)}
      </nav>
      <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: 18 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: overlay ? 'rgba(239,229,210,0.7)' : p.sub }}>Chicago · MMXXVI</span>
        <a className="brico" style={{ ...link, padding: '10px 18px', border: `1px solid ${overlay ? 'rgba(239,229,210,0.4)' : p.rule}`, borderRadius: 999 }}>Start a project →</a>
      </div>
    </div>
  );
}

/* ─── Hero (full-bleed reel) ───────────────────────────────────────────── */
function D3Hero({ p, theme }) {
  return (
    <section style={{ position: 'relative', height: 980, color: p.ink, overflow: 'hidden' }}>
      <Reel tone="tone-amber" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: theme === 'light'
            ? 'linear-gradient(180deg, rgba(239,234,225,0.05) 0%, rgba(239,234,225,0.0) 30%, rgba(239,234,225,0.3) 75%, rgba(239,234,225,0.96) 100%)'
            : 'linear-gradient(180deg, rgba(20,17,12,0.2) 0%, rgba(20,17,12,0.0) 30%, rgba(20,17,12,0.5) 75%, rgba(20,17,12,1) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
      </Reel>

      <D3Nav p={p} overlay />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 64px 110px', color: '#EFE5D2' }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 28, display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 36, height: 1, background: '#EFE5D2', opacity: 0.6 }} />
          Chicago Motion Studio · Reel 2026
        </div>
        <h1 className="brico" style={{ margin: 0, fontWeight: 500, fontSize: 168, lineHeight: 0.92, letterSpacing: '-0.04em', maxWidth: 1180 }}>
          Motion that <br />
          feels <span style={{ fontStyle: 'italic', fontWeight: 300 }}>considered.</span>
        </h1>
        <p className="brico" style={{ margin: '32px 0 0', maxWidth: 600, fontSize: 19, lineHeight: 1.5, opacity: 0.88 }}>
          A small studio for cinematic brand motion — built around long takes, restrained typography, and films that hold in stillness.
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 56 }}>
          <div style={{ display: 'flex', gap: 48 }} className="mono">
            {[
              ['REEL',   '02:14'],
              ['ASPECT', '2.39:1'],
              ['SCORE',  'Cole Pulice'],
              ['YEAR',   'MMXXVI'],
              ['DISC.',  'Direction · Animation · Design'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 10, letterSpacing: '0.22em', opacity: 0.7 }}>{k}</span>
                <span style={{ fontSize: 12, letterSpacing: '0.04em' }}>{v}</span>
              </div>
            ))}
          </div>
          <button style={{ display: 'inline-flex', alignItems: 'center', gap: 16, background: 'transparent', border: '1px solid rgba(239,229,210,0.5)', color: '#EFE5D2', padding: '14px 22px 14px 16px', borderRadius: 999, fontSize: 13, fontFamily: 'inherit', cursor: 'pointer' }}>
            <span style={{ width: 28, height: 28, border: '1px solid #EFE5D2', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '7px solid #EFE5D2', borderTop: '4px solid transparent', borderBottom: '4px solid transparent', marginLeft: 2 }} />
            </span>
            <span className="brico">Play reel · 02:14</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Reel section (dedicated) ─────────────────────────────────────────── */
function D3ReelSection({ p }) {
  return (
    <section id="reel" style={{ padding: '140px 64px 80px', color: p.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
        <div>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Studio Reel</span>
          <h2 className="brico" style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 96, letterSpacing: '-0.035em', lineHeight: 1 }}>
            Reel 2026.
          </h2>
        </div>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textAlign: 'right', textTransform: 'uppercase', lineHeight: 1.7 }}>
          <div>02:14 · 16:9 · 24fps</div>
          <div>Score · Cole Pulice</div>
          <div>Edit · LIM Studio</div>
        </div>
      </div>
      <Reel tone="tone-ink" style={{ aspectRatio: '21/9', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#EFE5D2' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <span style={{ width: 100, height: 100, border: '1px solid #EFE5D2', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '22px solid #EFE5D2', borderTop: '14px solid transparent', borderBottom: '14px solid transparent', marginLeft: 6 }} />
            </span>
            <span className="brico" style={{ fontSize: 22, fontWeight: 400, letterSpacing: '0.02em' }}>Play the 2026 reel</span>
          </div>
        </div>
        <div className="mono" style={{ position: 'absolute', left: 24, top: 22, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>LIM · REEL — 2026 · VOL. 04</div>
        <div className="mono" style={{ position: 'absolute', right: 24, top: 22, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>00:00 / 02:14</div>
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 56, height: 1, background: 'rgba(239,229,210,0.25)' }}>
          <div style={{ width: '38%', height: '100%', background: '#EFE5D2' }} />
        </div>
        <div className="mono" style={{ position: 'absolute', left: 24, bottom: 26, color: '#EFE5D2', opacity: 0.6, fontSize: 11, letterSpacing: '0.22em' }}>SCENE 04 / FIELD NOTES</div>
        <div className="mono" style={{ position: 'absolute', right: 24, bottom: 26, color: '#EFE5D2', opacity: 0.6, fontSize: 11, letterSpacing: '0.22em' }}>2.39:1 · PRORES 422</div>
      </Reel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, marginTop: 32 }}>
        {[
          { k: 'Featured', v: 'Aesop, Lumen Audio, Lindeman & Co, Standard Issue' },
          { k: 'Disciplines', v: 'Direction · Animation · Design · 3D · Color' },
          { k: 'Format', v: 'Long-form films, titles, identity systems' },
          { k: 'Recognition', v: 'AIGA · Brand New · STA 100' },
        ].map(c => (
          <div key={c.k} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 14 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{c.k}</div>
            <div className="brico" style={{ marginTop: 8, fontSize: 16, lineHeight: 1.45 }}>{c.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Studio / About ───────────────────────────────────────────────────── */
function D3Studio({ p }) {
  return (
    <section id="studio" style={{ padding: '140px 64px 80px', color: p.ink }}>
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1.4fr 1fr', gap: 60, alignItems: 'start' }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Studio</span>
        <h2 className="brico" style={{ margin: 0, fontWeight: 500, fontSize: 52, lineHeight: 1.12, letterSpacing: '-0.025em', color: p.ink }}>
          A small studio for cinematic brand motion, working from Chicago with brands and directors worldwide. We make films built for stillness — not for noise.
        </h2>
        <div>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: p.sub }}>
            Lash in Motion was founded in 2018 around a quiet idea: that brand motion should be slower than it usually is, and more carefully designed. We work with a small senior team, in close partnership with our clients, and we finish every film in-house — color, sound, and grade.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 28 }}>
            {[['Est.', '2018'], ['Team', 'Eight, in-house'], ['Studio', 'Chicago, IL'], ['Booking', 'Spring 2026']].map(([k, v]) => (
              <div key={k} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 10 }}>
                <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{k}</span>
                <div className="brico" style={{ fontSize: 18, marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Selected Work ────────────────────────────────────────────────────── */
function D3Work({ p }) {
  return (
    <section id="work" style={{ padding: '80px 64px 60px', color: p.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
        <div>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Selected Work</span>
          <h2 className="brico" style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 96, letterSpacing: '-0.035em', lineHeight: 1 }}>
            Films, framed.
          </h2>
        </div>
        <a className="brico" style={{ fontSize: 16, color: p.ink, textDecoration: 'none', borderBottom: `1px solid ${p.ink}`, paddingBottom: 4 }}>All projects ↗</a>
      </div>

      {/* hero film */}
      <div style={{ marginBottom: 80 }}>
        <Thumb tone={WORK[0].tone} style={{ aspectRatio: '21/9' }}>
          <div className="mono" style={{ position: 'absolute', left: 24, top: 22, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>01 / FIELD NOTES</div>
          <div className="mono" style={{ position: 'absolute', right: 24, top: 22, color: '#EFE5D2', opacity: 0.7, fontSize: 11, letterSpacing: '0.22em' }}>01:48 · 2025</div>
          <div style={{ position: 'absolute', left: 24, bottom: 24, color: '#EFE5D2', maxWidth: 540 }}>
            <div className="brico" style={{ fontSize: 56, fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1 }}>Field Notes</div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', opacity: 0.75, marginTop: 8 }}>{WORK[0].client} · {WORK[0].kind.toUpperCase()} · {WORK[0].cat.toUpperCase()}</div>
            <p className="brico" style={{ margin: '16px 0 0', fontSize: 15, opacity: 0.85, lineHeight: 1.5 }}>{WORK[0].blurb}</p>
          </div>
          <div style={{ position: 'absolute', right: 24, bottom: 24, color: '#EFE5D2', display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 13 }} className="brico">
            <span style={{ width: 34, height: 34, border: '1px solid #EFE5D2', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 0, height: 0, borderLeft: '7px solid #EFE5D2', borderTop: '5px solid transparent', borderBottom: '5px solid transparent', marginLeft: 2 }} />
            </span>
            Preview
          </div>
        </Thumb>
      </div>

      {/* paired offset films */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 40 }}>
        {WORK.slice(1, 3).map((w, i) => (
          <div key={w.title} style={{ marginTop: i === 1 ? 120 : 0 }}>
            <Thumb tone={w.tone} style={{ aspectRatio: i === 0 ? '16/10' : '4/5' }}>
              <div className="mono" style={{ position: 'absolute', left: 18, top: 16, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>0{i + 2} / {w.title.toUpperCase()}</div>
              <div className="mono" style={{ position: 'absolute', right: 18, top: 16, color: '#EFE5D2', opacity: 0.7, fontSize: 11, letterSpacing: '0.22em' }}>{w.year}</div>
            </Thumb>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 24 }}>
              <h3 className="brico" style={{ margin: 0, fontSize: 36, fontWeight: 500, letterSpacing: '-0.02em' }}>{w.title}</h3>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{w.kind}</span>
            </div>
            <div className="mono" style={{ marginTop: 6, fontSize: 11, letterSpacing: '0.16em', color: p.sub, textTransform: 'uppercase' }}>{w.client} · {w.year}</div>
            <p className="brico" style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.55, color: p.sub, maxWidth: 460 }}>{w.blurb}</p>
          </div>
        ))}
      </div>

      {/* cinematic strip */}
      <div style={{ marginTop: 100 }}>
        <Thumb tone={WORK[3].tone} style={{ aspectRatio: '32/11' }}>
          <div className="mono" style={{ position: 'absolute', left: 24, top: 20, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>04 / COUNTERWEIGHT</div>
          <div className="mono" style={{ position: 'absolute', right: 24, top: 20, color: '#EFE5D2', opacity: 0.7, fontSize: 11, letterSpacing: '0.22em' }}>2024 · STANDARD ISSUE</div>
          <div style={{ position: 'absolute', left: 24, bottom: 22, color: '#EFE5D2', maxWidth: 600 }}>
            <div className="brico" style={{ fontSize: 44, fontWeight: 400, letterSpacing: '-0.02em' }}>Counterweight</div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', opacity: 0.75, marginTop: 6 }}>{WORK[3].kind.toUpperCase()} · {WORK[3].cat.toUpperCase()}</div>
            <p className="brico" style={{ margin: '12px 0 0', fontSize: 14, opacity: 0.8, lineHeight: 1.5 }}>{WORK[3].blurb}</p>
          </div>
        </Thumb>
      </div>

      {/* additional pair */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 40, marginTop: 80 }}>
        {WORK.slice(4, 6).map((w, i) => (
          <div key={w.title} style={{ marginTop: i === 0 ? 60 : 0 }}>
            <Thumb tone={w.tone} style={{ aspectRatio: i === 0 ? '4/5' : '16/10' }}>
              <div className="mono" style={{ position: 'absolute', left: 18, top: 16, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>0{i + 5} / {w.title.toUpperCase()}</div>
              <div className="mono" style={{ position: 'absolute', right: 18, top: 16, color: '#EFE5D2', opacity: 0.7, fontSize: 11, letterSpacing: '0.22em' }}>{w.year}</div>
            </Thumb>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 24 }}>
              <h3 className="brico" style={{ margin: 0, fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>{w.title}</h3>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{w.kind}</span>
            </div>
            <div className="mono" style={{ marginTop: 6, fontSize: 11, letterSpacing: '0.16em', color: p.sub, textTransform: 'uppercase' }}>{w.client} · {w.year}</div>
            <p className="brico" style={{ margin: '14px 0 0', fontSize: 15, lineHeight: 1.55, color: p.sub, maxWidth: 480 }}>{w.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Case Studies ─────────────────────────────────────────────────────── */
function D3CaseStudies({ p }) {
  return (
    <section style={{ padding: '140px 64px 60px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
        <div>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Case Studies</span>
          <h2 className="brico" style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 84, letterSpacing: '-0.035em', lineHeight: 1 }}>
            A closer look.
          </h2>
        </div>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{CASES.length} entries</span>
      </div>

      {/* first two as long horizontal articles */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        {CASES.slice(0, 2).map((c, i) => (
          <article key={c.n} style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr', gap: 48, alignItems: 'stretch' }}>
            <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <Thumb tone={c.tone} style={{ aspectRatio: '5/4', height: '100%' }}>
                <div className="mono" style={{ position: 'absolute', left: 18, top: 16, color: '#EFE5D2', opacity: 0.85, fontSize: 11, letterSpacing: '0.22em' }}>CASE STUDY · {c.n}</div>
                <div className="mono" style={{ position: 'absolute', right: 18, top: 16, color: '#EFE5D2', opacity: 0.7, fontSize: 11, letterSpacing: '0.22em' }}>{c.runtime}</div>
                <div style={{ position: 'absolute', left: 18, bottom: 18, color: '#EFE5D2' }}>
                  <div className="brico" style={{ fontSize: 48, fontWeight: 400, letterSpacing: '-0.025em' }}>{c.client}</div>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', opacity: 0.8, marginTop: 4 }}>{c.tag.toUpperCase()} · {c.year}</div>
                </div>
              </Thumb>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '8px 0' }}>
              <div>
                <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{c.client} · {c.year}</span>
                <h3 className="brico" style={{ margin: '14px 0 28px', fontSize: 44, fontWeight: 500, lineHeight: 1.05, letterSpacing: '-0.02em', color: p.ink }}>{c.title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {[['Challenge', c.challenge], ['Approach', c.approach], ['Result', c.result]].map(([k, v]) => (
                    <div key={k} style={{ borderTop: `1px solid ${p.rule}`, paddingTop: 14, display: 'grid', gridTemplateColumns: '120px 1fr', gap: 20 }}>
                      <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>{k}</span>
                      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: p.ink }}>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
              <a className="mono" style={{ display: 'inline-block', marginTop: 32, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: p.ink, borderBottom: `1px solid ${p.ink}`, paddingBottom: 3, alignSelf: 'flex-start' }}>Read full study ↗</a>
            </div>
          </article>
        ))}
      </div>

      {/* third as compact card */}
      <article style={{ marginTop: 60, padding: '32px 0', borderTop: `1px solid ${p.rule}`, borderBottom: `1px solid ${p.rule}`, display: 'grid', gridTemplateColumns: '120px 280px 1fr 200px', gap: 32, alignItems: 'center' }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>CASE · {CASES[2].n}</span>
        <span className="brico" style={{ fontSize: 28, letterSpacing: '-0.015em' }}>{CASES[2].client}</span>
        <h4 className="brico" style={{ margin: 0, fontSize: 22, fontWeight: 500, letterSpacing: '-0.01em' }}>{CASES[2].title}</h4>
        <a className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.ink, textTransform: 'uppercase', textAlign: 'right', textDecoration: 'none' }}>Read ↗</a>
      </article>
    </section>
  );
}

/* ─── Capabilities ─────────────────────────────────────────────────────── */
function D3Capabilities({ p }) {
  return (
    <section style={{ padding: '140px 64px 80px', color: p.ink, borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, alignItems: 'start' }}>
        <div>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Capabilities</span>
          <h2 className="brico" style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 72, letterSpacing: '-0.035em', lineHeight: 1 }}>
            Quietly <br />
            <span style={{ fontStyle: 'italic', fontWeight: 300, color: p.amber }}>crafted.</span>
          </h2>
          <p style={{ marginTop: 28, fontSize: 16, lineHeight: 1.6, color: p.sub, maxWidth: 360 }}>
            Six disciplines, kept in-house, so the work that ships looks like the work that was sketched.
          </p>
        </div>
        <div>
          {CAPS.map((c, i) => (
            <div key={c.n} style={{ display: 'grid', gridTemplateColumns: '60px 240px 1fr 80px', gap: 32, alignItems: 'baseline', padding: '28px 0', borderTop: i === 0 ? `1px solid ${p.rule}` : 'none', borderBottom: `1px solid ${p.rule}` }}>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub }}>{c.n}</span>
              <h3 className="brico" style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: '-0.015em' }}>{c.name}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: p.sub }}>{c.copy}</p>
              <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase', textAlign: 'right' }}>↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process ──────────────────────────────────────────────────────────── */
function D3Process({ p }) {
  return (
    <section style={{ padding: '140px 64px 80px', color: p.ink }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
        <div>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Process</span>
          <h2 className="brico" style={{ margin: '20px 0 0', fontWeight: 500, fontSize: 84, letterSpacing: '-0.035em', lineHeight: 1 }}>
            Four <span style={{ fontStyle: 'italic', fontWeight: 300, color: p.amber }}>movements</span>.
          </h2>
        </div>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>Avg. project · 8–10 weeks</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: `1px solid ${p.rule}` }}>
        {PROCESS.map((s, i) => (
          <div key={s.n} style={{ padding: '32px 24px 36px', borderRight: i < 3 ? `1px solid ${p.rule}` : 'none', borderBottom: `1px solid ${p.rule}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="brico" style={{ fontSize: 72, fontWeight: 300, fontStyle: 'italic', letterSpacing: '-0.04em', color: p.amber, lineHeight: 1 }}>{s.n}</span>
              <span className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub }}>STEP {i + 1}/4</span>
            </div>
            <h3 className="brico" style={{ margin: '24px 0 12px', fontSize: 26, fontWeight: 500, letterSpacing: '-0.015em' }}>{s.name}</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: p.sub }}>{s.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Contact CTA ──────────────────────────────────────────────────────── */
function D3Contact({ p, theme }) {
  return (
    <section id="contact" style={{ position: 'relative', marginTop: 60, color: p.ink, overflow: 'hidden' }}>
      <Reel tone={theme === 'light' ? 'tone-paper' : 'tone-amber'} style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: theme === 'light'
          ? 'linear-gradient(180deg, rgba(239,234,225,0.4), rgba(239,234,225,0.92))'
          : 'linear-gradient(180deg, rgba(20,17,12,0.5), rgba(20,17,12,0.98))' }} />
      </Reel>
      <div style={{ position: 'relative', padding: '140px 64px 80px' }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase' }}>— Contact</span>
        <h2 className="brico" style={{ margin: '32px 0 56px', fontWeight: 500, fontSize: 160, lineHeight: 0.94, letterSpacing: '-0.04em', maxWidth: 1240 }}>
          Have a film <br />
          <span style={{ fontStyle: 'italic', fontWeight: 300, color: p.amber }}>in mind?</span>
        </h2>
        <p className="brico" style={{ margin: '0 0 36px', maxWidth: 560, fontSize: 19, lineHeight: 1.55, color: p.sub }}>
          We take on a small number of projects each year. Send a sentence about what you're making and we'll write back within a week.
        </p>
        <div style={{ display: 'flex', gap: 14, marginBottom: 56 }}>
          <a className="brico" style={{ padding: '16px 26px', background: p.ink, color: p.bg, fontSize: 15, textDecoration: 'none', borderRadius: 999 }}>Start a project →</a>
          <a className="brico" style={{ padding: '16px 26px', border: `1px solid ${p.rule}`, color: p.ink, fontSize: 15, textDecoration: 'none', borderRadius: 999 }}>Book an intro call</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, borderTop: `1px solid ${p.rule}`, paddingTop: 28 }}>
          <D3Cell p={p} k="Project" v="hello@lashin.studio" big />
          <D3Cell p={p} k="Press" v="press@lashin.studio" />
          <D3Cell p={p} k="Studio" v={'1147 W Fulton, 3F\nChicago IL 60607'} />
          <D3Cell p={p} k="Now booking" v="Two slots, Spring 2026" />
        </div>
      </div>
    </section>
  );
}

function D3Cell({ p, k, v, big = false }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase', marginBottom: 10 }}>{k}</div>
      <div className="brico" style={{ fontSize: big ? 30 : 17, lineHeight: 1.35, fontWeight: big ? 500 : 400, whiteSpace: 'pre-line', letterSpacing: big ? '-0.015em' : 0 }}>{v}</div>
    </div>
  );
}

/* ─── Footer ───────────────────────────────────────────────────────────── */
function D3Footer({ p }) {
  return (
    <footer style={{ background: p.bg, color: p.ink, padding: '72px 64px 32px', borderTop: `1px solid ${p.rule}` }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, alignItems: 'start' }}>
        <div>
          <div className="brico" style={{ fontWeight: 600, fontSize: 22, letterSpacing: '-0.015em', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 24, height: 24, border: `1px solid ${p.ink}`, borderRadius: '50%', display: 'inline-block', position: 'relative' }}>
              <span style={{ position: 'absolute', inset: 6, background: p.ink, borderRadius: '50%' }} />
            </span>
            Lash in Motion
          </div>
          <p className="brico" style={{ margin: '22px 0 0', fontSize: 18, lineHeight: 1.45, color: p.ink, maxWidth: 360 }}>
            Cinematic brand motion, quietly crafted in Chicago.
          </p>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Navigate</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Work', 'Reel', 'Case Studies', 'Studio', 'Process', 'Contact'].map(l => <li key={l}><a className="brico" style={{ fontSize: 14, color: p.ink, textDecoration: 'none' }}>{l}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Elsewhere</div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {SOCIAL.map(l => <li key={l}><a className="brico" style={{ fontSize: 14, color: p.ink, textDecoration: 'none' }}>{l} ↗</a></li>)}
          </ul>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: p.sub, textTransform: 'uppercase', marginBottom: 14 }}>Studio</div>
          <p className="brico" style={{ margin: 0, fontSize: 14, color: p.ink, lineHeight: 1.5 }}>
            1147 W Fulton, 3F<br />Chicago IL 60607<br />hello@lashin.studio
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 72, paddingTop: 18, borderTop: `1px solid ${p.rule}`, color: p.sub }} className="mono">
        <span style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase' }}>© Lash in Motion · MMXXVI</span>
        <span style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase' }}>Reel — 2026 · Vol. 04</span>
        <span style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase' }}>41.88°N / 87.62°W</span>
      </div>
    </footer>
  );
}

function D3({ theme }) {
  const p = D3_PALETTE[theme];
  return (
    <div className="lim-site" style={{ background: p.bg, color: p.ink }}>
      <D3Hero p={p} theme={theme} />
      <D3ReelSection p={p} />
      <D3Studio p={p} />
      <D3Work p={p} />
      <D3CaseStudies p={p} />
      <D3Capabilities p={p} />
      <D3Process p={p} />
      <D3Contact p={p} theme={theme} />
      <D3Footer p={p} />
    </div>
  );
}

Object.assign(window, { D3 });
