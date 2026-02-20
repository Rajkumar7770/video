import { atom } from 'recoil';

export interface Format {
    itag: number;
    quality: string;
    hasVideo: boolean;
    hasAudio: boolean;
    container: string;
}

export interface VideoInfo {
    title: string;
    thumbnail: string;
    duration: number;
    formats: Format[];
    url: string;
}

export const isLoadingState = atom<boolean>({
    key: 'isLoadingState',
    default: false,
});

export const isDownloadingState = atom<boolean>({
    key: 'isDownloadingState',
    default: false,
});

export const videoInfoState = atom<VideoInfo | null>({
    key: 'videoInfoState',
    default: null,
});

export const errorState = atom<string | null>({
    key: 'errorState',
    default: null,
});

export const urlInputState = atom<string>({
    key: 'urlInputState',
    default: '',
});

export const selectedItagState = atom<number>({
    key: 'selectedItagState',
    default: 0,
});

export const hasNotificationState = atom<boolean>({
    key: 'hasNotificationState',
    default: false,
});
