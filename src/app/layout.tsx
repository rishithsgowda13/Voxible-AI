import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "../context/AppContext";

export const metadata: Metadata = {
  title: "CareBridge AI - Healthcare Communication Assistant",
  description: "Context-Aware Healthcare Communication Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-offwhite text-charcoal selection:bg-teal-200">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
