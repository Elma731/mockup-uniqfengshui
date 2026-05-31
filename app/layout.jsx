import './globals.css';

export const metadata = {
  title: 'Uniq Feng Shui — Spatial Harmony & Modern Luxury | Abuja',
  description:
    "Abuja's foremost interior design and spatial transformation studio. We align Feng Shui principles with contemporary African luxury design for full-home remodels, penthouses, and executive workspaces.",
  keywords: 'interior design Abuja, Feng Shui Nigeria, luxury interior Abuja, Maitama interior design, Jahi interior design, FCT spatial design',
  openGraph: {
    title: 'Uniq Feng Shui — Spatial Harmony & Modern Luxury',
    description: 'Bespoke interior design and spatial transformation in Abuja, Nigeria.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect for Google Fonts performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
