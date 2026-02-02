export default function Header() {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Smart Home Installation Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
                Calculate 2026 smart home installation costs including devices, labor, wiring, and integration
            </p>
        </header>
    );
}
