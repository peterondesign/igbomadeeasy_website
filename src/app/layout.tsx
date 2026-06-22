import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IgboMadeEasy - Learn Igbo Language Online",
  description: "Master the Igbo language with interactive lessons, daily practice reminders, and cultural insights",
  icons: {
    icon: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body>{children}</body>
    </html>
  );
}
