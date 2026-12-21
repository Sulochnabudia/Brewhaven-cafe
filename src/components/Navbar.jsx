import { useState, useEffect } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import './Navbar.css';

const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Menu & Perks' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const scrollPos = window.scrollY + 150;
            navItems.forEach((item) => {
                const section = document.getElementById(item.id);
                if (section) {
                    const top = section.offsetTop;
                    const height = section.offsetHeight;
                    if (scrollPos >= top && scrollPos < top + height) {
                        setActiveSection(item.id);
                    }
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#home" className="logo">
                    <Coffee size={28} /> BrewHaven
                </a>

                <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className={activeSection === item.id ? 'active' : ''}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    {menuOpen && (
                        <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                            Book a Table
                        </a>
                    )}
                </nav>

                <a href="#contact" className="btn btn-primary desktop-cta">
                    Book a Table
                </a>

                <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
}