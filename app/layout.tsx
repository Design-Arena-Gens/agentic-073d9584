"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import { useEffect, useState } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

type Theme = "light" | "dark";

function usePreferredTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return theme;
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  usePreferredTheme();

  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Agentic Hello</title>
        <meta
          name="description"
          content="A friendly agentic greeter powered by Next.js"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
