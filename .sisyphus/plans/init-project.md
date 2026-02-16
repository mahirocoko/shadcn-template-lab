# React + shadcn/ui Project Initialization

## TL;DR

> **Quick Summary**: Initialize a Vite + React + TypeScript project with shadcn/ui (20 common components), Tailwind v4, React Router, and Biome. Set up design system with neutral theme and create 2 sample pages.
> 
> **Deliverables**: 
> - Vite project scaffolding
> - Tailwind v4 with @tailwindcss/vite plugin
> - shadcn/ui with ~20 common components
> - React Router with 2 routes (Home, Components)
> - Biome formatter + linter
> - Design system (CSS variables, tokens)
> - Sample pages demonstrating components
> 
> **Estimated Effort**: Medium
> **Parallel Execution**: YES - 4 waves
> **Critical Path**: Task 1 → Task 2 → Task 3 → Task 5 → Task 6 → Task 11

---

## Context

### Original Request
ช่วย init project ให้หน่อย stack ใช้ react, shadcn ui, react router, tailwind v4 ใช้ kebab-case และใช้ typescript ด้วยนะ แล้วก็ ใช้ biome formatter config ที่ฉันชอบ และอยากให้ install ui ทั้งหมดของ shadcn ui ด้วยนะ สร้าง design system ให้ดีด้วย

### Interview Summary
**Key Discussions**:
- Build Tool: Vite (เหมาะกับ React + Tailwind v4)
- Location: Current directory (ไม่สร้าง subdirectory)
- Base Color: Neutral (warm gray)
- Testing: ไม่ต้อง setup
- Tailwind: v4 (ยอมรับ bleeding-edge)
- Components: Common ones only (~20 ตัว) ไม่ใช่ทั้งหมด
- Package Manager: npm (default)
- Sample Pages: 2 หน้า (Home + Components Showcase)

**Research Findings**:
- shadcn/ui รองรับ Tailwind v4 แล้ว (Feb 2025)
- ใช้ `@tailwindcss/vite` plugin แทน PostCSS
- shadcn CLI ใช้ `npx shadcn@latest init`
- Context7: `/shadcn-ui/ui` และ `/tailwindlabs/tailwindcss.com`

### Metis Review
**Identified Gaps** (addressed):
- ✅ Component scope: จาก "ทั้งหมด" มาเป็น "common ones ~20 ตัว"
- ✅ Tailwind v4 bleeding-edge risk: user ยอมรับแล้ว
- ✅ Package manager: ใช้ npm เป็น default
- ✅ Sample pages: กำหนดเป็น 2 หน้า
- ✅ Biome config: เพิ่ม linter section

---

## Work Objectives

### Core Objective
Initialize a production-ready React project with shadcn/ui component library, modern tooling (Vite, Tailwind v4, Biome), routing, and a solid design system foundation.

### Concrete Deliverables
- `package.json` with all dependencies
- `vite.config.ts` with Tailwind v4 plugin
- `src/components/ui/` with ~20 shadcn components
- `src/pages/` with 2 sample pages
- `src/routes/` with React Router setup
- `biome.json` with formatter + linter
- `src/styles/globals.css` with design tokens
- `components.json` with shadcn config

### Definition of Done
- [ ] `npm run dev` starts without errors
- [ ] All 20 components render without errors
- [ ] Biome format check passes
- [ ] TypeScript compiles without errors
- [ ] 2 routes work correctly (/ and /components)
- [ ] Design tokens applied consistently

### Must Have
- Vite + React + TypeScript scaffolding
- Tailwind v4 with @tailwindcss/vite
- ~20 common shadcn/ui components installed
- React Router with BrowserRouter
- Biome formatter with user-specified config
- Biome linter with sensible defaults
- Neutral color theme
- kebab-case file naming
- 2 sample pages (Home, Components)
- Design system CSS variables

### Must NOT Have (Guardrails)
- ❌ All 50+ shadcn components (scope creep)
- ❌ Testing infrastructure (out of scope)
- ❌ State management libraries
- ❌ Backend integration
- ❌ Authentication system
- ❌ Deployment config
- ❌ Custom design token documentation site
- ❌ Storybook
- ❌ PWA features

---

## Verification Strategy (MANDATORY)

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed.

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: None
- **Framework**: N/A
- **Agent QA**: Playwright for UI verification, Bash for build/compile checks

### QA Policy
Every task includes agent-executed QA scenarios. Evidence saved to `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`.

| Deliverable Type | Verification Tool | Method |
|------------------|-------------------|--------|
| Project Setup | Bash | Check file existence, npm install |
| Tailwind Config | Bash | Check vite.config.ts for plugin |
| Components | Playwright | Navigate to page, verify components render |
| Router | Playwright | Navigate routes, verify URL changes |
| Biome | Bash | Run `npx @biomejs/biome check .` |
| Build | Bash | Run `npm run build`, check exit code |

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation - start immediately):
├── Task 1: Vite project scaffolding [quick]
├── Task 2: Tailwind v4 setup [quick]
├── Task 3: shadcn/ui initialization [quick]
└── Task 4: Biome config setup [quick]

