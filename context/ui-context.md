# UI Context

## Theme

Light mode only.

Grab should feel like a polished, modern mobile utility rather than a traditional AI chatbot. The visual language is light, clean, calm, and highly focused on the content being grabbed.

The interface should feel:

- Fast
- Minimal
- Intelligent
- Trustworthy
- Approachable
- Slightly playful without becoming gimmicky

The primary visual surface is a clean white background with subtle elevated surfaces. Deep slate text provides strong readability, while a warm Prometheus amber/terracotta accent identifies Grab's primary actions and AI-powered moments, paired with a sophisticated slate cyan/teal secondary accent.

Avoid the visual language of generic AI chat applications. Grab should not look like a chat interface, developer tool, or productivity dashboard.

The core interaction should visually communicate:

> **Grab → Understand → Act**

The most important action on every relevant screen should be immediately obvious.

Do not use gradients as a primary visual treatment. Use subtle color changes, elevation, borders, and motion instead.

## Colors

All UI components must use the defined design tokens. Do not introduce arbitrary hardcoded colors in components.

### Light Theme (Prometheus)

| Role | CSS Variable | OKLCH Value | Hex Value |
| --- | --- | --- | --- |
| Page background | `--bg-base` / `--background` | `oklch(1.0 0 0)` | `#FFFFFF` |
| Surface | `--bg-surface` / `--card` | `oklch(1.0 0 0)` | `#FFFFFF` |
| Elevated surface | `--bg-elevated` | `oklch(1.0 0 0)` | `#FFFFFF` |
| Primary text | `--text-primary` / `--foreground` | `oklch(0.2101 0.0318 264.6645)` | `#111827` |
| Secondary text | `--text-secondary` | `oklch(0.42 0.028 264.5)` | `#4B5563` |
| Muted text | `--text-muted` / `--muted-foreground` | `oklch(0.5510 0.0234 264.3637)` | `#6B7280` |
| Primary accent | `--accent-primary` / `--primary` | `oklch(0.6716 0.1368 48.5130)` | `#D87943` |
| Accent pressed | `--accent-pressed` | `oklch(0.60 0.145 48.5)` | `#C46430` |
| Accent soft | `--accent-soft` | `oklch(0.965 0.025 48.5)` | `#FBEDE5` |
| Secondary accent | `--secondary` | `oklch(0.5360 0.0398 196.0280)` | `#527575` |
| Muted surface | `--muted` / `--bg-element` | `oklch(0.9670 0.0029 264.5419)` | `#F3F4F6` |
| Border | `--border-default` / `--border` | `oklch(0.9276 0.0058 264.5313)` | `#E5E7EB` |
| Border strong | `--border-strong` | `oklch(0.85 0.01 264.5)` | `#D1D5DB` |
| State error | `--state-error` / `--destructive` | `oklch(0.6368 0.2078 25.3313)` | `#EF4444` |
| State-error soft | `--state-error-soft` | `oklch(0.97 0.03 25.3)` | `#FEF2F2` |
| State success | `--state-success` | `oklch(0.65 0.18 145.0)` | `#16A34A` |
| State-success soft | `--state-success-soft` | `oklch(0.97 0.03 145.0)` | `#F0FDF4` |
| State warning | `--state-warning` | `oklch(0.72 0.14 75.0)` | `#D97706` |
| State-warning soft | `--state-warning-soft` | `oklch(0.97 0.03 75.0)` | `#FFFBEB` |
| Overlay | `--overlay` | - | `rgba(0,0,0,0.28)` |

The accent color should be used intentionally for:

- Primary Grab actions
- Selected states
- Interactive controls
- AI processing indicators
- Primary calls to action
- Important navigation states

Do not use the accent color for large areas of the interface.

Black/neutral text should remain the dominant visual language.

## Typography

Use a clean, modern sans-serif optimized for mobile and web readability.

| Role | Font | Variable |
| --- | --- | --- |
| UI text | Lexend | `--font-sans` |
| Code/mono | JetBrains Mono | `--font-mono` |

Typography should prioritize hierarchy and readability rather than visual decoration.

Recommended hierarchy:

- Display/title: bold, compact
- Screen heading: semibold
- Card/result title: semibold
- Body: regular
- Supporting information: regular/medium
- Metadata: small/medium
- Code/data: monospace

Avoid excessive font-weight variation.

Use typography to establish hierarchy before relying on color, borders, or shadows.

## Border Radius

Grab should use moderately rounded surfaces. It should feel modern and friendly without becoming excessively bubbly.

| Context | Class |
| --- | --- |
| Inline / small UI | `rounded-lg` |
| Buttons | `rounded-xl` |
| Input fields | `rounded-xl` |
| Cards / panels | `rounded-2xl` |
| Result cards | `rounded-2xl` |
| Bottom sheets | `rounded-t-3xl` |
| Modals / overlays | `rounded-2xl` |
| Floating Grab control | `rounded-full` |
| Pills / tags | `rounded-full` |

Do not introduce arbitrary radius values when one of the standard scales applies.

## Component Library

Use React Native/Expo components with project-specific reusable UI primitives.

There is no requirement to reproduce a web-oriented component library such as shadcn/ui. Components should be designed specifically for mobile interaction.

Reusable components should live in the project's shared component directory.

Examples include:

- `Button`
- `IconButton`
- `Card`
- `Badge`
- `BottomSheet`
- `GrabButton`
- `GrabResult`
- `GrabObjectCard`
- `ActionButton`
- `LoadingState`
- `ErrorState`
- `EmptyState`
- `ScreenHeader`

Components should be composable and focused.

Do not create a new component for trivial markup unless it provides meaningful reuse or isolates important behavior.

Native/platform behavior should not be hidden inside generic visual components.

## Layout Patterns

### Primary Screens

Use a vertically scrolling mobile layout with:

- Safe-area-aware top spacing
- Clear screen title
- Comfortable horizontal padding
- Strong content hierarchy
- Bottom-safe-area handling

Primary content should generally use approximately `20px` horizontal padding.

Avoid dense dashboard layouts.

### Grab Home

The home screen should immediately communicate the core action.

The primary hierarchy should be:

```text
Greeting / Context
      ↓
Primary Grab action
      ↓
Recent / useful Grabs
      ↓
Secondary functionality