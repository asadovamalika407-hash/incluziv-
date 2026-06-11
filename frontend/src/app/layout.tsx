import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Inclusive Edu - Maxsus ta\'limga muhtoj yoshlar uchun ta\'lim platformasi',
  description: 'Maxsus ta\'limga muhtoj yoshlar uchun professional onlayn ta\'lim platformasi. Kurslar, mentorlar, sertifikatlar va qo\'llab-quvvatlash.',
  keywords: 'ta\'lim, maxsus ta\'lim, onlayn kurslar, nogironlar, inclusive education',
  authors: [{ name: 'Inclusive Edu Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0D9488',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    title: 'Inclusive Edu - Maxsus ta\'limga muhtoj yoshlar uchun ta\'lim platformasi',
    description: 'Professional onlayn ta\'lim platformasi maxsus ta\'limga muhtoj yoshlar uchun',
    url: 'https://inclusive-edu.uz',
    siteName: 'Inclusive Edu',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz" className="h-full">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="theme-color" content="#0D9488" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${inter.className} h-full bg-gray-50 antialiased`}>
        {/* Skip to content link for screen readers */}
        <a 
          href="#main-content" 
          className="skip-link"
          aria-label="Asosiy kontentga o'tish"
        >
          Asosiy kontentga o'tish
        </a>

        <Providers>
          <div className="min-h-full">
            {children}
          </div>
        </Providers>

        {/* Accessibility script for keyboard navigation */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Enhanced keyboard navigation
              document.addEventListener('keydown', function(e) {
                if (e.key === 'Tab') {
                  document.body.classList.add('keyboard-navigation');
                }
              });
              
              document.addEventListener('mousedown', function() {
                document.body.classList.remove('keyboard-navigation');
              });

              // High contrast mode toggle
              function toggleHighContrast() {
                document.body.classList.toggle('high-contrast');
                localStorage.setItem('high-contrast', document.body.classList.contains('high-contrast'));
              }

              // Load saved preference
              if (localStorage.getItem('high-contrast') === 'true') {
                document.body.classList.add('high-contrast');
              }

              // Announce page changes to screen readers
              let lastUrl = location.href;
              new MutationObserver(() => {
                const url = location.href;
                if (url !== lastUrl) {
                  lastUrl = url;
                  const announcement = document.createElement('div');
                  announcement.setAttribute('aria-live', 'polite');
                  announcement.setAttribute('aria-atomic', 'true');
                  announcement.className = 'sr-only';
                  announcement.textContent = 'Sahifa yangilandi';
                  document.body.appendChild(announcement);
                  setTimeout(() => document.body.removeChild(announcement), 1000);
                }
              }).observe(document, { subtree: true, childList: true });
            `,
          }}
        />
      </body>
    </html>
  )
}