// frontend/src/app/layout.js
import './globals.css'; // Make sure this path is correct
// Removed: import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from './context/AuthContext'; // Import AuthProvider
import Head from 'next/head'; // Import Head for title/meta if you want to explicitly manage favicon/meta here

// Removed: const geistSans = Geist({ ... });
// Removed: const geistMono = Geist_Mono({ ... });

export const metadata = {
  title: 'My Coding Dashboard', // Updated title
  description: 'A personal coding dashboard for project management and progress tracking.', // Updated description
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" /> {/* Ensure you have a favicon.ico in public folder */}
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Head>
      {/* Removed geistSans.variable and geistMono.variable from body className */}
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}