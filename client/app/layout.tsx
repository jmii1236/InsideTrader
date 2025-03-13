import "@/styles/globals.css"
import { Inter } from "next/font/google"
import type React from "react" // Import React
import { Nav } from "@/components/navbar";
const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className= "flex lg:flex-cols-[auto_1fr] h-screen ">
          <Nav />
          <main className="flex-1 overflow-visible">{children}</main>
        </div>
      </body>
    </html>
  )
}

