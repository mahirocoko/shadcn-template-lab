import type { LinksFunction } from "react-router";
import { Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import "@/styles/globals.css";

export const links: LinksFunction = () => [];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <Meta />
        <Links />
      </head>
      <body>
        <div className="min-h-screen bg-background">
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
              <nav className="flex items-center space-x-6">
                <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">
                  Home
                </Link>
                <Link
                  to="/components"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  Components
                </Link>
              </nav>
            </div>
          </header>
          <main className="container py-6">{children}</main>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
