import type { Metadata } from "next";
import '@fontsource-variable/inter';
import profileData from '../public/content/profileData.json';
import { siteUrl } from './site-url';
import "./globals.css";

const { general } = profileData;
const title = `${general.displayName} | B2B ${general.profession}`;
const description = `${general.displayName} is a B2B product designer in ${general.location}. Explore his work on enterprise tools, experience, and speaking engagements.`;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/',
    siteName: general.displayName,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: general.profilePhoto
    ? {
        icon: general.profilePhoto,
        shortcut: general.profilePhoto,
        apple: general.profilePhoto,
      }
    : undefined,
};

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