Wave 2 (Components installation - MAX PARALLEL):
├── Task 5: Core components (button, card, input, etc.) [quick]
├── Task 6: Feedback components (alert, toast, dialog, etc.) [quick]
├── Task 7: Data display components (table, badge, avatar, etc.) [quick]
└── Task 8: Navigation components (tabs, dropdown, etc.) [quick]

Wave 3 (Router + Pages + Design System):
├── Task 9: React Router setup [quick]
├── Task 10: Design system (CSS variables, tokens) [quick]
├── Task 11: Home page [quick]
└── Task 12: Components showcase page [quick]

Wave 4 (Final verification):
├── Task 13: Build verification [quick]
├── Task 14: Biome format check [quick]
└── Task 15: Final QA [quick]

Wave FINAL (Independent review - 4 parallel):
├── Task F1: Plan compliance audit (oracle)
├── Task F2: Code quality review (unspecified-high)
├── Task F3: Real manual QA (unspecified-high)
└── Task F4: Scope fidelity check (deep)

Critical Path: Task 1 → Task 2 → Task 3 → Task 5-8 → Task 9 → Task 11-12 → Task 13-15 → F1-F4
Parallel Speedup: ~60% faster than sequential
Max Concurrent: 4 (Wave 2)
```

### Dependency Matrix

| Task | Depends On | Blocks | Wave |
|------|------------|--------|------|
| 1 | — | 2, 3, 4 | 1 |
| 2 | 1 | 3 | 1 |
| 3 | 2 | 5-8 | 1 |
| 4 | — | 14 | 1 |
| 5 | 3 | 9 | 2 |
| 6 | 3 | 9 | 2 |
| 7 | 3 | 9 | 2 |
| 8 | 3 | 9 | 2 |
| 9 | 5-8 | 11-12 | 3 |
| 10 | 3 | 11-12 | 3 |
| 11 | 9, 10 | 13 | 3 |
| 12 | 9, 10 | 13 | 3 |
| 13 | 11-12 | 15 | 4 |
| 14 | 4 | 15 | 4 |
| 15 | 13, 14 | F1-F4 | 4 |
| F1-F4 | 15 | — | FINAL |

### Agent Dispatch Summary

| Wave | # Parallel | Tasks → Agent Category |
|------|------------|----------------------|
| 1 | **4** | T1-T4 → `quick` |
| 2 | **4** | T5-T8 → `quick` |
| 3 | **4** | T9-T12 → `quick` |
| 4 | **3** | T13-T15 → `quick` |
| FINAL | **4** | F1 → `oracle`, F2-F4 → `unspecified-high` |

---

## TODOs

- [ ] 1. Vite project scaffolding

  **What to do**:
  - Run `npm create vite@latest . -- --template react-ts`
  - **IMPORTANT**: When prompted "Target directory is not empty...", choose "Ignore files and continue" (to preserve `.sisyphus/`)
  - Run `npm install` after scaffolding
  - Run `git init` to initialize git repository (for commits in later tasks)
  - Create `.gitignore` with standard Node.js ignores (node_modules, dist, .DS_Store, etc.)
  - Verify basic structure exists

  **Must NOT do**:
  - Don't modify vite.config.ts yet (Task 2 will handle it)
  - Don't install additional packages yet
  - Don't delete `.sisyphus/` directory

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Simple scaffolding task with clear commands
  - **Skills**: None needed
  - **Skills Evaluated but Omitted**:
    - All others: Not relevant for scaffolding

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 4)
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 2, Task 3
  - **Blocked By**: None

  **References**:
  - Official Vite docs: https://vitejs.dev/guide/
  - Command: `npm create vite@latest . -- --template react-ts`

  **Acceptance Criteria**:
  - [ ] `package.json` exists with vite, react, typescript dependencies
  - [ ] `vite.config.ts` exists
  - [ ] `tsconfig.json` exists
  - [ ] `src/` directory exists with basic structure
  - [ ] `npm install` completed without errors
  - [ ] `.git/` directory exists (git initialized)
  - [ ] `.gitignore` exists with standard ignores
  - [ ] `.sisyphus/` directory preserved

  **QA Scenarios**:

  ```
  Scenario: Verify Vite scaffolding
    Tool: Bash
    Preconditions: Directory with .sisyphus/ folder
    Steps:
      1. Check file existence: test -f package.json && echo "OK"
      2. Check file existence: test -f vite.config.ts && echo "OK"
      3. Check file existence: test -f tsconfig.json && echo "OK"
      4. Check git initialized: test -d .git && echo "OK"
      5. Check .gitignore exists: test -f .gitignore && echo "OK"
      6. Check .sisyphus preserved: test -d .sisyphus && echo "OK"
      7. Run: npm list vite react typescript
    Expected Result: All files exist, packages installed, git ready
    Failure Indicators: Missing files, npm errors, or deleted .sisyphus
    Evidence: .sisyphus/evidence/task-1-scaffolding.log
  ```

  **Evidence to Capture**:
  - [ ] Screenshot of directory listing
  - [ ] package.json content
  - [ ] npm install output log

  **Commit**: YES
  - Message: `chore: scaffold vite react typescript project`
  - Files: All new files
  - Pre-commit: N/A (first commit)

---

- [ ] 2. Tailwind CSS v4 setup

  **What to do**:
  - Install `tailwindcss@latest` and `@tailwindcss/vite@latest`
  - Update `vite.config.ts` to use `@tailwindcss/vite` plugin
  - Create `src/styles/globals.css` with `@import "tailwindcss";`
  - Remove any existing tailwind.config.js (v4 doesn't use it)

  **Must NOT do**:
  - Don't create tailwind.config.js (v4 uses CSS-based config)
  - Don't use PostCSS setup (use Vite plugin instead)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Package installation and config update
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 3
  - **Blocked By**: Task 1

  **References**:
  - Tailwind v4 Vite docs: https://tailwindcss.com/docs/installation/using-vite
  - Code: `import tailwindcss from "@tailwindcss/vite";`

  **Acceptance Criteria**:
  - [ ] `package.json` has tailwindcss and @tailwindcss/vite
  - [ ] `vite.config.ts` imports and uses tailwindcss plugin
  - [ ] `src/styles/globals.css` exists with `@import "tailwindcss";`
  - [ ] No `tailwind.config.js` exists

  **QA Scenarios**:

  ```
  Scenario: Verify Tailwind v4 setup
    Tool: Bash
    Preconditions: Task 1 completed
    Steps:
      1. Check package.json: grep -q "tailwindcss" package.json && echo "OK"
      2. Check vite.config.ts: grep -q "@tailwindcss/vite" vite.config.ts && echo "OK"
      3. Check globals.css: grep -q '@import "tailwindcss"' src/styles/globals.css && echo "OK"
      4. Verify no tailwind.config.js: test ! -f tailwind.config.js && echo "OK"
    Expected Result: All checks pass
    Evidence: .sisyphus/evidence/task-2-tailwind.log
  ```

  **Evidence to Capture**:
  - [ ] vite.config.ts content
  - [ ] globals.css content
  - [ ] package.json dependencies section

  **Commit**: YES
  - Message: `chore: add tailwindcss v4 with vite plugin`
  - Files: `package.json`, `vite.config.ts`, `src/styles/globals.css`
  - Pre-commit: N/A

---

- [ ] 3. shadcn/ui initialization

  **What to do**:
  - Run `npx shadcn@latest init` with options:
    - Base color: neutral
    - CSS variables: yes
  - This will create `components.json` and update configs
  - Verify shadcn structure is created

  **Must NOT do**:
  - Don't install components yet (Tasks 5-8 will handle)
  - Don't modify theme beyond neutral base color

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: CLI initialization
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 1
  - **Blocks**: Tasks 5-8, 10
  - **Blocked By**: Task 2

  **References**:
  - shadcn/ui Vite docs: https://ui.shadcn.com/docs/installation/vite
  - Command: `npx shadcn@latest init`

  **Acceptance Criteria**:
  - [ ] `components.json` exists with neutral base-color
  - [ ] `src/components/ui/` directory exists
  - [ ] `src/lib/utils.ts` exists with cn() function
  - [ ] `globals.css` updated with shadcn CSS variables

  **QA Scenarios**:

  ```
  Scenario: Verify shadcn init
    Tool: Bash
    Preconditions: Task 2 completed
    Steps:
      1. Check components.json: test -f components.json && echo "OK"
      2. Check base color: grep -q '"baseColor": "neutral"' components.json && echo "OK"
      3. Check utils: test -f src/lib/utils.ts && echo "OK"
      4. Check ui dir: test -d src/components/ui && echo "OK"
    Expected Result: All checks pass
    Evidence: .sisyphus/evidence/task-3-shadcn-init.log
  ```

  **Evidence to Capture**:
  - [ ] components.json content
  - [ ] src/lib/utils.ts content
  - [ ] globals.css shadcn variables section

  **Commit**: YES
  - Message: `chore: initialize shadcn/ui with neutral theme`
  - Files: `components.json`, `src/lib/utils.ts`, `src/styles/globals.css`
  - Pre-commit: N/A

---

- [ ] 4. Biome configuration

  **What to do**:
  - Create `biome.json` with formatter and linter config (this can be done immediately)
  - **After Task 1 completes** (package.json exists):
    - Install `@biomejs/biome` as dev dependency: `npm install -D @biomejs/biome`
    - Add npm scripts to package.json: `format`, `lint`, `check`
  - Note: Create biome.json first (parallel with Task 1), but package.json modifications must wait for Task 1

  **Biome Config** (create immediately):
  - Formatter: Use user-provided config (indentStyle: space, indentWidth: 2, lineWidth: 120, etc.)
  - Linter: Enable recommended rules

  **Must NOT do**:
  - Don't remove prettier/eslint configs if they exist (Vite may create them)
  - Don't enable experimental/unstable rules

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Config file creation
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 1) - biome.json only
  - **Sequential Part**: package.json modifications (after Task 1)
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 14
  - **Blocked By**: None (biome.json) / Task 1 (package.json mods)

  **References**:
  - Biome docs: https://biomejs.dev/guides/getting-started/
  - User formatter config provided in requirements

  **Acceptance Criteria**:
  - [ ] `biome.json` exists with formatter config
  - [ ] `biome.json` has linter section
  - [ ] `package.json` has biome in devDependencies
  - [ ] npm scripts `format`, `lint`, `check` exist

  **QA Scenarios**:

  ```
  Scenario: Verify Biome config file created
    Tool: Bash
    Preconditions: Can run immediately
    Steps:
      1. Check biome.json: test -f biome.json && echo "OK"
      2. Check formatter.indentStyle: grep -q '"indentStyle": "space"' biome.json && echo "OK"
      3. Check formatter.lineWidth: grep -q '"lineWidth": 120' biome.json && echo "OK"
      4. Check linter.enabled: grep -q '"enabled": true' biome.json && echo "OK"
    Expected Result: biome.json created with correct config
    Evidence: .sisyphus/evidence/task-4-biome-config.log
  ```

  ```
  Scenario: Verify Biome package and scripts
    Tool: Bash
    Preconditions: Task 1 completed
    Steps:
      1. Check @biomejs/biome in devDependencies: grep -q '@biomejs/biome' package.json && echo "OK"
      2. Check format script: grep -q '"format"' package.json && echo "OK"
      3. Check lint script: grep -q '"lint"' package.json && echo "OK"
      4. Run: npx @biomejs/biome check --help
    Expected Result: Package installed, scripts added, help displays
    Evidence: .sisyphus/evidence/task-4-biome-package.log
  ```

  **Evidence to Capture**:
  - [ ] biome.json content
  - [ ] package.json scripts section

  **Commit**: YES (group with Task 1)
  - Message: `chore: add biome configuration with formatter and linter`
  - Files: `biome.json`, `package.json`
  - Pre-commit: N/A

---

- [ ] 5. Install core components (button, card, input, etc.)

  **What to do**:
  - Run `npx shadcn@latest add` for core components:
    - button
    - card
    - input
    - label
    - textarea
    - checkbox
    - radio-group
    - select
    - switch
  - Verify components are installed in `src/components/ui/`

  **Must NOT do**:
  - Don't install all 50+ components (scope limited to ~20)
  - Don't modify component source code

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: CLI installation
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 6-8)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9
  - **Blocked By**: Task 3

  **References**:
  - shadcn components: https://ui.shadcn.com/docs/components/
  - Command: `npx shadcn@latest add button card input ...`

  **Acceptance Criteria**:
  - [ ] 9 core components installed in `src/components/ui/`
  - [ ] Each component has `.tsx` file
  - [ ] No installation errors

  **QA Scenarios**:

  ```
  Scenario: Verify core components
    Tool: Bash
    Preconditions: Task 3 completed
    Steps:
      1. Count components: ls src/components/ui/*.tsx | wc -l
      2. Check button: test -f src/components/ui/button.tsx && echo "OK"
      3. Check card: test -f src/components/ui/card.tsx && echo "OK"
      4. Check input: test -f src/components/ui/input.tsx && echo "OK"
    Expected Result: Count >= 9, all files exist
    Evidence: .sisyphus/evidence/task-5-core-components.log
  ```

  **Evidence to Capture**:
  - [ ] List of installed components
  - [ ] Installation output log

  **Commit**: YES (group with Tasks 6-8)
  - Message: `feat: add core shadcn/ui components`
  - Files: `src/components/ui/*`
  - Pre-commit: N/A

---

- [ ] 6. Install feedback components (alert, toast, dialog, etc.)

  **What to do**:
  - Install feedback components:
    - alert
    - alert-dialog
    - dialog
    - toast (with sonner)
    - skeleton
    - spinner/loading (if available)
    - progress
  - Install any required dependencies (e.g., @radix-ui packages)

  **Must NOT do**:
  - Don't install components not needed for sample pages

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 5, 7-8)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9
  - **Blocked By**: Task 3

  **References**:
  - Components: alert, alert-dialog, dialog, sonner, skeleton, progress

  **Acceptance Criteria**:
  - [ ] 6 feedback components installed
  - [ ] Sonner/toast provider configured

  **QA Scenarios**:

  ```
  Scenario: Verify feedback components
    Tool: Bash
    Preconditions: Task 3 completed
    Steps:
      1. Check alert: test -f src/components/ui/alert.tsx && echo "OK"
      2. Check dialog: test -f src/components/ui/dialog.tsx && echo "OK"
      3. Check sonner: test -f src/components/ui/sonner.tsx && echo "OK"
    Expected Result: All files exist
    Evidence: .sisyphus/evidence/task-6-feedback-components.log
  ```

  **Evidence to Capture**:
  - [ ] Component list
  - [ ] Dependency installation log

  **Commit**: NO (group with Task 5)

---

- [ ] 7. Install data display components (table, badge, avatar, etc.)

  **What to do**:
  - Install data display components:
    - badge
    - avatar
    - table
    - separator
    - tooltip
  - Install dependencies

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 5-6, 8)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9
  - **Blocked By**: Task 3

  **Acceptance Criteria**:
  - [ ] 5 data display components installed

  **QA Scenarios**:

  ```
  Scenario: Verify data display components
    Tool: Bash
    Preconditions: Task 3 completed
    Steps:
      1. Check badge: test -f src/components/ui/badge.tsx && echo "OK"
      2. Check avatar: test -f src/components/ui/avatar.tsx && echo "OK"
      3. Check table: test -f src/components/ui/table.tsx && echo "OK"
    Expected Result: All files exist
    Evidence: .sisyphus/evidence/task-7-data-components.log
  ```

  **Evidence to Capture**:
  - [ ] Component list

  **Commit**: NO (group with Task 5)

---

- [ ] 8. Install navigation components (tabs, dropdown, etc.)

  **What to do**:
  - Install navigation components:
    - tabs
    - dropdown-menu
    - navigation-menu (optional, may be complex)
    - breadcrumb
    - command (for command palette)
  - Install dependencies

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 5-7)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9
  - **Blocked By**: Task 3

  **Acceptance Criteria**:
  - [ ] 4-5 navigation components installed
  - [ ] Total component count ~20-22

  **QA Scenarios**:

  ```
  Scenario: Verify navigation components
    Tool: Bash
    Preconditions: Task 3 completed
    Steps:
      1. Check tabs: test -f src/components/ui/tabs.tsx && echo "OK"
      2. Check dropdown-menu: test -f src/components/ui/dropdown-menu.tsx && echo "OK"
      3. Count total: ls src/components/ui/*.tsx | wc -l
    Expected Result: Count >= 20
    Evidence: .sisyphus/evidence/task-8-nav-components.log
  ```

  **Evidence to Capture**:
  - [ ] Final component count
  - [ ] Complete component list

  **Commit**: NO (group with Task 5)

---

- [ ] 9. React Router setup

  **What to do**:
  - Install `react-router-dom`
  - Create `src/routes/` directory with route definitions
  - Update `src/main.tsx` to use BrowserRouter
  - Create route structure:
    - `/` → Home page
    - `/components` → Components showcase
  - Create basic navigation component

  **Must NOT do**:
  - Don't use HashRouter (use BrowserRouter)
  - Don't add complex route guards

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 3
  - **Blocks**: Tasks 11-12
  - **Blocked By**: Tasks 5-8

  **References**:
  - React Router v6: https://reactrouter.com/en/main/start/tutorial

  **Acceptance Criteria**:
  - [ ] `react-router-dom` in package.json
  - [ ] `src/routes/index.tsx` exists with route config
  - [ ] `src/main.tsx` uses BrowserRouter
  - [ ] Navigation between routes works

  **QA Scenarios**:

  ```
  Scenario: Verify router setup
    Tool: Playwright
    Preconditions: Tasks 5-8 completed
    Steps:
      1. Start dev server: npm run dev
      2. Navigate to http://localhost:5173/
      3. Verify Home page renders
      4. Click link to /components
      5. Verify URL changes and Components page renders
    Expected Result: Both routes work, navigation succeeds
    Evidence: .sisyphus/evidence/task-9-router.png
  ```

  **Evidence to Capture**:
  - [ ] Playwright screenshot of navigation
  - [ ] Route file content

  **Commit**: YES
  - Message: `feat: setup react router with home and components routes`
  - Files: `src/routes/`, `src/main.tsx`
  - Pre-commit: N/A

---

- [ ] 10. Design system (CSS variables, tokens)

  **What to do**:
  - Review and document design tokens in `src/styles/globals.css`
  - Ensure CSS variables follow shadcn neutral theme
  - Add any custom tokens if needed (spacing, typography)
  - Create `src/styles/design-tokens.ts` for JS access
  - Document color palette and usage

  **Must NOT do**:
  - Don't create elaborate design token system
  - Don't deviate from shadcn neutral theme

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 9)
  - **Parallel Group**: Wave 3
  - **Blocks**: Tasks 11-12
  - **Blocked By**: Task 3

  **Acceptance Criteria**:
  - [ ] CSS variables documented
  - [ ] Design tokens accessible in JS
  - [ ] Colors consistent with neutral theme

  **QA Scenarios**:

  ```
  Scenario: Verify design system
    Tool: Bash
    Preconditions: Task 3 completed
    Steps:
      1. Check globals.css has CSS variables
      2. Check design-tokens.ts exists
      3. Verify neutral color classes exist
    Expected Result: All design tokens present
    Evidence: .sisyphus/evidence/task-10-design-system.log
  ```

  **Evidence to Capture**:
  - [ ] globals.css variable section
  - [ ] design-tokens.ts content

  **Commit**: YES (group with Task 11)
  - Message: `feat: add design system with CSS variables and tokens`
  - Files: `src/styles/`
  - Pre-commit: N/A

---

- [ ] 11. Home page

  **What to do**:
  - Create `src/pages/home-page.tsx`
  - Design a welcoming landing page using shadcn components:
    - Card for feature highlights
    - Button for CTAs
    - Typography with proper styling
  - Use design system tokens
  - Make it responsive

  **Must NOT do**:
  - Don't add complex animations
  - Don't fetch external data

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: UI/UX design and component composition
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 12)
  - **Parallel Group**: Wave 3
  - **Blocks**: Task 13
  - **Blocked By**: Tasks 9-10

  **Acceptance Criteria**:
  - [ ] Home page renders without errors
  - [ ] Uses at least 3 shadcn components
  - [ ] Responsive design
  - [ ] Follows design system

  **QA Scenarios**:

  ```
  Scenario: Verify Home page
    Tool: Playwright
    Preconditions: Tasks 9-10 completed
    Steps:
      1. Navigate to http://localhost:5173/
      2. Take screenshot
      3. Verify shadcn components render correctly
      4. Check console for errors
    Expected Result: Page renders, no errors, components visible
    Evidence: .sisyphus/evidence/task-11-home-page.png
  ```

  **Evidence to Capture**:
  - [ ] Playwright screenshot
  - [ ] Console log (verify no errors)

  **Commit**: YES
  - Message: `feat: add home page with shadcn components`
  - Files: `src/pages/home-page.tsx`
  - Pre-commit: N/A

---

- [ ] 12. Components showcase page

  **What to do**:
  - Create `src/pages/components-page.tsx`
  - Create a comprehensive showcase of all installed shadcn components:
    - Group by category (Core, Feedback, Data, Navigation)
    - Interactive demos where applicable
    - Code examples or descriptions
  - Use tabs to organize sections

  **Must NOT do**:
  - Don't create documentation site (just showcase)
  - Don't add external dependencies

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Complex UI with many components
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 11)
  - **Parallel Group**: Wave 3
  - **Blocks**: Task 13
  - **Blocked By**: Tasks 9-10

  **Acceptance Criteria**:
  - [ ] Components page renders all 20+ components
  - [ ] Components are organized in tabs
  - [ ] Interactive demos work
  - [ ] No console errors

  **QA Scenarios**:

  ```
  Scenario: Verify Components page
    Tool: Playwright
    Preconditions: Tasks 9-10 completed
    Steps:
      1. Navigate to http://localhost:5173/components
      2. Take screenshot
      3. Click through each tab
      4. Test interactive components (buttons, inputs, dialogs)
      5. Check console for errors
    Expected Result: All components visible and functional
    Evidence: .sisyphus/evidence/task-12-components-page.png
  ```

  **Evidence to Capture**:
  - [ ] Multiple screenshots of different tabs
  - [ ] Console log

  **Commit**: YES
  - Message: `feat: add components showcase page with all shadcn components`
  - Files: `src/pages/components-page.tsx`
  - Pre-commit: N/A

---

- [ ] 13. Build verification

  **What to do**:
  - Run `npm run build` to verify production build
  - Check for TypeScript errors
  - Verify output in `dist/` directory
  - Check bundle size (warn if too large)

  **Must NOT do**:
  - Don't modify code to fix warnings unless critical
  - Don't optimize prematurely

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 15
  - **Blocked By**: Tasks 11-12

  **Acceptance Criteria**:
  - [ ] `npm run build` exits with code 0
  - [ ] `dist/` directory created with assets
  - [ ] No critical build errors
  - [ ] Bundle size reasonable (< 500KB gzipped)

  **QA Scenarios**:

  ```
  Scenario: Verify build
    Tool: Bash
    Preconditions: Tasks 11-12 completed
    Steps:
      1. Run: npm run build
      2. Check exit code: echo $?
      3. Check dist exists: test -d dist && echo "OK"
      4. Check for index.html: test -f dist/index.html && echo "OK"
    Expected Result: Build succeeds, all files present
    Evidence: .sisyphus/evidence/task-13-build.log
  ```

  **Evidence to Capture**:
  - [ ] Build output log
  - [ ] dist/ directory listing
  - [ ] Bundle size report

  **Commit**: YES (if any fixes needed)
  - Message: `fix: resolve build errors`
  - Files: Any fixed files
  - Pre-commit: `npm run build`

---

- [ ] 14. Biome format check

  **What to do**:
  - Run `npx @biomejs/biome format .` to check formatting
  - Fix any formatting issues
  - Run `npx @biomejs/biome lint .` to check linting
  - Fix critical lint errors
  - Ensure all files follow kebab-case naming

  **Must NOT do**:
  - Don't disable lint rules to suppress warnings
  - Don't rename files that would break imports

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: None needed

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Task 13)
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 15
  - **Blocked By**: Task 4

  **Acceptance Criteria**:
  - [ ] `biome format` passes with no errors
  - [ ] `biome lint` passes (warnings OK)
  - [ ] All files use kebab-case naming
  - [ ] No uncommitted formatting changes

  **QA Scenarios**:

  ```
  Scenario: Verify Biome checks
    Tool: Bash
    Preconditions: Tasks 4, 11-12 completed
    Steps:
      1. Run: npx @biomejs/biome format . --write
      2. Run: npx @biomejs/biome lint .
      3. Check git status: git diff --name-only
      4. Verify kebab-case: find src -name "*.tsx" | grep -E "[A-Z]" && echo "FAIL" || echo "OK"
    Expected Result: Format passes, lint passes, kebab-case enforced
    Evidence: .sisyphus/evidence/task-14-biome.log
  ```

  **Evidence to Capture**:
  - [ ] Biome format output
  - [ ] Biome lint output
  - [ ] Git diff showing changes

  **Commit**: YES
  - Message: `style: apply biome formatting and lint fixes`
  - Files: All formatted files
  - Pre-commit: `npx @biomejs/biome check .`

---

- [ ] 15. Final QA

  **What to do**:
  - Run full verification:
    - Dev server starts without errors
    - Both pages render correctly
    - All components visible and functional
    - Navigation works
    - Build succeeds
    - Biome checks pass
  - Capture final screenshots
  - Document any known issues

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: [`playwright`]

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 4
  - **Blocks**: F1-F4
  - **Blocked By**: Tasks 13-14

  **Acceptance Criteria**:
  - [ ] Dev server starts on port 5173
  - [ ] Home page renders
  - [ ] Components page renders
  - [ ] All 20+ components visible
  - [ ] Navigation between pages works
  - [ ] No console errors
  - [ ] Build succeeds
  - [ ] Biome passes

  **QA Scenarios**:

  ```
  Scenario: Full end-to-end verification
    Tool: Playwright
    Preconditions: Tasks 13-14 completed
    Steps:
      1. Start dev server: npm run dev &
      2. Wait 5 seconds
      3. Navigate to http://localhost:5173/
      4. Screenshot home page
      5. Click link to /components
      6. Screenshot components page
      7. Click through all tabs
      8. Test button clicks
      9. Check console for errors
      10. Stop dev server
    Expected Result: Everything works, no errors
    Evidence: .sisyphus/evidence/task-15-final-home.png, task-15-final-components.png
  ```

  ```
  Scenario: Build and lint verification
    Tool: Bash
    Preconditions: Tasks 13-14 completed
    Steps:
      1. Run: npm run build
      2. Run: npx @biomejs/biome check .
      3. Run: git status
    Expected Result: Build passes, biome passes, all changes committed
    Evidence: .sisyphus/evidence/task-15-final-checks.log
  ```

  **Evidence to Capture**:
  - [ ] Final screenshots of both pages
  - [ ] Console log (verify no errors)
  - [ ] Build output
  - [ ] Biome check output

  **Commit**: YES (if any final fixes)
  - Message: `chore: final fixes and verification`
  - Files: Any remaining changes
  - Pre-commit: `npm run build && npx @biomejs/biome check .`

---

## Final Verification Wave (MANDATORY)

> 4 review agents run in PARALLEL. ALL must APPROVE.

- [ ] F1. **Plan Compliance Audit** — `oracle`
  
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read file, curl endpoint, run command). For each "Must NOT Have": search codebase for forbidden patterns — reject with file:line if found. Check evidence files exist in .sisyphus/evidence/. Compare deliverables against plan.
  
  **Verification Checklist**:
  - [ ] Vite project exists
  - [ ] Tailwind v4 configured
  - [ ] ~20 shadcn components installed
  - [ ] React Router with 2 routes
  - [ ] Biome formatter + linter configured
  - [ ] Design system with CSS variables
  - [ ] 2 sample pages exist
  - [ ] kebab-case naming enforced
  - [ ] No testing infrastructure
  - [ ] No state management libraries
  - [ ] No backend/auth code
  
  Output: `Must Have [11/11] | Must NOT Have [4/4] | Tasks [15/15] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  
  Run `tsc --noEmit` + `npx @biomejs/biome check`. Review all changed files for: `as any`/`@ts-ignore`, empty catches, console.log in prod, commented-out code, unused imports. Check AI slop: excessive comments, over-abstraction, generic names.
  
  Output: `Build [PASS/FAIL] | Biome [PASS/FAIL] | Files [N clean/N issues] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high` (+ `playwright` skill)
  
  Start from clean state. Execute EVERY QA scenario from EVERY task — follow exact steps, capture evidence. Test cross-task integration (features working together, not isolation). Save to `.sisyphus/evidence/final-qa/`.
  
  Output: `Scenarios [N/N pass] | Integration [N/N] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  
  For each task: read "What to do", read actual diff (git log/diff). Verify 1:1 — everything in spec was built (no missing), nothing beyond spec was built (no creep). Check "Must NOT do" compliance.
  
  Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | VERDICT`

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `chore: scaffold vite react typescript project` | All new files | ls check |
| 2 | `chore: add tailwindcss v4 with vite plugin` | package.json, vite.config.ts, globals.css | grep check |
| 3 | `chore: initialize shadcn/ui with neutral theme` | components.json, lib/utils.ts, globals.css | file check |
| 4 | `chore: add biome configuration` | biome.json, package.json | biome check |
| 5-8 | `feat: add shadcn/ui components` | src/components/ui/* | count check |
| 9 | `feat: setup react router` | src/routes/, main.tsx | navigation check |
| 10 | `feat: add design system` | src/styles/ | token check |
| 11 | `feat: add home page` | src/pages/home-page.tsx | screenshot |
| 12 | `feat: add components showcase` | src/pages/components-page.tsx | screenshot |
| 13 | `fix: resolve build errors` | Any fixes | npm run build |
| 14 | `style: apply biome formatting` | All formatted | biome check |
| 15 | `chore: final verification` | Final fixes | full QA |

---

## Success Criteria

### Verification Commands
```bash
# 1. Project structure
ls -la package.json vite.config.ts tsconfig.json components.json biome.json
# Expected: All files exist

# 2. Dependencies
grep -E "(vite|react|typescript|tailwindcss|@tailwindcss/vite|react-router-dom|@biomejs/biome)" package.json
# Expected: All packages present

# 3. Tailwind v4
grep -q "@tailwindcss/vite" vite.config.ts && echo "Tailwind v4: OK"
# Expected: OK

# 4. shadcn components
ls src/components/ui/*.tsx | wc -l
# Expected: >= 20

# 5. React Router
grep -q "BrowserRouter" src/main.tsx && echo "Router: OK"
# Expected: OK

# 6. Biome
npx @biomejs/biome check . && echo "Biome: OK"
# Expected: OK

# 7. Build
npm run build && echo "Build: OK"
# Expected: OK

# 8. Dev server
timeout 10s npm run dev &
sleep 5
curl -s http://localhost:5173 | grep -q "shadcn\|react\|home" && echo "Server: OK"
# Expected: OK
```

### Final Checklist
- [ ] All "Must Have" present (11/11)
- [ ] All "Must NOT Have" absent (4/4)
- [ ] All 20+ components installed
- [ ] Both routes work
- [ ] Biome format check passes
- [ ] Build succeeds
- [ ] Dev server runs without errors
- [ ] All evidence files captured
- [ ] All commits created
- [ ] Final verification wave APPROVED

---

## Notes

### Tailwind v4 Considerations
- Tailwind v4 is bleeding-edge (Feb 2025)
- Uses `@tailwindcss/vite` plugin instead of PostCSS
- Configuration is CSS-first (no tailwind.config.js)
- May have compatibility issues with some tools
- User has accepted this risk

### shadcn/ui Component List (Target: ~20)
**Core (9)**: button, card, input, label, textarea, checkbox, radio-group, select, switch
**Feedback (6)**: alert, alert-dialog, dialog, sonner, skeleton, progress
**Data (5)**: badge, avatar, table, separator, tooltip
**Navigation (4)**: tabs, dropdown-menu, breadcrumb, command

### Biome Configuration
Using formatter config from user + sensible linter defaults:
- Formatter: space indent, 120 line width, LF line ending
- Linter: recommended rules enabled

### Naming Convention
- Files: kebab-case (e.g., `home-page.tsx`, `button.tsx`)
- Components: PascalCase inside files (standard React)
- Directories: kebab-case
