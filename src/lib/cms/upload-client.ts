import { upload } from '@vercel/blob/client';

export interface UploadResult {
  success: boolean;
  url: string;
  asset?: any;
  error?: string;
  storage?: string;
}

/**
 * Universal media uploader for Arohana Admin CRM.
 * - For large files (videos, high-res PDFs, images > 4MB), uploads directly to Vercel Blob CDN
 *   to bypass Vercel's 4.5MB serverless payload limit.
 * - For smaller files or local dev, seamlessly uses /api/upload.
 */
export async function uploadFileClient(
  file: File,
  category: string = 'Media Library'
): Promise<UploadResult> {
  const isVideo = file.type.startsWith('video/') || file.name.match(/\.(mp4|webm|mov|mkv)$/i);
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  const isLarge = file.size > 4 * 1024 * 1024;

  // 1. If large file, video, or PDF, attempt direct client-side upload to Vercel Blob CDN
  if (isLarge || isVideo || isPdf) {
    try {
      const timestamp = Date.now();
      const cleanName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, '-');
      const pathname = `uploads/${timestamp}-${cleanName}`;

      const blob = await upload(pathname, file, {
        access: 'public',
        handleUploadUrl: '/api/upload/blob',
      });

      if (blob?.url) {
        const sizeInKb = Math.round(file.size / 1024);
        const formattedSize = sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;

        const newAsset = {
          id: `asset-${timestamp}`,
          name: file.name,
          url: blob.url,
          type: isVideo ? 'video' : isPdf ? 'pdf' : 'image',
          size: formattedSize,
          dimensions: isVideo ? 'Video Clip' : isPdf ? 'Document' : 'Standard',
          uploadedAt: new Date().toISOString(),
          usedIn: category,
        };

        // Notify server to append to media.json registry
        try {
          await fetch('/api/content/media', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'append_asset',
              asset: newAsset,
            }),
          });
        } catch (e) {
          console.warn('Failed to append to media registry:', e);
        }

        return {
          success: true,
          url: blob.url,
          asset: newAsset,
          storage: 'vercel-blob-direct',
        };
      }
    } catch (clientErr: any) {
      console.warn('Direct Vercel Blob upload failed or not configured, falling back to /api/upload:', clientErr);
    }
  }

  // 2. Standard server-side upload via /api/upload
  const formData = new FormData();
  formData.append('file', file);
  formData.append('category', category);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Upload failed');
  }

  return {
    success: true,
    url: data.url,
    asset: data.asset,
    storage: data.storage,
  };
}
