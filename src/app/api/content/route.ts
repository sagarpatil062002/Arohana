import { NextRequest, NextResponse } from 'next/server';
import { getSectionContentAsync } from '@/lib/cms/content-manager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl?.searchParams;
    const isDraft = searchParams?.get('draft') === 'true';
    const sections = [
      'home',
      'work',
      'services',
      'army-projects',
      'tourin',
      'about',
      'partners',
      'contact',
      'footer',
      'settings',
      'media',
    ];
    const data: Record<string, any> = {};

    await Promise.all(
      sections.map(async (sec) => {
        try {
          const val = await getSectionContentAsync(sec, isDraft);
          if (val) data[sec] = val;
        } catch (e) {}
      })
    );

    return NextResponse.json({ success: true, data, isDraft });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
