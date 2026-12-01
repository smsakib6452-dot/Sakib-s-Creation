import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

export const runtime = 'nodejs';
export const alt = "Sakib's Creation — I design brands, social posts and websites";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const assetsDir = path.join(process.cwd(), 'src', 'app', '_og-assets');

  const instrumentRegular = fs.readFileSync(
    path.join(assetsDir, 'InstrumentSerif-Regular.ttf')
  );
  const instrumentItalic = fs.readFileSync(
    path.join(assetsDir, 'InstrumentSerif-Italic.ttf')
  );
  const jakartaRegular = fs.readFileSync(
    path.join(assetsDir, 'PlusJakartaSans-Regular.ttf')
  );
  const portraitBase64 = fs
    .readFileSync(path.join(assetsDir, 'sakib-portrait-og.png'))
    .toString('base64');
  const portraitSrc = `data:image/png;base64,${portraitBase64}`;

  const imgResponse = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          backgroundColor: '#F6F3EE',
          color: '#1A1714',
          fontFamily: 'Plus Jakarta Sans',
          padding: '56px 64px 0 64px',
        }}
      >
        {/* Thin 1px Line Near Bottom (Behind Portrait) */}
        <div
          style={{
            position: 'absolute',
            left: '64px',
            right: '64px',
            bottom: '44px',
            height: '1px',
            backgroundColor: '#D9D2C7',
          }}
        />

        {/* Left Column */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '630px',
            height: '530px',
            paddingBottom: '40px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontFamily: 'Instrument Serif',
              fontSize: 32,
              lineHeight: 1.1,
              color: '#1A1714',
              letterSpacing: '-0.01em',
            }}
          >
            <span>Sakib&apos;s&nbsp;</span>
            <span style={{ fontStyle: 'italic', color: '#E8571A' }}>
              Creation
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontFamily: 'Instrument Serif',
                fontSize: 82,
                lineHeight: 0.98,
                letterSpacing: '-0.02em',
                color: '#1A1714',
              }}
            >
              <span>I design brands,</span>
              <span>social posts and</span>
              <span style={{ fontStyle: 'italic', color: '#E8571A' }}>
                websites
              </span>
            </div>

            <div
              style={{
                fontSize: 20,
                color: '#5C564F',
              }}
            >
              Graphic designer &amp; web developer · Chattogram, Bangladesh
            </div>
          </div>
        </div>

        {/* Right Column: Cut-out Portrait Standing on Bottom Edge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
            position: 'absolute',
            right: '40px',
            bottom: 0,
            width: '490px',
            height: '560px',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt="Sakib"
            width={490}
            height={490}
            style={{
              objectFit: 'contain',
              objectPosition: 'bottom right',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Instrument Serif',
          data: instrumentRegular,
          style: 'normal',
          weight: 400,
        },
        {
          name: 'Instrument Serif',
          data: instrumentItalic,
          style: 'italic',
          weight: 400,
        },
        {
          name: 'Plus Jakarta Sans',
          data: jakartaRegular,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  );

  const rawPng = Buffer.from(await imgResponse.arrayBuffer());
  const optimizedPng = await sharp(rawPng)
    .png({ palette: true, quality: 85, compressionLevel: 9 })
    .toBuffer();

  return new Response(new Uint8Array(optimizedPng), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, immutable, no-transform, max-age=31536000',
    },
  });
}
