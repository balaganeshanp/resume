import { MotionConfig } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTheme } from '@/hooks/useTheme';

const TOKEN_SWATCHES = [
  { label: 'Canvas', token: '--bg-canvas' },
  { label: 'Surface', token: '--bg-surface' },
  { label: 'Elevated', token: '--bg-surface-elevated' },
  { label: 'Accent', token: '--accent-primary' },
  { label: 'Status', token: '--accent-secondary' },
];

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <main
        id="main-content"
        className="container"
        style={{ minHeight: '100vh', display: 'grid', alignContent: 'center', gap: '2rem' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <p
              className="mono"
              style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}
            >
              Milestone 3 · Design System &amp; Theme Tokens
            </p>
            <h1>Balaganeshan P</h1>
            <p style={{ marginTop: '0.5rem', maxWidth: '40rem' }}>
              Full Stack Software Developer — SCSS custom properties, fluid typography,
              reduced-motion defaults, and persisted dark/light theming are active.
            </p>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        <section
          aria-label="Active color tokens"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem',
          }}
        >
          {TOKEN_SWATCHES.map(({ label, token }) => (
            <div
              key={token}
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.875rem',
                display: 'grid',
                gap: '0.5rem',
              }}
            >
              <span
                style={{
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: `var(${token})`,
                  border: '1px solid var(--border-subtle)',
                }}
              />
              <strong style={{ fontSize: '0.875rem' }}>{label}</strong>
              <code style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{token}</code>
            </div>
          ))}
        </section>
      </main>
    </MotionConfig>
  );
}
