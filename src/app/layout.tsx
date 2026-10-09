import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "../context/AppContext";

export const metadata: Metadata = {
  title: "VoxAble AI — Online Adaptive Speech & Hearing Platform",
  description: "VoxAble AI: Online AI-Assisted Adaptive Communication Platform for Speech and Hearing Accessibility",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-full flex flex-col bg-offwhite text-charcoal selection:bg-teal-200">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
