import React from 'react';
import { motion } from 'framer-motion';

import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-content"
                >
                    <h2 className="hero-greeting">Hello, I'm</h2>
                    <h1 className="hero-title">
                        <span className="gradient-text">Siva Rama Krishna Hanumanthu</span>
                    </h1>
                    <p className="hero-subtitle">
                        AI Enthusiast
                    </p>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn btn-primary">View Work</a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
