import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './WelcomeScreen.scss';

export const WelcomeScreen: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-screen">
            <div className="cards-animation">
                <div className="card card-back"></div>
                <div className="card card-middle"></div>
                <div className="card card-front">
                    <img src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=500" alt="Male Model" />
                </div>
            </div>

            <div className="bottom-section">
                <div className="logo-box">
                    <img src="/vite.svg" alt="Logo" />
                </div>

                <span className="badge">Snipster</span>

                <h1>All Videos Download</h1>
                <p>One-click Fast Download</p>

                <button className="next-btn" onClick={() => navigate('/home')}>
                    <ArrowRight size={24} />
                </button>

                <div className="home-indicator"></div>
            </div>
        </div>
    );
};
