import { Coffee, Croissant, Wifi, Flame } from 'lucide-react';
import './Features.css';

const featuresData = [
    {
        id: 1,
        icon: <Coffee size={24} />,
        title: 'Signature Espresso Blends',
        description: '100% Arabica beans roasted in small batches daily for a rich, velvety crema in every cup.',
    },
    {
        id: 2,
        icon: <Croissant size={24} />,
        title: 'Fresh Artisan Bakery',
        description: 'Butter croissants, cinnamon rolls, and sourdough sandwiches baked fresh every morning.',
    },
    {
        id: 3,
        icon: <Flame size={24} />,
        title: 'Cold Brew & Pour-Over',
        description: 'Slow-steeped 18-hour cold brews and precision manual pour-overs for true coffee lovers.',
    },
    {
        id: 4,
        icon: <Wifi size={24} />,
        title: 'Work-Friendly Lounge',
        description: 'High-speed fiber Wi-Fi, plenty of power outlets, and peaceful acoustic seating.',
    },
];

function FeatureCard({ icon, title, description }) {
    return (
        <div className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default function Features() {
    return (
        <section id="features">
            <div className="container">
                <h2 className="section-title">Our Cafe Specialties</h2>
                <p className="section-subtitle">Crafted with passion, served with warmth every single day.</p>
                <div className="features-grid">
                    {featuresData.map((item) => (
                        <FeatureCard
                            key={item.id}
                            icon={item.icon}
                            title={item.title}
                            description={item.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
