import type { Metadata } from "next"; // the type for page title and description
import { Bricolage_Grotesque } from "next/font/google"; // loads the Bricolage font from Google Fonts
import Navbar from "@/components/Navbar"; // the menu bar at the top
import Footer from "@/components/Footer"; // the footer at the bottom
import "./globals.css"; // our global styles and colours

const bricolage = Bricolage_Grotesque({ // set up the font
  variable: "--font-bricolage", // make it available as a CSS variable
  subsets: ["latin"], // only load English letters (smaller download)
}); // end of font setup

export const metadata: Metadata = { // default browser tab title and description
  title: { default: "Habit Tracker", template: "%s | Habit Tracker" }, // pages show "Page name | Habit Tracker"
  description: "Track your daily habits and build streaks.", // search description
}; // end of metadata

// the outer frame shared by every page
export default function RootLayout({ children }: LayoutProps<"/">) { // children = the page being shown
  // note: no comments on the <html> lines, because even one space inside <html> breaks the page
  // <html> = the page, in English, with our font; <body> = everything you see, stacked top to bottom
  return ( // what every page is wrapped in
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-ink">
        <Navbar /> {/* menu bar at the top */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main> {/* the page content in the middle */}
        <Footer /> {/* footer at the bottom */}
      </body>
    </html> // end of page
  ); // end of the frame
} // end of RootLayout
