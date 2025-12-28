import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

// Add this metadata object
export const metadata = {
  title: {
    default: "WideHatt",
    template: "%s | WideHatt", // This allows subpages to be "Analysis | WideHatt"
  },
  description: "Advanced analysis and history tracking dashboard.",
  keywords: ["SaaS", "Dashboard", "Analysis", "Zinc UI"],
  authors: [{ name: "Your Name" }],
  icons: {
    icon: "/favicon.ico", // Ensure you have a favicon in your /public folder
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased"> 
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}