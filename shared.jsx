// shared building blocks + content data for all 3 directions
// keep imagery as striped/gradient placeholders w/ mono captions

const Reel = ({ tone = '', children, style }) => (
  <div className={`lim-reel ${tone}`} style={style}>
    <div className="grain" />
    {children}
  </div>
);

const Thumb = ({ tone = '', style, children }) => (
  <div className={`lim-thumb ${tone}`} style={style}>
    <div className="grain" />
    {children}
  </div>
);

const PlayGlyph = ({ size = 64, color = '#fff', opacity = 0.95 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: 'block', opacity }}>
    <circle cx="32" cy="32" r="31" fill="none" stroke={color} strokeWidth="1" opacity="0.6" />
    <path d="M26 22 L44 32 L26 42 Z" fill={color} />
  </svg>
);

const PlayLine = ({ size = 80, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: 'block' }}>
    <circle cx="40" cy="40" r="39" fill="none" stroke={color} strokeWidth="1" />
    <path d="M32 26 L54 40 L32 54 Z" fill="none" stroke={color} strokeWidth="1" />
  </svg>
);

const Eyebrow = ({ children, color, mark = true, style }) => (
  <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color, display: 'inline-flex', alignItems: 'center', gap: 10, ...style }}>
    {mark && <span style={{ width: 28, height: 1, background: 'currentColor', opacity: 0.6 }} />}
    {children}
  </div>
);

const Wordmark = ({ color, weight = 500, family = 'Geist' }) => (
  <span style={{ fontFamily: family, fontWeight: weight, fontSize: 15, letterSpacing: '-0.01em', color, display: 'inline-flex', alignItems: 'baseline', gap: 8 }}>
    <span style={{ width: 7, height: 7, background: 'currentColor', borderRadius: '50%', display: 'inline-block', alignSelf: 'center' }} />
    Lash in Motion
  </span>
);

const LIM = ({ color, family = 'Archivo', weight = 800, fontSize = 16, letterSpacing = '0.06em' }) => (
  <span style={{ fontFamily: family, fontWeight: weight, fontSize, letterSpacing, color, textTransform: 'uppercase' }}>
    Lash/in/Motion
  </span>
);

// ─── content ────────────────────────────────────────────────────────────

const WORK = [
  {
    title: 'Field Notes',
    client: 'Aesop',
    year: '2025',
    kind: 'Brand Film',
    tone: 'tone-clay',
    cat: 'Direction · Animation',
    blurb: 'A two-minute film made of small, observed things — the studio handled direction, motion, type, and final grade.',
  },
  {
    title: 'Slow Hours',
    client: 'Lindeman & Co',
    year: '2025',
    kind: 'Title Sequence',
    tone: 'tone-olive',
    cat: 'Direction · Design',
    blurb: 'Opening titles for a podcast on craft and patience — typography animated to a metronome of breath and pause.',
  },
  {
    title: 'Soft Machines',
    client: 'Lumen Audio',
    year: '2024',
    kind: 'Product Film',
    tone: 'tone-ink',
    cat: 'Direction · 3D',
    blurb: 'A still, considered product film for a new line of analog studio monitors — built in 3D and finished in-camera.',
  },
  {
    title: 'Counterweight',
    client: 'Standard Issue',
    year: '2024',
    kind: 'Brand Identity',
    tone: 'tone-brick',
    cat: 'Design · Motion',
    blurb: 'A motion identity for a magazine on quiet design — a wordmark that breathes, animated across every touchpoint.',
  },
  {
    title: 'House of Letters',
    client: 'Field Press',
    year: '2024',
    kind: 'Campaign',
    tone: 'tone-mustard',
    cat: 'Direction · Type',
    blurb: 'A six-piece launch campaign for an independent type foundry, scored to a string quartet and bound by a strict grid.',
  },
  {
    title: 'Northbound',
    client: 'Casa Atlántico',
    year: '2024',
    kind: 'Brand Film',
    tone: 'tone-pine',
    cat: 'Direction · Animation',
    blurb: 'A travel-led identity film for a coastal hospitality group — patient pacing, hand-set type, soft motion.',
  },
];

