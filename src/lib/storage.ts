import { supabase } from '@/integrations/supabase/client';

export const BUCKET_NAME = 'portfolio-images';

export interface UploadResult {
  url: string;
  path: string;
  error?: string;
}

/**
 * Upload an image to Supabase Storage
 * @param file - The file to upload
 * @param folder - The folder to upload to (e.g., 'projects', 'testimonials')
 * @returns Upload result with URL and path
 */
export const uploadImage = async (
  file: File,
  folder: 'projects' | 'testimonials' | 'about' | 'services' = 'projects'
): Promise<UploadResult> => {
  try {
    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    // Upload file
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Upload error:', error);
      return {
        url: '',
        path: '',
        error: error.message
      };
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    return {
      url: urlData.publicUrl,
      path: filePath,
    };
  } catch (error) {
    console.error('Upload failed:', error);
    return {
      url: '',
      path: '',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

/**
 * Get public URL for an existing image
 */
export const getImageUrl = (path: string): string => {
  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);
  
  return data.publicUrl;
};

/**
 * Delete an image from storage
 */
export const deleteImage = async (path: string): Promise<boolean> => {
  try {
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([path]);

    if (error) {
      console.error('Delete error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Delete failed:', error);
    return false;
  }
};

/**
 * List images in a folder
 */
export const listImages = async (folder: string): Promise<string[]> => {
  try {
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .list(folder);

    if (error) {
      console.error('List error:', error);
      return [];
    }

    return data.map(file => `${folder}/${file.name}`);
  } catch (error) {
    console.error('List failed:', error);
    return [];
  }
};
