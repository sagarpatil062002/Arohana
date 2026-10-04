import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getSectionContentAsync,
  saveSectionDraftAsync,
  writeContentFileAsync,
  readContentFileAsync,
} from '@/lib/cms/content-manager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  req: NextRequest,
  { params }: { params: { section: string } }
) {
  try {
    const { section } = params;
    const searchParams = req.nextUrl.searchParams;
    const includeDraft = searchParams.get('draft') === 'true';

    const content = await getSectionContentAsync(section, includeDraft);
    if (!content) {
      return NextResponse.json({ error: `Section '${section}' not found` }, { status: 404 });
    }

    return NextResponse.json({ success: true, section, data: content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { section: string } }
) {
  try {
    const { section } = params;
    const body = await req.json();

    // Special handler for appending media asset
    if (section === 'media' && body.action === 'append_asset' && body.asset) {
      const mediaRegistry = (await readContentFileAsync<{ assets: any[] }>('media.json')) || { assets: [] };
      const currentAssets = Array.isArray(mediaRegistry.assets) ? mediaRegistry.assets : [];
      mediaRegistry.assets = [body.asset, ...currentAssets.filter((a: any) => a.url !== body.asset.url)];
      await writeContentFileAsync('media.json', mediaRegistry);
      return NextResponse.json({ success: true, section: 'media', asset: body.asset });
    }

    // Media section updates are always published immediately
    const action = section === 'media' ? 'publish' : (body.action || 'draft');

    if (action === 'publish') {
      const written = await writeContentFileAsync(`${section}.json`, body.data);
      try {
        revalidatePath('/', 'layout');
        revalidatePath('/');
        revalidatePath('/work');
        revalidatePath('/work/[slug]', 'page');
        revalidatePath('/tourin');
        revalidatePath('/indian-army-projects');
        revalidatePath('/army-projects');
        revalidatePath('/services');
        revalidatePath('/about');
        revalidatePath('/contact');
      } catch (e) {}
      return NextResponse.json({
        success: true,
        written,
        section,
        published: true,
        live: true,
        message: `${section} published live successfully`,
      });
    } else {
      // Save to admin CRM draft store
      await saveSectionDraftAsync(section, body.data);
      return NextResponse.json({
        success: true,
        section,
        draftSaved: true,
        published: false,
        message: `${section} draft saved to Admin CRM`,
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
