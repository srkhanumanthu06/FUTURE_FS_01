import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import skillGapImage from '../assets/skill-gap-analyzer.png';
import supermarketImage from '../assets/supermarket-billing-system.png';
import '../styles/Projects.css';

const Projects = () => {
    // Placeholder data - ideally fetched from API or config file
    const projects = [
        {
            id: 1,
            title: 'Skill Gap Analyzer',
            description: 'A Flask-based web application that analyzes resumes against job descriptions to provide ATS scores, identify skill gaps, and suggest learning resources.',
            tags: ['Python', 'JavaScript', 'HTML', 'CSS'],
            image: skillGapImage,
            codeLink: 'https://github.com/srkhanumanthu06/Skill-Gap-Analyzer'
        },
        {
            id: 2,
            title: 'Supermarket Billing System',
            description: 'A Java-based desktop application designed to streamline supermarket operations, including product inventory management, billing, and sales reporting.',
            tags: ['Java'],
            image: supermarketImage,
            codeLink: 'https://github.com/srkhanumanthu06/supermarket-billing-system'
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="section-header">
                <h2 className="section-title">Featured Projects</h2>
                <div className="section-line"></div>
            </div>

            <div className="projects-grid">
                {projects.map((project) => (
                    <div key={project.id} className="project-card">
                        <div className="project-image">
                            <img src={project.image} alt={project.title} />
                            <div className="project-overlay">
                                <div className="project-links">
                                    {project.demoLink && (
                                        <a href={project.demoLink} className="link-btn" title="View Demo">
                                            <ExternalLink size={20} />
                                        </a>
                                    )}
                                    <a href={project.codeLink} className="link-btn" title="View Code">
                                        <Github size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map((tag, index) => (
                                    <span key={index} className="tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
