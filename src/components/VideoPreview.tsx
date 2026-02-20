import React, { useState } from 'react';
import './VideoPreview.scss';
import { Download, Share2, PlayCircle, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Format {
    itag: number;
    quality: string;
    hasVideo: boolean;
    hasAudio: boolean;
    container: string;
}

interface VideoInfo {
    title: string;
    thumbnail: string;
    duration: number;
    formats: Format[];
    platform?: string;
}

interface VideoPreviewProps {
    info: VideoInfo;
    onDownload: (itag: number) => void;
    isDownloading: boolean;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ info, onDownload, isDownloading }) => {
    const navigate = useNavigate();
    const [showCopy, setShowCopy] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(info.title ? window.location.href : '');
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
            setShowCopy(false);
        }, 2000);
    };

    // For this new clean UI, we just auto-select the best video+audio format (usually the first or 'best')
    const bestFormat = info.formats.find(f => f.hasVideo && f.hasAudio) || info.formats[0];

    const formatTitle = (title: string) => {
        if (title.length > 50) return title.substring(0, 50) + '...';
        return title;
    };

    const getUploaderInfo = () => {
        const platform = info.platform ? info.platform.toLowerCase() : 'unknown';
        const prefix = platform.charAt(0).toUpperCase() + platform.slice(1);
        return {
            name: `${prefix} User`,
            handle: `@${platform}_creator`,
            avatar: 'https://ui-avatars.com/api/?name=User&background=6366f1&color=fff' // Placeholder avatar
        };
    };

    const uploader = getUploaderInfo();

    return (
        <div className="video-card-container">
            <div className="video-card-header">
                <h2>Recently Download</h2>
                <button className="view-all-btn" onClick={() => navigate('/history')}>View all &gt;</button>
            </div>

            <div className="video-preview-card">
                <div className="card-top">
                    <div className="uploader-info">
                        <img src={uploader.avatar} alt="Avatar" className="avatar" />
                        <div className="text-info">
                            <h4>{uploader.name}</h4>
                            <p>{uploader.handle}</p>
                        </div>
                    </div>
                    <div className="action-icons">
                        <button
                            className="icon-btn"
                            onClick={() => onDownload(bestFormat.itag)}
                            disabled={isDownloading || !bestFormat}
                            title="Download Segment"
                        >
                            <Download size={18} />
                        </button>
                        <div className="share-wrapper">
                            <button
                                className="icon-btn"
                                onClick={() => setShowCopy(!showCopy)}
                                title="Share"
                            >
                                <Share2 size={18} />
                            </button>
                            {showCopy && (
                                <div className="copy-popup" onClick={handleCopyLink}>
                                    {copied ? <CheckCircle2 size={18} className="success" /> : <LinkIcon size={18} />}
                                    <span>{copied ? 'Copied!' : 'Copy link'}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="thumbnail-container">
                    <img src={info.thumbnail} alt={info.title} className="bg-blur" />
                    <img src={info.thumbnail} alt={info.title} className="main-thumb" />
                    <div className="play-overlay">
                        <PlayCircle size={40} className="play-icon" color="white" />
                    </div>
                </div>

                <div className="info-section">
                    <h3 title={info.title}>{formatTitle(info.title)}</h3>
                    <p className="description">
                        {bestFormat.quality} • {bestFormat.container.toUpperCase()}
                    </p>
                </div>
            </div>
        </div>
    );
};
