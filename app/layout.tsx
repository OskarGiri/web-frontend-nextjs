import type { Metadata } from "next";
import { SessionProvider } from "@/app/auth/session";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blink - Dating App",
  description: "Find your perfect match on Blink",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}

