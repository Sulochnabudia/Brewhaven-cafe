import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Contact.css';

export default function Contact() {
    const { user } = useAuth();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData((prev) => ({
                ...prev,
                name: user.displayName || prev.name,
                email: user.email || prev.email,
            }));
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            setStatus({ type: 'error', text: 'Please fill in all required fields.' });
            return;
        }

        if (!emailRegex.test(formData.email)) {
            setStatus({ type: 'error', text: 'Please enter a valid email address.' });
            return;
        }

        setStatus({ type: 'success', text: 'Thank you! Your table inquiry has been received.' });
        setFormData({
            name: user?.displayName || '',
            email: user?.email || '',
            message: '',
        });
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Visit Us or Book a Table</h2>
                <p className="section-subtitle">Planning a meetup or private event? Drop us a message below.</p>

                <div className="contact-grid">
                    <form className="contact-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label>Your Name *</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address *</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Message / Booking Details *</label>
                            <textarea
                                rows="4"
                                placeholder="Tell us the date, time, or any special requests..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            />
                        </div>

                        {status.text && (
                            <div className={`status-msg ${status.type}`}>{status.text}</div>
                        )}

                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>

                    <div className="contact-details">
                        <h3>Cafe Location &amp; Hours</h3>
                        <div className="detail-item">
                            <MapPin color="#060301" /> <span>42 Roast Street, C-Scheme, Jaipur</span>
                        </div>
                        <div className="detail-item">
                            <Clock color="#060301" /> <span>Mon – Sun: 8:00 AM – 10:30 PM</span>
                        </div>
                        <div className="detail-item">
                            <Phone color="#060301" /> <span>+91 98765 43210</span>
                        </div>
                        <div className="detail-item">
                            <Mail color="#060301" /> <span>hello@brewhavencafe.in</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}