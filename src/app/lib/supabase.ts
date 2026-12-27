import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseAnonKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Storage bucket name for uploads
export const STORAGE_BUCKET = 'portfolio-uploads';

/**
 * Read a server response as JSON without throwing when the body is plain text
 * (e.g. the edge function's "404 Not Found" for a route it doesn't have).
 */
async function readJson(response: Response): Promise<any> {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { error: text || `HTTP ${response.status}` };
  }
}

/**
 * Upload an image to Supabase Storage via server endpoint (bypasses RLS)
 * @param file - The file to upload
 * @param path - Optional path within the bucket (e.g., 'projects/', 'blog/')
 * @returns The public URL of the uploaded file
 */
export async function uploadImage(file: File, path: string = ''): Promise<string> {
  try {
    return await uploadImageOnce(file, path);
  } catch (error: any) {
    // The bucket is created on demand: if it's missing, create it and retry once
    if (/not found|bucket/i.test(error?.message ?? '')) {
      await initializeStorage();
      return await uploadImageOnce(file, path);
    }
    console.error('Error uploading image:', error);
    throw error;
  }
}

async function uploadImageOnce(file: File, path: string): Promise<string> {
  {
    // Upload via server endpoint to bypass RLS
    const formData = new FormData();
    formData.append('file', file);
    formData.append('path', path);

    const supabaseUrl = `https://${projectId}.supabase.co`;
    const response = await fetch(`${supabaseUrl}/functions/v1/make-server-79e7cc1a/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: formData
    });

    const result = await readJson(response);

    if (!response.ok) {
      throw new Error(result.error || result.details || 'Upload failed');
    }

    return result.url;
  }
}

/**
 * Delete an image from Supabase Storage via server endpoint (bypasses RLS)
 * @param url - The public URL of the file to delete
 */
export async function deleteImage(url: string): Promise<void> {
  try {
    const supabaseUrl = `https://${projectId}.supabase.co`;
    const response = await fetch(`${supabaseUrl}/functions/v1/make-server-79e7cc1a/upload`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ url })
    });

    const result = await readJson(response);

    if (!response.ok) {
      console.error('Delete error:', result);
      throw new Error(result.error || result.details || 'Delete failed');
    }
  } catch (error: any) {
    console.error('Error deleting image:', error);
    throw error;
  }
}

/**
 * Create the storage bucket if it doesn't exist.
 * Called on demand when an upload finds the bucket missing; throws on failure.
 */
export async function initializeStorage(): Promise<void> {
  {
    const supabaseUrl = `https://${projectId}.supabase.co`;
    const response = await fetch(`${supabaseUrl}/functions/v1/make-server-79e7cc1a/init-storage`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await readJson(response);

    if (!response.ok) {
      throw new Error(`Storage initialization failed: ${result.error || result.details || response.status}`);
    }
  }
}
