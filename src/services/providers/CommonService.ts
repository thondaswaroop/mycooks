import { imagesBucket } from '../../Resources';
import { httpService } from '../api/Api';

export const commonApiService = {
    async fetchImageById(imageId: number | string): Promise<string | null> {
        try {
            const response = await httpService.get<{ image: string }>(`/image?id=${imageId}`);
            return response.image || null;  // ✅ DO NOT use `require()` here
        } catch (error) {
            console.warn('Failed to fetch image for id', imageId, error);
            return null;
        }
    },

    getImageSource(imageData: string | null): any {
        if (!imageData || typeof imageData !== 'string') {
            return imagesBucket.logo;
        }

        if (imageData.startsWith('data:image')) {
            return { uri: imageData };
        }

        return { uri: `data:image/jpeg;base64,${imageData}` };
    },
};
