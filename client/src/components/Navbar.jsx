import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Linkedin, Github, Instagram } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">Siva Rama Krishna</Link>

                <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </div>

                <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" onClick={() => setIsOpen(false)}>About</a>
                    </li>
                    <li className="nav-item">
                        <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
                    </li>
                    <li className="nav-item">
                        <a href="#certifications" onClick={() => setIsOpen(false)}>Certifications</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
                    </li>
                </ul>
                <div className="nav-socials">
                    <a href="https://www.linkedin.com/in/siva-rama-krishna-hanumanthu-670611320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
                    <a href="https://github.com/srkhanumanthu06" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
                    <a href="https://www.instagram.com/_sivaaaa_._?igsh=MzNlaHlla204ZXFh" target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
