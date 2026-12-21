import './Hero.css';

export default function Hero() {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-grid">
                <div className="hero-content">
                    <h1>Freshly Roasted Coffee, Crafted for Your Soul</h1>
                    <p>
                        Step into BrewHaven Cafe for hand-poured single-origin espressos, warm artisan croissants, and a cozy corner to work or unwind.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">Reserve a Table</a>
                        <a href="#features" className="btn btn-secondary">Explore Menu</a>
                    </div>
                </div>
                <div className="hero-image">
                    <svg viewBox="0 0 800 500" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '16px' }}>
                        <rect width="800" height="500" rx="24" fill="#f5e6dc" />
                        <ellipse cx="400" cy="395" rx="180" ry="28" fill="#cbb09d" />
                        <path d="M510 215 h45 a45 45 0 0 1 0 90 h-45" fill="none" stroke="#ffffff" strokeWidth="24" strokeLinecap="round" />
                        <path d="M270 185 h260 v110 a110 110 0 0 1 -220 0 v-110 z" fill="#ffffff" />
                        <ellipse cx="400" cy="185" rx="130" ry="26" fill="#6f3718" />
                        <path d="M365 185 c15-12 55-12 70 0 c-15 12-55 12-70 0 z" fill="#f3d8c4" />
                        <path d="M355 135 q-15-25 0-50 M400 125 q-15-25 0-50 M445 135 q-15-25 0-50" fill="none" stroke="#9c6644" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
                        <text x="400" y="455" fontFamily="Segoe UI, sans-serif" fontSize="22" fontWeight="bold" fill="#5a2c12" textAnchor="middle">
                            Freshly Roasted Artisan Espresso
                        </text>
                    </svg>
                </div>
            </div>
        </section>
    );
}
