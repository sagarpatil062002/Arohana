import fs from 'fs';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const DRAFTS_DIR = path.join(CONTENT_DIR, 'drafts');
const TMP_CONTENT_DIR = path.join('/tmp', 'arohana_content');
const TMP_DRAFTS_DIR = path.join(TMP_CONTENT_DIR, 'drafts');

// Try creating local or fallback directories
try {
  if (!fs.existsSync(CONTENT_DIR)) {
    fs.mkdirSync(CONTENT_DIR, { recursive: true });
  }
  if (!fs.existsSync(DRAFTS_DIR)) {
    fs.mkdirSync(DRAFTS_DIR, { recursive: true });
  }
} catch (e) {
  try {
    if (!fs.existsSync(TMP_CONTENT_DIR)) fs.mkdirSync(TMP_CONTENT_DIR, { recursive: true });
    if (!fs.existsSync(TMP_DRAFTS_DIR)) fs.mkdirSync(TMP_DRAFTS_DIR, { recursive: true });
  } catch (err) {}
}

// In-memory active storage for fast, responsive multi-step editing & preview
const draftsInMemory: Record<string, any> = {};
const publishedInMemory: Record<string, any> = {};
const blobUrls: Record<string, string> = {};

export function getBlobToken(): string | null {
  return process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_BLOB_READ_WRITE_TOKEN || null;
}

/**
 * Reads a content JSON file asynchronously.
 * 1. Checks in-memory cache.
 * 2. If Vercel Blob is configured, checks Vercel Blob CDN for updated live version.
 * 3. Falls back to /tmp (if written during lambda lifespan).
 * 4. Falls back to local project content directory (repo bundled file).
 */
