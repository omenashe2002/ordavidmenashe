import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

/**
 * Draws the picture shown when a link to an article is shared (LinkedIn, Slack, iMessage, X):
 * the article's title in Newsreader on the site's white ground, with the OM monogram, the portrait and the web address.
 * It runs while the site is being built, so every article gets its own card without any extra work.
 */
const WIDTH = 1200;
const HEIGHT = 630;
// The site's colors: ink on near-white, a cobalt rule, a burnt-orange small mark.
const INK = '#14171c';
const MUTED = '#5a616c';
const COBALT = '#1f3fae';
const PAPER = '#fbfbf8';

const SERIF = 'Newsreader';
const SANS = 'Hanken Grotesk';
const fontFile = (pkg: string, name: string) =>
  fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', name));

let cache: { fonts: Parameters<typeof satori>[1]['fonts']; portrait: string; wide: string; monogram: string } | undefined;
async function resources() {
  if (!cache) {
    // .rotate() turns a photo the right way up when it carries a rotation tag, as phone photos do.
    const photo = () => sharp(path.resolve('src/assets/or-menashe.jpg')).rotate();
    const small = await photo().resize(200, 200, { fit: 'cover', position: 'north' }).jpeg({ quality: 88 }).toBuffer();
    // The tall portrait on the general card, in full color.
    const tall = await photo().resize(728, 956, { fit: 'cover', position: 'north' }).jpeg({ quality: 92 }).toBuffer();
    cache = {
      fonts: [
        { name: SERIF, data: fontFile('newsreader', 'newsreader-latin-400-normal.woff'), weight: 400, style: 'normal' },
        { name: SERIF, data: fontFile('newsreader', 'newsreader-latin-500-normal.woff'), weight: 500, style: 'normal' },
        { name: SERIF, data: fontFile('newsreader', 'newsreader-latin-400-italic.woff'), weight: 400, style: 'italic' },
        { name: SANS, data: fontFile('hanken-grotesk', 'hanken-grotesk-latin-500-normal.woff'), weight: 500, style: 'normal' },
        { name: SANS, data: fontFile('hanken-grotesk', 'hanken-grotesk-latin-600-normal.woff'), weight: 600, style: 'normal' },
      ],
      // The OM monogram is the site's icon (public/favicon.svg), drawn as outlines so it needs no font.
      monogram: `data:image/svg+xml;base64,${fs.readFileSync(path.resolve('public/favicon.svg')).toString('base64')}`,
      portrait: `data:image/jpeg;base64,${small.toString('base64')}`,
      wide: `data:image/jpeg;base64,${tall.toString('base64')}`,
    };
  }
  return cache;
}

type Style = Record<string, string | number>;
type Node = { type: string; props: { style?: Style; children?: Node[] | string; [key: string]: unknown } };
const el = (type: string, style: Style, children?: Node[] | string, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

/** Longer titles are set smaller so they always fit on the card. */
function titleSize(title: string) {
  if (title.length <= 36) return 92;
  if (title.length <= 70) return 76;
  if (title.length <= 110) return 64;
  return 54;
}

const STATUS_WORDS = { draft: 'Draft', forthcoming: 'Forthcoming', published: 'Published' } as const;

export async function shareCard(options: {
  title: string;
  kicker?: string;
  tags: readonly string[];
  status?: keyof typeof STATUS_WORDS;
}): Promise<Buffer> {
  const { fonts, portrait, monogram } = await resources();
  const { title, kicker, tags, status } = options;

  const card = el('div', { display: 'flex', width: WIDTH, height: HEIGHT, background: PAPER, fontFamily: SERIF }, [
    el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '68px 88px 64px 96px' }, [
      el('div', { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }, [
        el('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: 880 }, [
          ...(status
            ? [
                el(
                  'div',
                  { display: 'flex', marginBottom: 16, padding: '2px 16px', border: `2px solid ${INK}`, fontFamily: SANS, fontSize: 22, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: INK },
                  STATUS_WORDS[status],
                ),
              ]
            : []),
          el('div', { fontFamily: SANS, fontSize: 26, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: COBALT, lineHeight: 1.3 }, kicker ?? 'Writing'),
        ]),
        el('img', { width: 76, height: 76 }, undefined, { src: monogram, width: 76, height: 76 }),
      ]),
      el('div', { fontSize: titleSize(title), fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.02em', color: INK, maxWidth: 1000, lineClamp: 5 }, title),
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `2px solid ${INK}`, paddingTop: 24 }, [
        el('div', { display: 'flex', alignItems: 'center' }, [
          el('img', { width: 80, height: 80, marginRight: 22, objectFit: 'cover' }, undefined, { src: portrait, width: 80, height: 80 }),
          el('div', { display: 'flex', flexDirection: 'column' }, [
            el('div', { fontSize: 32, fontWeight: 500, color: INK }, 'Or Menashe'),
            el('div', { fontFamily: SANS, fontSize: 24, fontWeight: 500, color: MUTED }, 'ordavidmenashe.com'),
          ]),
        ]),
        el('div', { fontFamily: SANS, fontSize: 22, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: MUTED }, tags.join('  ·  ')),
      ]),
    ]),
  ]);

  return render(card, fonts);
}

