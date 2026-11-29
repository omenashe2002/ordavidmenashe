// The picture shown for each video on the Videos page. It is copied from YouTube once, while the site is being built, and
// kept on this site, so a visitor's browser never contacts YouTube just to open the Videos page. If the copy cannot be made
// (no connection, or a video that has no picture) a quiet gray box is used instead, and the site still builds.
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getVideos } from '../../../lib/videos';
import { parseYouTube } from '../../../lib/youtube';

const SOURCE = process.env.VIDEO_THUMBNAIL_BASE ?? 'https://i.ytimg.com/vi';
const WIDTH = 640;
const HEIGHT = 360;

export const getStaticPaths = (async () => {
  const videos = await getVideos();
  const ids = new Set<string>();
  for (const video of videos) {
    const found = parseYouTube(video.data.url);
    if (found) ids.add(found.id);
  }
  return [...ids].map((id) => ({ params: { id } }));
}) satisfies GetStaticPaths;

async function download(id: string): Promise<Buffer | undefined> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(`${SOURCE}/${id}/hqdefault.jpg`, { signal: AbortSignal.timeout(10000) });
      if (response.ok && (response.headers.get('content-type') ?? '').startsWith('image/')) return Buffer.from(await response.arrayBuffer());
    } catch {
      // try once more, then use the gray box
    }
  }
  return undefined;
}

export const GET: APIRoute = async ({ params }) => {
  const original = await download(params.id!);
  let picture: Buffer;
  try {
    // The picture YouTube keeps is 4:3 with black bars above and below a wide video; cutting it to 16:9 removes them.
    if (!original) throw new Error('no picture');
    picture = await sharp(original).resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  } catch {
    picture = await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#eff1f5' } }).jpeg({ quality: 80 }).toBuffer();
  }
  return new Response(new Uint8Array(picture), { headers: { 'Content-Type': 'image/jpeg' } });
};
