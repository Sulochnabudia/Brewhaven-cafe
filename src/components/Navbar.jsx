import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Perks' },
    { id: 'about', label: 'About' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';
    const initial = displayName.charAt(0).toUpperCase();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            if (location.pathname !== '/') return;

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
    }, [location.pathname]);

    async function handleLogout() {
        await logout();
        setMenuOpen(false);
        navigate('/');
    }

    return (
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
                    <Coffee size={28} /> BrewHaven
                </Link>

                <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={item.id === 'home' ? '/' : `/#${item.id}`}
                                    className={location.pathname === '/' && activeSection === item.id ? 'active' : ''}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                to="/menu"
                                className={location.pathname === '/menu' ? 'active' : ''}
                                onClick={() => setMenuOpen(false)}
                            >
                                Menu
                            </Link>
                        </li>
                    </ul>

                    {menuOpen && (
                        <div className="mobile-auth-actions" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                            <button
                                type="button"
                                onClick={toggleTheme}
                                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                                className="btn btn-outline"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                            >
                                {theme === 'dark' ? <><Sun size={18} /> Light Mode</> : <><Moon size={18} /> Dark Mode</>}
                            </button>

                            {user ? (
                                <>
                                    <Link to="/dashboard" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                                        Dashboard ({displayName})
                                    </Link>
                                    <button onClick={handleLogout} className="btn btn-outline">
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="btn btn-outline" onClick={() => setMenuOpen(false)}>
                                        Log in
                                    </Link>
                                    <Link to="/signup" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                                        Sign up
                                    </Link>
                                </>
                            )}
                        </div>
                    )}
                </nav>

                <div className="desktop-cta" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="theme-toggle-btn"
                    >
                        {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
                    </button>

                    {user ? (
                        <>
                            <Link
                                to="/dashboard"
                                className="nav-user-pill"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    fontWeight: '600',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    background: 'rgba(111, 78, 55, 0.1)',
                                }}
                            >
                                <span
                                    style={{
                                        width: '28px',
                                        height: '28px',
                                        borderRadius: '50%',
                                        background: '#6f4e37',
                                        color: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.85rem',
                                    }}
                                >
                                    {initial}
                                </span>
                                <span>{displayName}</span>
                            </Link>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.45rem 0.9rem' }}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline" style={{ padding: '0.45rem 0.9rem' }}>
                                Log in
                            </Link>
                            <Link to="/signup" className="btn btn-primary" style={{ padding: '0.45rem 0.9rem' }}>
                                Sign up
                            </Link>
                        </>
                    )}
                </div>

                <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
}
