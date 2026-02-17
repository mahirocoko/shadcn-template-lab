import { ArrowRight, Box, Code2, ExternalLink, Github, Layers, Palette, Sparkles, Type, Zap } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Beautiful Components",
    description: "Pre-built, accessible components designed with meticulous attention to detail and modern aesthetics.",
    icon: Palette,
    badge: "UI",
  },
  {
    title: "Type-Safe",
    description: "Full TypeScript support with comprehensive type definitions for an exceptional developer experience.",
    icon: Type,
    badge: "DX",
  },
  {
    title: "Customizable",
    description: "Easily theme and extend components using CSS variables and Tailwind to match your brand identity.",
    icon: Sparkles,
    badge: "Theme",
  },
];

const stats = [
  { value: "50+", label: "Components", icon: Box },
  { value: "100%", label: "TypeScript", icon: Code2 },
  { value: "A11y", label: "Accessible", icon: Layers },
  { value: "0", label: "Config Needed", icon: Zap },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="container text-center">
        <Badge
          variant="secondary"
          className="mb-6 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary"
        >
          <Sparkles className="mr-1.5 size-3" aria-hidden="true" />
          shadcn/ui Template
        </Badge>

        <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">Build</span>
          <span className="inline-block font-extrabold text-primary">Beautiful</span>
          <span className="block">Interfaces</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          A modern React template with shadcn/ui components. Start building your next project with confidence, speed,
          and style.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/components"
            className={buttonVariants({
              size: "lg",
              className:
                "min-w-[180px] font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30",
            })}
          >
            View Components
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "min-w-[180px] font-medium hover:bg-accent",
            })}
          >
            Documentation
            <ExternalLink className="ml-2 size-4 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="container" aria-label="Project statistics">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/50 bg-card/50 p-6 text-center backdrop-blur-sm hover:border-primary/20 hover:bg-card hover:shadow-lg"
              >
                <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container" aria-labelledby="features-heading">
        <div className="mb-12 text-center">
          <h2 id="features-heading" className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Why Choose This Template?
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Everything you need to build stunning, accessible, and performant web applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/20 hover:shadow-xl"
              >
                <CardHeader>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <Badge variant="outline" className="border-primary/20 bg-primary/5 font-medium text-primary">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="container">
        <div className="rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 p-8 shadow-2xl shadow-primary/5 sm:p-12 md:p-16">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-base text-muted-foreground sm:text-lg">
              Explore our component showcase to see what&apos;s possible. Build faster, design better.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/components"
                className={buttonVariants({
                  size: "lg",
                  className: "min-w-[200px] font-semibold shadow-lg hover:shadow-xl",
                })}
              >
                Browse Components
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/shadcn-ui/ui"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className: "min-w-[200px] font-medium",
                })}
              >
                <Github className="mr-2 size-4" aria-hidden="true" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="container border-t border-border/50 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Built with <span className="font-medium text-foreground">React</span>,{" "}
          <span className="font-medium text-foreground">Vite</span>, and{" "}
          <span className="font-medium text-foreground">shadcn/ui</span>
        </p>
      </footer>
    </div>
  );
}
