import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, X } from 'lucide-react';
import '../styles/Certifications.css';

import oracleGenAiImage from '../assets/oracle-gen-ai.jpg';
import nptelJavaImage from '../assets/nptel-java.jpg';
import ciscoDataScienceImage from '../assets/cisco-data-science.png';
import jpmcForageImage from '../assets/jpmc-forage.jpg';
import geohackImage from '../assets/geohack.jpg';
import aizureHackathonImage from '../assets/aizure-hackathon.jpg';

const Certifications = () => {
    const [showAll, setShowAll] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const certifications = [
        {
            id: 1,
            title: 'Generative AI',
            issuer: 'Oracle',
            date: '2025',
            type: 'Course',
            image: oracleGenAiImage,
            link: oracleGenAiImage
        },
        {
            id: 2,
            title: 'Programming in Java',
            issuer: 'NPTEL',
            date: '2025',
            type: 'Course',
            image: nptelJavaImage,
            link: nptelJavaImage
        },
        {
            id: 3,
            title: 'Introduction to Data Science',
            issuer: 'Cisco Networking Academy',
            date: '2025',
            type: 'Course',
            image: ciscoDataScienceImage,
            link: ciscoDataScienceImage
        },
        {
            id: 4,
            title: 'Software Engineering Job Simulation',
            issuer: 'JPMorgan Chase & Co. (Forage)',
            date: '2025',
            type: 'Virtual Internship',
            image: jpmcForageImage,
            link: jpmcForageImage
        },
        {
            id: 5,
            title: 'GEOHACK 1.0 Hackathon',
            issuer: 'IEEE GRSS',
            date: '2025',
            type: 'Hackathon',
            image: geohackImage,
            link: geohackImage
        },
        {
            id: 6,
            title: 'AIZureStack Hackathon',
            issuer: 'CertifyO',
            date: '2025',
            type: 'Hackathon',
            image: aizureHackathonImage,
            link: aizureHackathonImage
        }
    ];

    const visibleCertifications = showAll ? certifications : certifications.slice(0, 3);

    const openModal = (image) => {
        setSelectedImage(image);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    };

    const closeModal = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'unset'; // Re-enable scrolling
    };

    return (
        <section id="certifications" className="certifications-section">
            <div className="section-header">
                <h2 className="section-title">Certifications</h2>
                <div className="section-line"></div>
            </div>

            <div className="certifications-grid">
                {visibleCertifications.map((cert) => (
                    <div key={cert.id} className="certification-card">
                        <div className="certification-image">
                            <img src={cert.image} alt={cert.title} />
                            <div className="certification-overlay">
                                <button
                                    className="cert-link-btn"
                                    onClick={() => openModal(cert.image)}
                                    title="View Certificate"
                                >
                                    <ExternalLink size={24} />
                                </button>
                            </div>
                        </div>
                        <div className="certification-content">
                            <span className="cert-type">{cert.type}</span>
                            <h3 className="certification-title">{cert.title}</h3>
                            <p className="certification-issuer">{cert.issuer} • {cert.date}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="view-more-container">
                <button
                    className="view-more-btn"
                    onClick={() => setShowAll(!showAll)}
                >
                    {showAll ? (
                        <>Show Less <ChevronUp size={20} /></>
                    ) : (
                        <>View More <ChevronDown size={20} /></>
                    )}
                </button>
            </div>

            {/* Image Modal */}
            {selectedImage && (
                <div className="cert-modal-overlay" onClick={closeModal}>
                    <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="cert-modal-close" onClick={closeModal} title="Close">
                            <X size={32} />
                        </button>
                        <img src={selectedImage} alt="Certificate Full View" />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Certifications;
