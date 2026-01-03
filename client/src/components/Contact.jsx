import React, { useState } from 'react';
import axios from 'axios';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            // Using localhost for dev, in prod this should be env var
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="section-header">
                <h2 className="section-title">Get In Touch</h2>
                <div className="section-line"></div>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h3 className="info-title">Details</h3>

                    <div className="info-item">
                        <div className="info-icon"><Mail size={20} /></div>
                        <span>srkhanumanthu06@gmail.com</span>
                    </div>
                    <div className="info-item">
                        <div className="info-icon"><Phone size={20} /></div>
                        <span>+91 89785 18346</span>
                    </div>
                    <div className="info-item">
                        <div className="info-icon"><MapPin size={20} /></div>
                        <span>Chennai, India</span>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your Name"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your.email@example.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder="Your message..."
                            rows="5"
                        ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : (
                            <>Send Message <Send size={18} /></>
                        )}
                    </button>

                    {status === 'success' && <p className="success-msg">Message sent successfully!</p>}
                    {status === 'error' && <p className="error-msg">Failed to send message. Please try again.</p>}
                </form>
            </div>
        </section>
    );
};

export default Contact;
