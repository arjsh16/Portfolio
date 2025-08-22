// app/layout.tsx
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import AnimatedLayout from "@/components/AnimatedLayout"

export const metadata = {
  title: "Arjun Sharma Portfolio",
  description: "Personal portfolio of Arjun Sharma, can be used to contact me.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AnimatedLayout>{children}</AnimatedLayout>
        </ThemeProvider>
      </body>
    </html>
  )
}
