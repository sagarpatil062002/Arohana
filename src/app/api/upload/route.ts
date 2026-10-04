import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { readContentFileAsync, writeContentFileAsync } from '@/lib/cms/content-manager';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const category = (formData.get('category') as string) || 'general';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const timestamp = Date.now();
    const cleanName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, '-');
    const filename = `${timestamp}-${cleanName}`;
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let publicUrl = '';
    const token = process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_BLOB_READ_WRITE_TOKEN;

    // 1. If Vercel Blob token is configured, upload directly to Vercel Blob CDN
    if (token) {
      try {
        const { put } = await import('@vercel/blob');
        const blob = await put(`uploads/${filename}`, buffer, {
          access: 'public',
          contentType: file.type || 'application/octet-stream',
          token,
        });
        publicUrl = blob.url;
      } catch (blobErr) {
        console.error('Vercel Blob upload failed:', blobErr);
      }
    }

    // 2. If not uploaded to blob yet, try writing to local disk (works in local dev)
    if (!publicUrl) {
      try {
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }
        const filePath = path.join(uploadsDir, filename);
        fs.writeFileSync(filePath, buffer);
        publicUrl = `/uploads/${filename}`;
      } catch (fsErr) {
        // 3. Fallback on read-only filesystem without Blob token
        console.warn('Read-only filesystem detected on Vercel without Blob token. Using Base64 Data URL fallback:', fsErr);
        const mimeType = file.type || 'image/jpeg';
        publicUrl = `data:${mimeType};base64,${buffer.toString('base64')}`;
      }
    }

    const isVideo = file.type.startsWith('video/') || filename.match(/\.(mp4|webm|mov|mkv)$/i);
    const isPdf = file.type === 'application/pdf' || filename.toLowerCase().endsWith('.pdf');
    const sizeInKb = Math.round(buffer.length / 1024);
    const formattedSize = sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;

    // Append to media.json registry
    const newAsset = {
      id: `asset-${timestamp}`,
      name: file.name,
      url: publicUrl,
      type: isVideo ? 'video' : isPdf ? 'pdf' : 'image',
      size: formattedSize,
      dimensions: isVideo ? 'Video Clip' : isPdf ? 'Document' : 'Standard',
      uploadedAt: new Date().toISOString(),
      usedIn: category,
    };

    try {
      const mediaRegistry = (await readContentFileAsync<{ assets: any[] }>('media.json')) || { assets: [] };
      const currentAssets = Array.isArray(mediaRegistry.assets) ? mediaRegistry.assets : [];
      mediaRegistry.assets = [newAsset, ...currentAssets.filter((a: any) => a.url !== publicUrl)];
      await writeContentFileAsync('media.json', mediaRegistry);
    } catch (e) {
      console.warn('Could not write to media.json:', e);
    }

    return NextResponse.json({
      success: true,
      asset: newAsset,
      url: publicUrl,
      storage: token ? 'vercel-blob' : publicUrl.startsWith('data:') ? 'base64-fallback' : 'local-disk',
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
