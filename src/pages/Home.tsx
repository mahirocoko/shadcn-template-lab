import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Beautiful Components",
    description: "Pre-built, accessible components designed with attention to detail.",
    badge: "UI",
  },
  {
    title: "Type-Safe",
    description: "Full TypeScript support for a better developer experience.",
    badge: "DX",
  },
  {
    title: "Customizable",
    description: "Easily theme and extend components to match your brand identity.",
    badge: "Theme",
  },
];

function Home() {
  return (
    <div className="space-y-16">
      <section className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="mb-4">
          shadcn/ui Template
        </Badge>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Build Beautiful Interfaces
          <span className="block text-muted-foreground">Faster Than Ever</span>
        </h1>
        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          A modern React template with shadcn/ui components. Start building your next project with confidence.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/components">View Components</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer">
              Documentation
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">Why Choose This Template?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="mb-2">
                  <Badge variant="outline">{feature.badge}</Badge>
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl">
        <Card className="bg-accent/50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Ready to Get Started?</CardTitle>
            <CardDescription className="text-base">
              Explore our component showcase to see what's possible.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg">
              <Link to="/components">Browse Components</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <footer className="text-center">
        <p className="text-sm text-muted-foreground">Built with React, Vite, and shadcn/ui</p>
      </footer>
    </div>
  );
}

export default Home;
