import React from 'react';
import './Hero.scss';
import { DownloadCloud } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <div className="icon-wrapper">
                    <DownloadCloud size={48} className="hero-icon" />
                </div>
                <h1>All Videos Download</h1>
                <p>One-click fast download from YouTube, Instagram, and more</p>
            </div>
        </div>
    );
};
