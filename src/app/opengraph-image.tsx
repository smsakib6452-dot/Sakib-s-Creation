import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

export const runtime = 'nodejs';
export const alt = "Sakib's Creation — I design websites, brands and social posts";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const assetsDir = path.join(process.cwd(), 'src', 'app', '_og-assets');

  const archivoRegular = fs.readFileSync(path.join(assetsDir, 'Archivo-Regular.ttf'));
  const archivoExtraBold = fs.readFileSync(path.join(assetsDir, 'Archivo-ExtraBold.ttf'));
  const archivoBlack = fs.readFileSync(path.join(assetsDir, 'ArchivoBlack-Regular.ttf'));

  const portraitBase64 = fs
    .readFileSync(path.join(assetsDir, 'sakib-portrait-og.png'))
    .toString('base64');
  const portraitSrc = `data:image/png;base64,${portraitBase64}`;

  const symbolBase64 = fs
    .readFileSync(path.join(assetsDir, 'symbol-dark-og.png'))
    .toString('base64');
  const symbolSrc = `data:image/png;base64,${symbolBase64}`;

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
          fontFamily: 'Archivo',
          padding: '52px 64px 0 64px',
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
            width: '640px',
            height: '530px',
            paddingBottom: '40px',
          }}
        >
          {/* Real Symbol + Archivo Black Wordmark */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={symbolSrc}
              alt=""
              width={27}
              height={36}
              style={{ objectFit: 'contain' }}
            />
            <span
              style={{
                fontFamily: 'Archivo Black',
                fontSize: 18,
                color: '#1A1714',
                letterSpacing: '0em',
              }}
            >
              SAKIB&apos;S CREATION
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
                fontFamily: 'Archivo',
                fontWeight: 800,
                fontSize: 66,
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                color: '#1A1714',
              }}
            >
              <div style={{ display: 'flex', gap: '16px' }}>
                <span>I design</span>
                <span style={{ color: '#E8571A' }}>websites,</span>
              </div>
              <span>brands and</span>
              <span>social posts</span>
            </div>

            <div
              style={{
                fontSize: 20,
                fontWeight: 400,
                color: '#5C564F',
              }}
            >
              Web designer &amp; graphic designer · Chattogram, Bangladesh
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
          name: 'Archivo',
          data: archivoRegular,
          style: 'normal',
          weight: 400,
        },
        {
          name: 'Archivo',
          data: archivoExtraBold,
          style: 'normal',
          weight: 800,
        },
        {
          name: 'Archivo Black',
          data: archivoBlack,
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