/** Draws a card to a PNG. If the text contains a character the card's font does not have, this throws, so callers can fall back. */
async function render(card: Node, fonts: Parameters<typeof satori>[1]['fonts'], width = WIDTH, height = HEIGHT): Promise<Buffer> {
  const svg = await satori(card as unknown as Parameters<typeof satori>[0], {
    width,
    height,
    fonts,
    // satori calls this for any character the loaded fonts lack; stopping here avoids a card full of empty boxes.
    loadAdditionalAsset: async (_language: string, segment: string) => {
      throw new Error(`The card font has no glyph for "${segment}".`);
    },
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

/** The general card, shown when the Home page or any page other than an article is shared: the tagline and the portrait. */
export async function generalCard(): Promise<Buffer> {
  const { fonts, wide, monogram } = await resources();
  const abs = (style: Style): Style => ({ position: 'absolute', display: 'flex', ...style });
  const card = el('div', { display: 'flex', position: 'relative', width: WIDTH, height: HEIGHT, background: PAPER, fontFamily: SERIF }, [
    el('img', abs({ left: 96, top: 80, width: 76, height: 76 }), undefined, { src: monogram, width: 76, height: 76 }),
    el('div', abs({ left: 192, top: 100, fontSize: 40, fontWeight: 500, letterSpacing: '-0.01em', color: INK }), 'Or Menashe'),
    el('div', abs({ left: 96, top: 210, width: 640, fontSize: 92, fontWeight: 400, lineHeight: 1.03, letterSpacing: '-0.022em', color: INK }), 'Law, digital assets, and AI.'),
    el('div', abs({ left: 96, bottom: 84, width: 560, borderTop: `2px solid ${INK}`, paddingTop: 24, fontFamily: SANS, fontSize: 28, fontWeight: 500, color: MUTED }), 'ordavidmenashe.com'),
    el('img', abs({ right: 96, top: 66, width: 384, height: 498, objectFit: 'cover' }), undefined, { src: wide, width: 384, height: 498 }),
  ]);
  return render(card, fonts);
}

/**
 * The picture a video shows before it is played: a plain title card in the site's type (no photograph), 1280 by 720.
 * It is drawn while the site is built, so it needs no image file and is small.
 */
export async function videoPoster(options: { kicker: string; title: string; line: string; credit: string }): Promise<Buffer> {
  const { fonts } = await resources();
  const card = el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 1280, height: 720, background: PAPER, padding: '72px 96px 64px', fontFamily: SERIF }, [
    el('div', { fontFamily: SANS, fontSize: 26, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: COBALT }, options.kicker),
    el('div', { display: 'flex', flexDirection: 'column' }, [
      el('div', { fontSize: titleSize(options.title) + 8, fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.02em', color: INK, maxWidth: 1000 }, options.title),
      el('div', { marginTop: 28, fontSize: 36, fontStyle: 'italic', color: MUTED }, options.line),
    ]),
    el('div', { display: 'flex', borderTop: `2px solid ${INK}`, paddingTop: 22, fontFamily: SANS, fontSize: 24, fontWeight: 500, color: MUTED }, options.credit),
  ]);
  return render(card, fonts, 1280, 720);
}
