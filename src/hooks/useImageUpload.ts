import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';

const BUCKET_NAME = 'event-images';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

export function useImageUpload() {
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);

    // Upload image to Supabase Storage
    const uploadImage = useCallback(async (file: File, eventId?: number): Promise<string | null> => {
        try {
            setIsUploading(true);
            setUploadError(null);

            // Generate unique filename
            const fileExt = file.name.split('.').pop();
            const fileName = `event-${eventId || 'new'}-${Date.now()}.${fileExt}`;
            const filePath = `events/${fileName}`;

            // Upload to Supabase Storage
            const { error: uploadError } = await supabase.storage
                .from(BUCKET_NAME)
                .upload(filePath, file, {
                    cacheControl: '3600',
                    upsert: true,
                });

            if (uploadError) throw uploadError;

            // Get public URL
            const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${filePath}`;

            return publicUrl;
        } catch (err) {
            console.error('Error uploading image:', err);
            setUploadError(err instanceof Error ? err.message : 'Failed to upload image');
            return null;
        } finally {
            setIsUploading(false);
        }
    }, []);

    // Delete image from Supabase Storage
    const deleteImage = useCallback(async (imageUrl: string): Promise<boolean> => {
        try {
            // Extract file path from URL
            const urlParts = imageUrl.split(`${BUCKET_NAME}/`);
            if (urlParts.length < 2) return false;

            const filePath = urlParts[1];

            const { error } = await supabase.storage
                .from(BUCKET_NAME)
                .remove([filePath]);

            if (error) throw error;
            return true;
        } catch (err) {
            console.error('Error deleting image:', err);
            return false;
        }
    }, []);

    return {
        uploadImage,
        deleteImage,
        isUploading,
        uploadError,
    };
}
