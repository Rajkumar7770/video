import React from 'react';
import './Platforms.scss';

export const Platforms: React.FC = () => {
    return (
        <div className="platforms-container">
            <div className="divider">
                <span>Open Social App to Copy Link</span>
            </div>
            <div className="platform-grid">
                <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" className="platform-btn tiktok">
                    <img src="https://simpleicons.org/icons/tiktok.svg" alt="TikTok" style={{ filter: 'invert(1)' }} />
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="platform-btn instagram">
                    <img src="https://simpleicons.org/icons/instagram.svg" alt="Instagram" style={{ filter: 'invert(1)' }} />
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="platform-btn facebook">
                    <img src="https://simpleicons.org/icons/facebook.svg" alt="Facebook" style={{ filter: 'invert(1)' }} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="platform-btn x">
                    <img src="https://simpleicons.org/icons/x.svg" alt="X" style={{ filter: 'invert(1)' }} />
                </a>
                <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" className="platform-btn pinterest">
                    <img src="https://simpleicons.org/icons/pinterest.svg" alt="Pinterest" style={{ filter: 'invert(1)' }} />
                </a>
            </div>
            <div className="platform-labels">
                <span>Tiktok</span>
                <span>Instagram</span>
                <span>Facebook</span>
                <span>x</span>
                <span>Pinterest</span>
            </div>
        </div>
    );
};
