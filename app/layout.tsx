import type { Metadata } from "next";
import '@fontsource-variable/inter';
import { promises as fs } from 'fs';
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const file = await fs.readFile(process.cwd() + '/public/content/profileData.json', 'utf8');
  const cv = JSON.parse(file);
  return {
    title: cv.general.displayName,
    description: cv.general.byline || '',
    icons: cv.general.profilePhoto
      ? {
          icon: cv.general.profilePhoto,
          shortcut: cv.general.profilePhoto,
          apple: cv.general.profilePhoto,
        }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
