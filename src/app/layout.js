import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: {
    default: "BloodLink — Blood Donation Coordination Prototype",
    template: "%s | BloodLink",
  },
  description:
    "BloodLink by TRIAXIS is a Bangladesh-focused static frontend prototype for organizing donor discovery, emergency blood request drafts, and transparent request tracking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FAF8F6] text-[#202124] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
