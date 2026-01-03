import React, { useState } from 'react';
import { GraduationCap, Code, User } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava, FaNodeJs } from 'react-icons/fa';
import { SiC, SiCplusplus } from 'react-icons/si';
import '../styles/Resume.css';

const Resume = () => {
    const [activeTab, setActiveTab] = useState('education');

    const tabs = [
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'skills', label: 'Skills', icon: Code },
        { id: 'about', label: 'About Me', icon: User },
    ];

    return (
        <section id="about" className="resume-section">
            <div className="section-header">
                <h2 className="section-title">About Me</h2>
                <div className="section-line"></div>
            </div>

            <div className="resume-container">
                <div className="resume-tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <tab.icon size={18} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="resume-content">
                    {activeTab === 'education' && (
                        <div className="resume-card fade-in">
                            <div className="resume-item">
                                <span className="resume-date">2024 - 2028</span>
                                <h3 className="resume-role">B.Tech in Computer Science with specialization in AI-ML</h3>
                                <h4 className="resume-company">SRM Institute of Science and Technology, Kattankulathur</h4>
                            </div>
                        </div>
                    )}

                    {activeTab === 'skills' && (
                        <div className="skills-layout fade-in">
                            {/* Technical Skills Card */}
                            <div className="skills-card">
                                <h3 className="card-title">Technical Skills</h3>
                                <div className="tech-grid">
                                    <div className="tech-item">
                                        <FaHtml5 size={40} color="#E34F26" />
                                        <span>HTML5</span>
                                    </div>
                                    <div className="tech-item">
                                        <FaCss3Alt size={40} color="#1572B6" />
                                        <span>CSS3</span>
                                    </div>

                                    <div className="tech-item">
                                        <FaJs size={40} color="#F7DF1E" />
                                        <span>JavaScript</span>
                                    </div>
                                    <div className="tech-item">
                                        <FaReact size={40} color="#61DAFB" />
                                        <span>React.js</span>
                                    </div>
                                    <div className="tech-item">
                                        <FaNodeJs size={40} color="#339933" />
                                        <span>Node.js</span>
                                    </div>



                                    <div className="tech-item">
                                        <SiC size={40} color="#A8B9CC" />
                                        <span>C</span>
                                    </div>
                                    <div className="tech-item">
                                        <SiCplusplus size={40} color="#00599C" />
                                        <span>C++</span>
                                    </div>
                                    <div className="tech-item">
                                        <FaPython size={40} color="#3776AB" />
                                        <span>Python</span>
                                    </div>
                                    <div className="tech-item">
                                        <FaJava size={40} color="#007396" />
                                        <span>Java</span>
                                    </div>





                                </div>
                            </div>


                        </div>
                    )}

                    {activeTab === 'about' && (
                        <div className="resume-card fade-in about-card">
                            <p>
                                A software-enthusiastic and self-motivated CSE student passionate about building clean, responsive, and user-friendly web experiences.
                            </p>
                            <p>
                                Quick learner and problem solver eager to apply my skills in real-world projects and grow as a developer in a collaborative environment.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Resume;
