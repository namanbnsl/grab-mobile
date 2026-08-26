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

The primary visual surface is a warm/light neutral background with white elevated surfaces. Dark text provides strong readability, while a vivid purple-blue accent identifies Grab's primary actions and AI-powered moments.

Avoid the visual language of generic AI chat applications. Grab should not look like a chat interface, developer tool, or productivity dashboard.

The core interaction should visually communicate:

> **Grab → Understand → Act**

The most important action on every relevant screen should be immediately obvious.

Do not use gradients as a primary visual treatment. Use subtle color changes, elevation, borders, and motion instead.

## Colors

All UI components must use the defined design tokens. Do not introduce arbitrary hardcoded colors in components.

| Role | CSS Variable | Value |
| --- | --- | --- |
| Page background | `--bg-base` | `#F7F7F5` |
| Surface | `--bg-surface` | `#FFFFFF` |
| Elevated surface | `--bg-elevated` | `#FFFFFF` |
| Primary text | `--text-primary` | `#171717` |
| Secondary text | `--text-secondary` | `#525252` |
| Muted text | `--text-muted` | `#737373` |
| Primary accent | `--accent-primary` | `#635BFF` |
| Accent pressed | `--accent-pressed` | `#5148E5` |
| Accent soft | `--accent-soft` | `#EEECFF` |
| Border | `--border-default` | `#E5E5E3` |
| Border strong | `--border-strong` | `#D4D4D0` |
| State error | `--state-error` | `#DC2626` |
| State-error soft | `--state-error-soft` | `#FEF2F2` |
| State success | `--state-success` | `#16A34A` |
| State-success soft | `--state-success-soft` | `#F0FDF4` |
| State warning | `--state-warning` | `#D97706` |
| State-warning soft | `--state-warning-soft` | `#FFFBEB` |
| Overlay | `--overlay` | `rgba(0,0,0,0.28)` |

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

Use a clean, modern sans-serif optimized for mobile readability.

| Role | Font | Variable |
| --- | --- | --- |
| UI text | Inter | `--font-sans` |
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