import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, MoreVertical, PauseCircle, AlertCircle } from 'lucide-react';
import { useRecoilState } from 'recoil';
import { hasNotificationState } from '../store/atoms';
import './HistoryScreen.scss';

interface HistoryItem {
    title: string;
    thumbnail: string;
    date: string;
    size: string;
    status: 'Complete' | 'Failed';
}

export const HistoryScreen: React.FC = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<'All' | 'Complete' | 'Failed'>('All');
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [hasNotification, setHasNotification] = useRecoilState(hasNotificationState);

    useEffect(() => {
        const savedHistory = localStorage.getItem('downloadHistory');
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        } else {
            // Mock data for preview if empty
            setHistory([
                {
                    title: 'Oh Mama! TETEMA (Song)',
                    thumbnail: 'https://images.unsplash.com/photo-1516280440503-6c9fa5c4a124?q=80&w=200&auto=format&fit=crop',
                    date: new Date().toLocaleDateString(),
                    size: '8.9 MB',
                    status: 'Complete'
                },
                {
                    title: 'Justin Bieber - Baby ft.',
                    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop',
                    date: new Date().toLocaleDateString(),
                    size: '192 MB',
                    status: 'Complete'
                },
                {
                    title: 'Rema, Selena Gomez',
                    thumbnail: 'https://images.unsplash.com/photo-1621618806041-0af780517f8b?q=80&w=200&auto=format&fit=crop',
                    date: 'Yesterday',
                    size: '87 MB',
                    status: 'Complete'
                },
                {
                    title: 'Oh Mama! TETEMA (Song)',
                    thumbnail: 'https://images.unsplash.com/photo-1516280440503-6c9fa5c4a124?q=80&w=200&auto=format&fit=crop',
                    date: 'Aug 26, 2025',
                    size: '8.9 MB',
                    status: 'Failed'
                }
            ]);
        }
    }, []);

    const filteredHistory = history.filter(item => {
        if (filter === 'All') return true;
        return item.status === filter;
    });

    const formatTitle = (title: string) => {
        if (title.length > 30) return title.substring(0, 30) + '...';
        return title;
    };

    return (
        <div className="history-screen">
            <header className="history-header">
                <button className="icon-btn" onClick={() => navigate('/home')}>
                    <ChevronLeft size={24} />
                </button>
                <h2>Downloads</h2>
                <button className="icon-btn" onClick={() => setHasNotification(false)}>
                    <span className="bell-wrapper">
                        <Bell size={20} />
                        {hasNotification && <span className="dot"></span>}
                    </span>
                </button>
            </header>

            <div className="segmented-control">
                <div
                    className={`segment ${filter === 'All' ? 'active' : ''}`}
                    onClick={() => setFilter('All')}
                >All</div>
                <div
                    className={`segment ${filter === 'Complete' ? 'active' : ''}`}
                    onClick={() => setFilter('Complete')}
                >Complete</div>
                <div
                    className={`segment ${filter === 'Failed' ? 'active' : ''}`}
                    onClick={() => setFilter('Failed')}
                >Failed</div>
            </div>

            <div className="history-list">
                {filteredHistory.map((item, index) => (
                    <div key={index} className="history-item-wrapper">
                        {/* Show date header if it's the first item or date changed from previous */}
                        {(index === 0 || item.date !== filteredHistory[index - 1].date) && (
                            <div className="date-header">{item.date}</div>
                        )}

                        <div className="history-card">
                            <div className="thumb-box">
                                <img src={item.thumbnail} alt={item.title} />
                            </div>
                            <div className="details">
                                <h3>{formatTitle(item.title)}</h3>
                                <p className="subtitle">Downloaded via Universal Service • MP4</p>
                                <div className="bottom-row">
                                    <span className="size">{item.size}</span>
                                    {item.status === 'Failed' ? (
                                        <span className="failed-text">Failed</span>
                                    ) : (
                                        <div className="progress-bar">
                                            <div className="fill" style={{ width: '100%' }}></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="actions">
                                {item.status === 'Complete' ? (
                                    <PauseCircle size={18} className="action-icon" />
                                ) : (
                                    <AlertCircle size={18} className="action-icon failed" />
                                )}
                                <MoreVertical size={18} className="action-icon muted" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                className="global-download-btn"
                onClick={() => navigate('/home')}
            >
                Download New Video
            </button>
        </div>
    );
};