const CASES = [
  {
    n: '01',
    client: 'Aesop',
    title: 'A quieter brand voice in motion.',
    tag: 'Brand System',
    year: '2025',
    runtime: '01:48',
    challenge: 'Aesop wanted a motion system that could live across film, social, and in-store — without ever raising its voice.',
    approach: 'We rebuilt the brand’s motion grammar from typography and pace alone — no transitions, no flourishes, just considered cuts.',
    result: 'A 14-piece system that runs from a 60-second hero film down to 6-second store loops, all reading as a single language.',
    tone: 'tone-clay',
  },
  {
    n: '02',
    client: 'Lumen Audio',
    title: 'Product films built for stillness.',
    tag: 'Product Story',
    year: '2024',
    runtime: '02:32',
    challenge: 'A new line of high-end studio monitors needed product films that felt cinematic, not technical — and held in long-form.',
    approach: 'We treated the products as architecture: long lenses, slow dollies, single-light moves, finished entirely in-house in 3D and color.',
    result: 'Three films, one for each model, used as the centerpiece of the launch and licensed across press, retail, and trade shows.',
    tone: 'tone-ink',
  },
  {
    n: '03',
    client: 'Standard Issue',
    title: 'A type system that breathes.',
    tag: 'Motion Identity',
    year: '2024',
    runtime: '00:42',
    challenge: 'Standard Issue’s rebrand needed a motion identity that could animate the wordmark, headlines, and section markers as one.',
    approach: 'We treated motion as a property of the typeface itself — variable axes mapped to time, with a strict 12-frame cadence.',
    result: 'A motion identity used across the magazine, its sub-publications, and its event programme — extensible by the in-house team.',
    tone: 'tone-brick',
  },
];

const CAPS = [
  { n: '01', name: 'Motion Direction',         copy: 'Creative direction and storyboarding for brand-led motion, from concept through final cut.' },
  { n: '02', name: 'Brand Films',              copy: 'Long-form films designed to live as the emotional anchor of a brand campaign or launch.' },
  { n: '03', name: 'Product Explainers',       copy: 'Cinematic product stories that prefer atmosphere over feature checklists.' },
  { n: '04', name: 'Launch Videos',            copy: 'Hero films and cutdowns for product, brand, and platform launches across web and social.' },
  { n: '05', name: 'Campaign Motion Systems',  copy: 'Modular motion systems that extend a brand across film, social, OOH, and in-store.' },
  { n: '06', name: 'Post Production',          copy: 'In-house finishing — color, grade, comp, and sound supervision — for every project we ship.' },
];

const PROCESS = [
  { n: '01', name: 'Discover',  copy: 'Weeks 1–2. Listening, reading, and mapping the territory. We arrive at a single sentence the work has to earn.' },
  { n: '02', name: 'Shape',     copy: 'Weeks 2–4. Storyboards, type tests, and motion studies. Restrained, decisive, and reviewed in a single room.' },
  { n: '03', name: 'Design',    copy: 'Weeks 4–8. Frame design, type animation, illustration, and 3D — built to a strict grid and a slow metronome.' },
  { n: '04', name: 'Deliver',   copy: 'Weeks 8–10. Color, grade, sound supervision, and a finishing pass we are willing to put our name on.' },
];

const NAV = [
  { label: 'Work',    href: '#work' },
  { label: 'Reel',    href: '#reel' },
  { label: 'Studio',  href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL = ['Vimeo', 'Are.na', 'Instagram', 'LinkedIn'];

Object.assign(window, {
  Reel, Thumb, PlayGlyph, PlayLine, Eyebrow, Wordmark, LIM,
  WORK, CASES, CAPS, PROCESS, NAV, SOCIAL,
});
