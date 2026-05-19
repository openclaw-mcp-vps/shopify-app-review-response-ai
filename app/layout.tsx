import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewReply AI — AI-Powered Shopify App Review Responses",
  description: "Automatically generate personalized responses to negative Shopify app reviews. Improve ratings and retain users with AI-crafted replies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6d25c19e-2dda-4d0a-8582-e3f9c3d39e64"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