export async function readContentFileAsync<T = any>(filename: string): Promise<T | null> {
  const cleanName = filename.endsWith('.json') ? filename : `${filename}.json`;
  const key = cleanName.replace('.json', '');

  // 1. In-memory cache
  if (publishedInMemory[key] !== undefined) {
    return publishedInMemory[key] as T;
  }

  // 2. Try Vercel Blob if token is available
  const token = getBlobToken();
  if (token) {
    try {
      const { head } = await import('@vercel/blob');
      const blobPath = `content/${cleanName}`;
      const blob = await head(blobPath, { token });
      if (blob?.url) {
        blobUrls[cleanName] = blob.url;
        const res = await fetch(blob.url, { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as T;
          publishedInMemory[key] = data;
          return data;
        }
      }
    } catch (blobErr: any) {
      // If blob does not exist yet (BlobNotFoundError), smoothly fall through to disk
      if (blobErr?.name !== 'BlobNotFoundError' && !blobErr?.message?.includes('could not find')) {
        // Silent or subtle log
      }
    }
  }

  // 3. Check /tmp fallback
  try {
    const tmpPath = path.join(TMP_CONTENT_DIR, cleanName);
    if (fs.existsSync(tmpPath)) {
      const data = fs.readFileSync(tmpPath, 'utf-8');
      const parsed = JSON.parse(data) as T;
      publishedInMemory[key] = parsed;
      return parsed;
    }
  } catch (e) {}

  // 4. Check main CONTENT_DIR on disk
  try {
    const filePath = path.join(CONTENT_DIR, cleanName);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(data) as T;
    publishedInMemory[key] = parsed;
    return parsed;
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return null;
  }
}

/**
 * Synchronous read fallback for components/functions requiring immediate sync execution.
 */
export function readContentFile<T = any>(filename: string): T | null {
  const cleanName = filename.endsWith('.json') ? filename : `${filename}.json`;
  const key = cleanName.replace('.json', '');

  if (publishedInMemory[key] !== undefined) {
    return publishedInMemory[key] as T;
  }

  try {
    const tmpPath = path.join(TMP_CONTENT_DIR, cleanName);
    if (fs.existsSync(tmpPath)) {
      const data = fs.readFileSync(tmpPath, 'utf-8');
      const parsed = JSON.parse(data) as T;
      publishedInMemory[key] = parsed;
      return parsed;
    }
  } catch (e) {}

  try {
    const filePath = path.join(CONTENT_DIR, cleanName);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(data) as T;
    publishedInMemory[key] = parsed;
    return parsed;
  } catch (err) {
    return null;
  }
}

/**
 * Writes a content JSON file asynchronously.
 * Persists to Vercel Blob (when token is available) AND writes to local disk or /tmp.
 */
export async function writeContentFileAsync(filename: string, content: any): Promise<boolean> {
  const cleanName = filename.endsWith('.json') ? filename : `${filename}.json`;
  const key = cleanName.replace('.json', '');
  publishedInMemory[key] = content;
  delete draftsInMemory[key];

  let persisted = false;

  // 1. Persist to Vercel Blob CDN (for cross-instance and live website persistence)
  const token = getBlobToken();
  if (token) {
    try {
      const { put, del } = await import('@vercel/blob');
      const blobPath = `content/${cleanName}`;
      const blob = await put(blobPath, JSON.stringify(content, null, 2), {
        access: 'public',
        addRandomSuffix: false,
        contentType: 'application/json',
        token,
      });
      blobUrls[cleanName] = blob.url;
      persisted = true;

      // Clean up any published draft in blob
      try {
        await del(`drafts/${cleanName}`, { token });
      } catch (e) {}
    } catch (blobErr) {
      console.error(`Error saving ${cleanName} to Vercel Blob:`, blobErr);
    }
  }

  // 2. Try writing to primary CONTENT_DIR (local development)
  try {
    if (!fs.existsSync(CONTENT_DIR)) {
      fs.mkdirSync(CONTENT_DIR, { recursive: true });
    }
    const filePath = path.join(CONTENT_DIR, cleanName);
    fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf-8');
    persisted = true;

    // Remove draft file
    const draftPath = path.join(DRAFTS_DIR, `${key}.json`);
    if (fs.existsSync(draftPath)) {
      try { fs.unlinkSync(draftPath); } catch (e) {}
    }
  } catch (err) {
    // 3. Fallback writing to /tmp if primary filesystem is read-only
    try {
      if (!fs.existsSync(TMP_CONTENT_DIR)) {
        fs.mkdirSync(TMP_CONTENT_DIR, { recursive: true });
      }
      const tmpFilePath = path.join(TMP_CONTENT_DIR, cleanName);
      fs.writeFileSync(tmpFilePath, JSON.stringify(content, null, 2), 'utf-8');
      persisted = true;

      const tmpDraftPath = path.join(TMP_DRAFTS_DIR, `${key}.json`);
      if (fs.existsSync(tmpDraftPath)) {
        try { fs.unlinkSync(tmpDraftPath); } catch (e) {}
      }
    } catch (tmpErr) {
      console.error(`Error writing ${filename} to /tmp:`, tmpErr);
    }
  }

  return persisted;
}

/**
 * Synchronous write function for backward compatibility.
 * Fires asynchronous Vercel Blob persistence in the background.
 */
export function writeContentFile(filename: string, content: any): boolean {
  const cleanName = filename.endsWith('.json') ? filename : `${filename}.json`;
  const key = cleanName.replace('.json', '');
  publishedInMemory[key] = content;
  delete draftsInMemory[key];

  // Fire async Vercel Blob save in background
  writeContentFileAsync(filename, content).catch((err) => {
    console.warn(`Background blob write for ${filename} failed:`, err);
  });

  let written = false;
  try {
    if (!fs.existsSync(CONTENT_DIR)) {
      fs.mkdirSync(CONTENT_DIR, { recursive: true });
    }
    const filePath = path.join(CONTENT_DIR, cleanName);
    fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf-8');
    written = true;

    const draftPath = path.join(DRAFTS_DIR, `${key}.json`);
    if (fs.existsSync(draftPath)) {
      try { fs.unlinkSync(draftPath); } catch (e) {}
    }
  } catch (err) {
    try {
      if (!fs.existsSync(TMP_CONTENT_DIR)) {
        fs.mkdirSync(TMP_CONTENT_DIR, { recursive: true });
      }
      const tmpFilePath = path.join(TMP_CONTENT_DIR, cleanName);
      fs.writeFileSync(tmpFilePath, JSON.stringify(content, null, 2), 'utf-8');
      written = true;
    } catch (tmpErr) {}
  }

  return written;
}

/**
 * Reads a draft file asynchronously (from memory, Vercel Blob, /tmp, or disk).
 */
export async function readDraftFileAsync<T = any>(sectionKey: string): Promise<T | null> {
  if (draftsInMemory[sectionKey] !== undefined) {
    return draftsInMemory[sectionKey] as T;
  }

  const token = getBlobToken();
  if (token) {
    try {
      const { head } = await import('@vercel/blob');
      const blob = await head(`drafts/${sectionKey}.json`, { token });
      if (blob?.url) {
        const res = await fetch(blob.url, { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as T;
          draftsInMemory[sectionKey] = data;
          return data;
        }
      }
    } catch (e) {}
  }

  try {
    const tmpPath = path.join(TMP_DRAFTS_DIR, `${sectionKey}.json`);
    if (fs.existsSync(tmpPath)) {
      const data = fs.readFileSync(tmpPath, 'utf-8');
      return JSON.parse(data) as T;
    }
  } catch (e) {}

  try {
    const filePath = path.join(DRAFTS_DIR, `${sectionKey}.json`);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (err) {
    return null;
  }
}

export function readDraftFile<T = any>(sectionKey: string): T | null {
  if (draftsInMemory[sectionKey] !== undefined) {
    return draftsInMemory[sectionKey] as T;
  }

  try {
    const tmpPath = path.join(TMP_DRAFTS_DIR, `${sectionKey}.json`);
    if (fs.existsSync(tmpPath)) {
      const data = fs.readFileSync(tmpPath, 'utf-8');
      return JSON.parse(data) as T;
    }
  } catch (e) {}

  try {
    const filePath = path.join(DRAFTS_DIR, `${sectionKey}.json`);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (err) {
    return null;
  }
}

/**
 * Gets section content asynchronously, checking drafts if requested.
 */
export async function getSectionContentAsync<T = any>(sectionKey: string, includeDraft = false): Promise<T | null> {
  if (includeDraft) {
    const draft = await readDraftFileAsync<T>(sectionKey);
    if (draft) {
      draftsInMemory[sectionKey] = draft;
      return draft;
    }
  }
  return await readContentFileAsync<T>(`${sectionKey}.json`);
}

export function getSectionContent<T = any>(sectionKey: string, includeDraft = false): T | null {
  if (includeDraft) {
    if (draftsInMemory[sectionKey] !== undefined) {
      return draftsInMemory[sectionKey] as T;
    }
    const draftFromFile = readDraftFile<T>(sectionKey);
    if (draftFromFile) {
      draftsInMemory[sectionKey] = draftFromFile;
      return draftFromFile;
    }
  }
  return readContentFile<T>(`${sectionKey}.json`);
}

/**
 * Saves a section draft asynchronously.
 */
export async function saveSectionDraftAsync(sectionKey: string, draftData: any): Promise<void> {
  draftsInMemory[sectionKey] = draftData;

  const token = getBlobToken();
  if (token) {
    try {
      const { put } = await import('@vercel/blob');
      await put(`drafts/${sectionKey}.json`, JSON.stringify(draftData, null, 2), {
        access: 'public',
        addRandomSuffix: false,
        contentType: 'application/json',
        token,
      });
    } catch (e) {
      console.warn(`Draft blob save note for ${sectionKey}:`, e);
    }
  }

  try {
    if (!fs.existsSync(DRAFTS_DIR)) {
      fs.mkdirSync(DRAFTS_DIR, { recursive: true });
    }
    const filePath = path.join(DRAFTS_DIR, `${sectionKey}.json`);
    fs.writeFileSync(filePath, JSON.stringify(draftData, null, 2), 'utf-8');
  } catch (err) {
    try {
      if (!fs.existsSync(TMP_DRAFTS_DIR)) {
        fs.mkdirSync(TMP_DRAFTS_DIR, { recursive: true });
      }
      const tmpFilePath = path.join(TMP_DRAFTS_DIR, `${sectionKey}.json`);
      fs.writeFileSync(tmpFilePath, JSON.stringify(draftData, null, 2), 'utf-8');
    } catch (tmpErr) {}
  }
}

export function saveSectionDraft(sectionKey: string, draftData: any): void {
  draftsInMemory[sectionKey] = draftData;
  saveSectionDraftAsync(sectionKey, draftData).catch((e) => {
    console.warn(`Background draft save for ${sectionKey} note:`, e);
  });
}

export function getPendingChangesSummary(): {
  hasChanges: boolean;
  sectionsModified: string[];
  totalChangesCount: number;
} {
  const sectionsModified = new Set<string>(Object.keys(draftsInMemory));
  try {
    if (fs.existsSync(DRAFTS_DIR)) {
      const files = fs.readdirSync(DRAFTS_DIR);
      files.forEach((f) => {
        if (f.endsWith('.json')) sectionsModified.add(f.replace('.json', ''));
      });
    }
  } catch (e) {}

  let totalChangesCount = 0;
  const list = Array.from(sectionsModified);

  for (const key of list) {
    const original = readContentFile(`${key}.json`);
    const draft = draftsInMemory[key] || readDraftFile(key);
    if (draft && JSON.stringify(original) !== JSON.stringify(draft)) {
      totalChangesCount += 1;
    }
  }

  return {
    hasChanges: totalChangesCount > 0,
    sectionsModified: list,
    totalChangesCount,
  };
}

export async function publishAllDraftsAsync(): Promise<{ success: boolean; publishedSections: string[] }> {
  const published: string[] = [];
  const keys = new Set<string>(Object.keys(draftsInMemory));

  try {
    if (fs.existsSync(DRAFTS_DIR)) {
      const files = fs.readdirSync(DRAFTS_DIR);
      files.forEach((f) => {
        if (f.endsWith('.json')) keys.add(f.replace('.json', ''));
      });
    }
  } catch (e) {}

  const token = getBlobToken();
  if (token) {
    try {
      const { list } = await import('@vercel/blob');
      const blobList = await list({ prefix: 'drafts/', token });
      blobList.blobs.forEach((b) => {
        const name = b.pathname.replace('drafts/', '').replace('.json', '');
        if (name) keys.add(name);
      });
    } catch (e) {}
  }

  for (const key of Array.from(keys)) {
    const draftData = (await readDraftFileAsync(key)) || draftsInMemory[key];
    if (draftData) {
      const success = await writeContentFileAsync(`${key}.json`, draftData);
      if (success) {
        published.push(key);
      }
    }
  }

  return {
    success: true,
    publishedSections: published,
  };
}

export function publishAllDrafts(): { success: boolean; publishedSections: string[] } {
  const published: string[] = [];
  const keys = new Set<string>(Object.keys(draftsInMemory));

  try {
    if (fs.existsSync(DRAFTS_DIR)) {
      const files = fs.readdirSync(DRAFTS_DIR);
      files.forEach((f) => {
        if (f.endsWith('.json')) keys.add(f.replace('.json', ''));
      });
    }
  } catch (e) {}

  for (const key of Array.from(keys)) {
    const draftData = draftsInMemory[key] || readDraftFile(key);
    if (draftData) {
      const success = writeContentFile(`${key}.json`, draftData);
      if (success) {
        published.push(key);
      }
    }
  }

  return {
    success: true,
    publishedSections: published,
  };
}
