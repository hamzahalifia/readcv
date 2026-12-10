import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import profileData from '../public/content/profileData.json';

export const alt = profileData.general.byline;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  const imageBuffer = await readFile(
    path.join(process.cwd(), 'public/content/media/profilePhoto.png')
  );
  const imageSrc = `data:image/png;base64,${imageBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={imageSrc}
          width="400"
          height="400"
          style={{ borderRadius: '50%', objectFit: 'cover' }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
