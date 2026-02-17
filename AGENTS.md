# AGENTS.md - Coding Guidelines

> Guidelines for AI agents working in this shadcn/ui + Vite + React codebase.

## Build Commands

```bash
# Development
pnpm dev                 # Start Vite dev server

# Production
pnpm build               # TypeScript check + Vite build
pnpm preview             # Preview production build

# Code Quality
pnpm lint                # Run Biome linter
pnpm format              # Format with Biome (write)
pnpm check               # Run Biome check (lint + format)
```

**Note:** No test runner configured. To add tests, install and configure Vitest or Jest.

## Tech Stack

- **Framework:** React 19 + Vite 7
- **UI Library:** shadcn/ui (base-vega style) with @base-ui/react primitives
- **Styling:** Tailwind CSS 4 with CSS variables
- **Routing:** React Router 7
- **Icons:** Lucide React
- **Package Manager:** pnpm

## Code Style

### Biome Configuration
- **Formatter:** 2-space indentation, 120 char line width, LF endings
- **Quotes:** Double quotes (`"`) for strings
- **Semicolons:** Always required
- **Format on save:** Run `pnpm format` before committing

### TypeScript
- **Strict mode enabled** - no `any`, no `@ts-ignore`
- Use explicit types for function parameters and returns
- Prefer `interface` over `type` for object shapes
- Path alias: `@/` maps to `./src/`

### Imports
```typescript
// Order: React → External libs → Internal (@/) → Relative
import { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

### Naming Conventions
- **Components:** PascalCase (`Button`, `MainLayout`)
- **Files:** Kebab-case (`button.tsx`, `main-layout.tsx`)
- **Functions/Variables:** camelCase (`handleClick`, `isOpen`)
- **Constants:** UPPER_SNAKE_CASE for true constants
- **Types/Interfaces:** PascalCase with descriptive names

## Component Patterns

### shadcn/ui Components
Located in `src/components/ui/`. Use class-variance-authority (CVA) for variants:

```typescript
const buttonVariants = cva(
  "base-classes",
  {
    variants: {
      variant: { default: "...", destructive: "..." },
      size: { default: "...", sm: "...", lg: "..." },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
```

### Component Structure
```typescript
interface ButtonProps extends React.ComponentProps<typeof ButtonPrimitive>,
  VariantProps<typeof buttonVariants> {}

function Button({ className, variant = "default", size = "default", ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
```

### Styling with Tailwind
- Use semantic CSS variables: `bg-background`, `text-foreground`
- Combine with `cn()` utility for conditional classes
- Prefer composition over inline styles

## File Organization

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   └── layout/       # Layout components
├── pages/            # Route pages
├── routes/           # Router configuration
├── lib/
│   └── utils.ts      # cn() and utilities
└── styles/
    ├── globals.css   # Tailwind + CSS vars
    └── design-tokens.ts  # Typed token access
```

## Error Handling

- **No empty catch blocks** - always handle errors
- Use proper error types, avoid `any`
- For async operations, use try/catch with typed errors
- Never suppress type errors with `@ts-ignore` or `as any`

## Git Workflow

- Follow conventional commits with emoji prefix
- Format: `<type>: <emoji> <subject>` (no scope)
- Examples: `feat: ✨ add new component`, `fix: 🐛 correct button size`
- Always run `pnpm check` before committing

## Important Notes

1. **Base UI, not Radix:** Components use `@base-ui/react` primitives (not Radix)
2. **CSS Variables:** Theme tokens are CSS variables in `globals.css`
3. **No asChild:** Base UI uses different composition patterns than Radix
4. **React 19:** Uses new JSX transform, no need to import React
