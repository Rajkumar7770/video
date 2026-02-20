import React, { useState } from 'react';
import './UrlInput.scss';
import { Link2, Download } from 'lucide-react';

interface UrlInputProps {
    onSubmit: (url: string) => void;
    isLoading: boolean;
}

export const UrlInput: React.FC<UrlInputProps> = ({ onSubmit, isLoading }) => {
    const [url, setUrl] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (url.trim()) {
            onSubmit(url.trim());
        }
    };

    return (
        <form className="url-input-form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
                <Link2 size={20} className="link-icon" />
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste your link here or auto-detect"
                    required
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !url.trim()}>
                    {isLoading ? (
                        <div className="spinner"></div> // simple CSS spinner
                    ) : (
                        <Download size={18} />
                    )}
                </button>
            </div>

            <p className="reminder-text">
                Reminder: Respect creators' work and intellectual property rights.
            </p>
        </form>
    );
};
