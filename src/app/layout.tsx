import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import Navbar from "../components/Navbar"
import { Suspense } from "react"
import { ClerkProvider } from "@clerk/nextjs"

export const metadata: Metadata = {
  title: "InnoLink - Tech Social Network",
  description: "The social media platform for tech professionals",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          {children}
        </Suspense>
      </body>
    </html>
    </ClerkProvider>
  )
}
