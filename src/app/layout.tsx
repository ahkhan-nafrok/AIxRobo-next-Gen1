import type { Metadata } from "next"
import { Syne, DM_Sans } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/layout/Providers"

// ─── Fonts ────────────────────────────────────────────────────────────────────
// Syne — geometric display: the DNA of the AIxRobo logo letterforms
// DM Sans — clean, humanist body: Neuralink/OpenAI body text feel
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
})

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: "AIxRobo — AI Research & Robotics Lab",
    template: "%s | AIxRobo",
  },
  description:
    "AIxRobo is a cutting-edge AI research and robotics lab pushing the boundaries of intelligent systems.",
  metadataBase: new URL("https://aixrobo.com"),
  openGraph: {
    title: "AIxRobo — AI Research & Robotics Lab",
    description: "Pushing the frontier of AI and autonomous robotics.",
    url: "https://aixrobo.com",
    siteName: "AIxRobo",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIxRobo — AI Research & Robotics Lab",
  },
  robots: { index: true, follow: true },
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#030303] text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}