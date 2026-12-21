import './Testimonials.css';

const testimonialsData = [
    {
        id: 1,
        name: 'Ananya Sharma',
        role: 'Freelance Writer',
        initials: 'AS',
        quote: '“The hazelnut cappuccino and almond croissant are unbeatable! My favorite spot to write every morning.”',
    },
    {
        id: 2,
        name: 'Kabir Verma',
        role: 'UI/UX Designer',
        initials: 'KV',
        quote: '“Fast Wi-Fi, calm music, and the best cold brew in town. BrewHaven feels like a second home.”',
    },
    {
        id: 3,
        name: 'Meera Joshi',
        role: 'Coffee Enthusiast',
        initials: 'MJ',
        quote: '“You can truly taste the freshness in their beans. The baristas always greet you with a genuine smile.”',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials">
            <div className="container">
                <h2 className="section-title">What Our Regulars Say</h2>
                <p className="section-subtitle">Stories from coffee lovers who visit BrewHaven every day.</p>
                <div className="testimonials-grid">
                    {testimonialsData.map((t) => (
                        <div className="testimonial-card" key={t.id}>
                            <div className="user-info">
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: '#7c3f1d',
                                        color: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold',
                                    }}
                                >
                                    {t.initials}
                                </div>
                                <div>
                                    <h4>{t.name}</h4>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                            <p>{t.quote}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
