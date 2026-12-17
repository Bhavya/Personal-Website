import { ThemeProvider } from '@/components/theme-provider'
import { BASE_URL, PERSON_ID } from '@/config'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/react'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

const title = 'Bhavya Kashyap'
const homeTitle = 'Bhavya Kashyap | Fintech infrastructure and AI agents'
const description =
    'Bhavya Kashyap writes about fintech infrastructure and AI agents in banking. She founded Democratized AI Foundry and managed infrastructure teams at Chime.'

export const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),
    title: {
        default: homeTitle,
        template: `%s | ${title}`,
    },
    description,
    authors: [{ name: title, url: BASE_URL }],
    creator: title,
    keywords: [
        'Bhavya Kashyap',
        'technology',
        'San Francisco Bay Area',
        'infrastructure',
        'payments',
        'AI agents',
        'developer platforms',
        'fintech',
        'AI',
        'startups',
    ],
    alternates: {
        canonical: '/',
        types: {
            'application/rss+xml': [
                { url: '/blog/rss.xml', title: 'Bhavya Kashyap | Blog' },
                { url: '/notes/rss.xml', title: 'Bhavya Kashyap | Notes' },
            ],
        },
    },
    icons: {
        icon: [
            { url: '/favicon.svg', type: 'image/svg+xml' },
            { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
        ],
        shortcut: '/favicon.ico',
        apple: '/favicon.svg',
    },
    openGraph: {
        title,
        description,
        url: BASE_URL,
        siteName: title,
        images: [
            {
                url: '/images/profile.png',
                width: 700,
                height: 875,
                alt: 'Bhavya Kashyap',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        creator: '@bhavbhavbhav',
        images: ['/images/profile.png'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
    themeColor: '#0b0a0d',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
}

const personStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Bhavya Kashyap',
    url: BASE_URL,
    image: `${BASE_URL}/images/profile.png`,
    description,
    disambiguatingDescription:
        'Works on fintech infrastructure and AI agents in the San Francisco Bay Area. Founder of Democratized AI Foundry. Spent five years at Chime, mostly managing platform and infrastructure teams. Previously at Cocoon, Amazon, Microsoft, and Facebook.',
    jobTitle: 'Founder, Democratized AI Foundry',
    homeLocation: {
        '@type': 'Place',
        name: 'San Francisco Bay Area, California',
    },
    alumniOf: [
        {
            '@type': 'CollegeOrUniversity',
            name: 'University of Waterloo',
            url: 'https://uwaterloo.ca',
        },
        {
            '@type': 'CollegeOrUniversity',
            name: 'University of California, Berkeley, Haas School of Business',
            url: 'https://haas.berkeley.edu',
        },
    ],
    worksFor: [
        {
            '@type': 'Organization',
            name: 'Democratized AI Foundry',
            url: 'https://www.daifoundry.com/',
            founder: { '@id': PERSON_ID },
        },
        {
            '@type': 'Organization',
            name: 'Mithuna Capital',
            url: 'https://www.mithuna.capital/',
        },
    ],
    sameAs: [
        'https://www.linkedin.com/in/bhavya-kashyap/',
        'https://github.com/Bhavya',
        'https://x.com/bhavbhavbhav',
        'https://www.tiktok.com/@madebybhavya',
    ],
    knowsAbout: [
        'Fintech infrastructure',
        'Payments',
        'AI agents in banking',
        'Agent identity and authorization',
        'Platform infrastructure',
        'Distributed systems',
        'Open-source AI',
    ],
}

interface RootLayoutProps {
    children: ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
                />
                <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" disableTransitionOnChange>
                    {children}
                </ThemeProvider>
                <Analytics />
            </body>
        </html>
    )
}

export default RootLayout
