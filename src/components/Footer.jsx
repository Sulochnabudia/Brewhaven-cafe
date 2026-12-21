import { Coffee, Globe, Share2, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="logo" style={{ color: '#fff' }}>
                        <Coffee size={26} /> BrewHaven
                    </div>

                    <div className="footer-links">
                        <a href="#home">Home</a>
                        <a href="#features">Menu</a>
                        <a href="#about">About</a>
                        <a href="#testimonials">Testimonials</a>
                        <a href="#contact">Contact</a>
                    </div>

                    <div className="social-icons">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Website"><Globe size={20} /></a>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Social"><Share2 size={20} /></a>
                        <a href="mailto:hello@brewhavencafe.in" aria-label="Email"><Mail size={20} /></a>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {new Date().getFullYear()} BrewHaven Cafe. Freshly brewed with love.
                </div>
            </div>
        </footer>
    );
}

