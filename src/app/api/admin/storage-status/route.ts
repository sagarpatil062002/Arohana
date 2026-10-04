import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const token = process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_BLOB_READ_WRITE_TOKEN;
  const isVercel = Boolean(process.env.VERCEL);
  const hasBlobToken = Boolean(token);

  let status: 'healthy' | 'warning' | 'local' = 'healthy';
  let message = 'Storage is operating via Vercel Blob CDN. Media and content changes persist across all live visits.';

  if (!hasBlobToken && isVercel) {
    status = 'warning';
    message = 'Vercel Blob storage is not connected yet. On Vercel, uploaded images/videos/PDFs and content edits will not persist when live unless Vercel Blob is connected.';
  } else if (!hasBlobToken && !isVercel) {
    status = 'local';
    message = 'Running in local development mode. Files are saved directly to your local project directory.';
  }

  return NextResponse.json({
    status,
    hasBlobToken,
    isVercel,
    provider: hasBlobToken ? 'vercel-blob' : isVercel ? 'ephemeral-warning' : 'local-disk',
    message,
    instructions: !hasBlobToken ? [
      '1. Open your project dashboard at https://vercel.com',
      '2. Navigate to the "Storage" tab in the top navigation',
      '3. Click "Create Database" and select "Blob"',
      '4. Connect the Blob store to this project and redeploy (or pull env vars)',
    ] : [],
  });
}
