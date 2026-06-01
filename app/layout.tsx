import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StreamPeak – Optimize Your Twitch Schedule',
  description: 'Analyze viewer data and competitor schedules to find the best times to stream for maximum audience growth.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ee900951-30b5-47d7-8f06-c6a1c32d725c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
