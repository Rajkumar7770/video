import React from 'react';
import { useRecoilState } from 'recoil';
import axios from 'axios';
import { UrlInput } from '../components/UrlInput';
import { VideoPreview } from '../components/VideoPreview';
import { Platforms } from '../components/Platforms';
import { AlertCircle, Bell } from 'lucide-react';
import { isLoadingState, isDownloadingState, videoInfoState, errorState, hasNotificationState } from '../store/atoms';
import { useNavigate } from 'react-router-dom';
import './MainScreen.scss';

const API_BASE_URL = 'http://localhost:5000/api';

export const MainScreen: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useRecoilState(isLoadingState);
    const [isDownloading, setIsDownloading] = useRecoilState(isDownloadingState);
    const [videoInfo, setVideoInfo] = useRecoilState(videoInfoState);
    const [error, setError] = useRecoilState(errorState);
    const [hasNotification, setHasNotification] = useRecoilState(hasNotificationState);

    const fetchVideoInfo = async (url: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/video/info`, { url });
            if (response.data.success) {
                let videoData = response.data.data;
                // Prepend our API base to relative proxy paths
                if (videoData.thumbnail && videoData.thumbnail.startsWith('/api/')) {
                    videoData.thumbnail = API_BASE_URL.replace('/api', '') + videoData.thumbnail;
                }
                setVideoInfo({ ...videoData, url });
            } else {
                setError(response.data.message || 'Failed to fetch video information.');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'An error occurred while fetching info.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = async (itag: number) => {
        if (!videoInfo || !videoInfo.url) return;

        setIsDownloading(true);
        setHasNotification(true);
        setError(null);
        try {
            const downloadUrl = `${API_BASE_URL}/video/download?url=${encodeURIComponent(videoInfo.url)}&itag=${itag}`;
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', '');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // Save to history locally for the History Screen
            const historyItem = {
                title: videoInfo.title,
                thumbnail: videoInfo.thumbnail,
                date: new Date().toLocaleDateString(),
                size: 'N/A', // Usually derived from content-length, hardcoded for now
                status: 'Complete'
            };
            const existingHistory = JSON.parse(localStorage.getItem('downloadHistory') || '[]');
            localStorage.setItem('downloadHistory', JSON.stringify([historyItem, ...existingHistory]));

            setTimeout(() => setIsDownloading(false), 2000);
        } catch (err: any) {
            setError('An error occurred starting the download.');
            setIsDownloading(false);

            // Log failure to history
            const historyItem = {
                title: videoInfo.title,
                thumbnail: videoInfo.thumbnail,
                date: new Date().toLocaleDateString(),
                size: 'N/A',
                status: 'Failed'
            };
            const existingHistory = JSON.parse(localStorage.getItem('downloadHistory') || '[]');
            localStorage.setItem('downloadHistory', JSON.stringify([historyItem, ...existingHistory]));
        }
    };

    return (
        <div className="main-screen">
            <header className="app-header">
                <div className="user-profile">
                    <img src="https://ui-avatars.com/api/?name=Ankur&background=8b5cf6&color=fff" alt="Profile" className="avatar" />
                    <div className="title-section">
                        <h2>Video Downloader</h2>
                        <p>Download from any platform instantly</p>
                    </div>
                </div>
                <button className="crown-btn" onClick={() => {
                    setHasNotification(false);
                    navigate('/history');
                }}>
                    <span className="bell-wrapper">
                        <Bell size={20} />
                        {hasNotification && <span className="dot"></span>}
                    </span>
                </button>
            </header>

            <main className="main-content">
                {error && (
                    <div className="error-alert">
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                )}

                <UrlInput onSubmit={fetchVideoInfo} isLoading={isLoading} />
                <Platforms />

                {videoInfo && !isLoading && (
                    <VideoPreview
                        info={videoInfo}
                        onDownload={handleDownload}
                        isDownloading={isDownloading}
                    />
                )}

                <button
                    className="global-download-btn"
                    disabled={!videoInfo || isDownloading}
                    onClick={() => {
                        if (videoInfo) {
                            const bestFormat = videoInfo.formats.find(f => f.hasVideo && f.hasAudio) || videoInfo.formats[0];
                            handleDownload(bestFormat.itag);
                        }
                    }}
                >
                    {isDownloading ? 'Downloading...' : 'Download'}
                </button>
            </main>
        </div>
    );
};
