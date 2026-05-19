// app.jsx — full-page presenter w/ direction selector + theme toggle

const { useState, useEffect } = React;

const DIRECTIONS = [
  { id: 'd1', n: '01', name: 'Editorial Reel First', component: () => window.D1 },
  { id: 'd2', n: '02', name: 'Bauhaus Motion Grid',   component: () => window.D2 },
  { id: 'd3', n: '03', name: 'Cinematic Minimal',     component: () => window.D3 },
];

function Chrome({ dir, setDir, theme, setTheme }) {
  return (
    <div className="lim-chrome" role="toolbar" aria-label="Direction & theme selector">
      <span className="lim-label">Lash in Motion · Directions</span>
      <div className="lim-tabs" role="tablist">
        {DIRECTIONS.map(d => (
          <button
            key={d.id}
            role="tab"
            aria-selected={dir === d.id}
            className={`lim-tab ${dir === d.id ? 'is-on' : ''}`}
            onClick={() => setDir(d.id)}
          >
            <span className="lim-tab-num">{d.n}</span>
            <span>{d.name}</span>
          </button>
        ))}
      </div>
      <span className="lim-divider" />
      <div className="lim-theme" role="radiogroup" aria-label="Theme">
        <button
          role="radio"
          aria-checked={theme === 'light'}
          className={theme === 'light' ? 'is-on' : ''}
          onClick={() => setTheme('light')}
        >
          <span className="dot dot-light" />
          Light
        </button>
        <button
          role="radio"
          aria-checked={theme === 'dark'}
          className={theme === 'dark' ? 'is-on' : ''}
          onClick={() => setTheme('dark')}
        >
          <span className="dot dot-dark" />
          Dark
        </button>
      </div>
    </div>
  );
}

function App() {
  const [dir, setDir] = useState(() => localStorage.getItem('lim:dir') || 'd1');
  const [theme, setTheme] = useState(() => localStorage.getItem('lim:theme') || 'light');

  useEffect(() => { localStorage.setItem('lim:dir', dir); }, [dir]);
  useEffect(() => { localStorage.setItem('lim:theme', theme); }, [theme]);

  // scroll to top whenever direction changes — feels like loading a real site
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [dir]);

  const Active =
    dir === 'd1' ? window.D1 :
    dir === 'd2' ? window.D2 :
    window.D3;

  return (
    <React.Fragment>
      {/* key forces remount so the fade animation runs each switch */}
      <Active key={`${dir}-${theme}`} theme={theme} />
      <Chrome dir={dir} setDir={setDir} theme={theme} setTheme={setTheme} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
