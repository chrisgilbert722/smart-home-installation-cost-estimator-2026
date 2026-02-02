export default function Footer() {
    return (
        <footer style={{ textAlign: 'center', padding: 'var(--space-6) 0', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            <p>&copy; 2026 Scenario Calculators. All rights reserved.</p>
            <p style={{ marginTop: 'var(--space-2)' }}>
                <a href="https://scenariocalculators.com/privacy" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Privacy Policy</a>
                {' | '}
                <a href="https://scenariocalculators.com/terms" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>Terms of Service</a>
            </p>
        </footer>
    );
}
