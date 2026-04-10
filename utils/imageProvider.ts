import { ProjectConfig } from '../types';

export const getImageUrl = (keyword: string, config?: ProjectConfig | null): string => {
    const quality = config?.imageQuality || 'Standard';
    // LoremFlickr works great with comma-separated keywords
    const formattedKeyword = keyword.trim().replace(/\s+/g, ',');

    if (quality === 'High Resolution') {
        return `https://loremflickr.com/1920/1080/${formattedKeyword}?random=1`;
    }
    if (quality === 'Artistic') {
        return `https://loremflickr.com/1600/900/${formattedKeyword},art?random=1`;
    }

    // Standard
    return `https://loremflickr.com/1200/800/${formattedKeyword}?random=1`;
};

export const getFallbackImageUrl = (keyword: string): string => {
    const formattedKeyword = keyword.trim().replace(/\s+/g, '-');
    return `https://picsum.photos/seed/${formattedKeyword}/1200/800`;
};
