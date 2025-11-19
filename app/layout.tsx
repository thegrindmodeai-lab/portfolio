import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ReactNode } from "react";

export const metadata = {
  title: "Academic Portfolio",
  description: "Professional academic portfolio website",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site">
          {/* Client sidebar component */}
          <Sidebar />

          {/* Main content */}
          <main className="main">
            <div className="container">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
