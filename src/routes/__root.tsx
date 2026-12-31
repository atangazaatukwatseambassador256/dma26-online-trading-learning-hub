import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NotFoundPage } from '@/components/error-pages'

import '../styles.css'
import '../dma.css'

const siteName = 'Worldwide Opportunities | Online Jobs & Work Opportunities'
const siteDescription = 'Worldwide Opportunities helps people discover online jobs, digital work, practical learning resources and ways to build skills for earning online.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteName },
      { name: 'description', content: siteDescription },
      {
        name: 'google-site-verification',
        content: 'VpWEhSlYfs7Af5ujVubA3myj5jt2d8pFXQh9UOw365Q',
      },
      { property: 'og:site_name', content: 'Worldwide Opportunities' },
      { property: 'og:title', content: siteName },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://dma26-online-trading-learning-hub.netlify.app/' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: siteName },
      { name: 'twitter:description', content: siteDescription },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://dma26-online-trading-learning-hub.netlify.app/',
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <IdentityLink />
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
        <Scripts />
      </body>
    </html>
  )
}

function IdentityLink() {
  useEffect(() => {
    const { pathname, hash } = window.location
    if (pathname !== '/account' && /^#(?:confirmation_token|invite_token|recovery_token|email_change_token|error)=/.test(hash)) {
      window.location.replace(`/account${hash}`)
    }
  }, [])
  return null
}
