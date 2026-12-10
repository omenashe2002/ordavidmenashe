import { videoPoster } from '../../lib/share-card';

// The picture shown on the paper's video before it is played: /video/overview-poster.png (see src/lib/share-card.ts).
export async function GET() {
  const image = await videoPoster({
    kicker: 'Video overview',
    title: 'Who Pays When the Agent Pays?',
    line: 'The paper in about ten minutes',
    credit: 'Menashe, Zager & Weintraub \u00b7 Paul Hastings Fintech Crypto Legal Hackathon',
  });
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } });
}
