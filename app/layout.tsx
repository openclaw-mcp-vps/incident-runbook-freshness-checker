import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Runbook Freshness Checker — Alert When Incident Runbooks Go Stale',
  description: 'Monitor GitHub/GitLab repositories for incident runbook freshness. Get alerted via email or Slack when playbooks become stale. Built for DevOps and SRE teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="abed09e8-5713-4cd8-9770-5f544ac19bda"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
