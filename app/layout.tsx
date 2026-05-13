import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Cost Attribution Tracker — Know What Your App Really Costs',
  description: 'Attribute API costs to specific features and customers. Track usage by feature, customer, and user action to identify which parts of your app are most expensive to operate.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b30a62af-56dd-4818-825e-1bcad25c94c5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
