import './About.css';

export default function About() {
    return (
        <section id="about" className="about-section">
            <div className="container about-grid">
                <div className="about-image">
                    <svg viewBox="0 0 800 500" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '16px' }}>
                        <rect width="800" height="500" rx="24" fill="#291d18" />
                        <rect x="80" y="70" width="240" height="220" rx="14" fill="#fdf8f5" opacity="0.9" />
                        <line x1="200" y1="70" x2="200" y2="290" stroke="#7c3f1d" strokeWidth="8" />
                        <line x1="80" y1="180" x2="320" y2="180" stroke="#7c3f1d" strokeWidth="8" />
                        <circle cx="560" cy="120" r="35" fill="#f59e0b" opacity="0.85" />
                        <line x1="560" y1="0" x2="560" y2="85" stroke="#d97706" strokeWidth="4" />
                        <rect x="420" y="330" width="280" height="22" rx="8" fill="#9c6644" />
                        <rect x="548" y="352" width="24" height="148" fill="#7c3f1d" />
                        <rect x="490" y="280" width="55" height="50" rx="8" fill="#ffffff" />
                        <path d="M585 330 l12-65 h46 l12 65 z" fill="#d97706" />
                        <text x="400" y="460" fontFamily="Segoe UI, sans-serif" fontSize="22" fontWeight="bold" fill="#f3d8c4" textAnchor="middle">
                            Cozy Roastery &amp; Lounge Since 2018
                        </text>
                    </svg>
                </div>
                <div className="about-content">
                    <h2>More Than Just a Coffee Shop</h2>
                    <p>
                        Founded in 2018, BrewHaven Cafe started with a simple mission: bring ethically sourced specialty coffee and warm community vibes together under one roof. Every cup is brewed to perfection by our certified baristas.
                    </p>
                    <div className="stats-grid">
                        <div className="stat-box">
                            <h3>25K+</h3>
                            <span>Happy Guests</span>
                        </div>
                        <div className="stat-box">
                            <h3>40+</h3>
                            <span>Artisan Drinks</span>
                        </div>
                        <div className="stat-box">
                            <h3>4.9★</h3>
                            <span>Customer Rating</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
