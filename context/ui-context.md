# UI Context

## Theme

Light mode is the primary and default theme.

The visual language is clean, calm, modern, and highly focused on utility. Grab should feel like a native mobile utility rather than a traditional AI chatbot.

Use a warm off-white background, white surfaces, dark typography, subtle borders, and a single distinctive accent color.

The interface should have generous spacing, strong typography, minimal visual noise, and restrained use of color.

The Grab interaction itself should feel fast and almost invisible. The user should focus on the content they are grabbing and the useful result, not on the AI machinery behind it.

Avoid:

- Dark technical dashboards
- Excessive gradients
- Neon AI aesthetics
- Excessive glassmorphism
- Decorative animations
- Dense information layouts
- Unnecessary cards
- Chat-style interfaces unless explicitly required

## Colors

All application colors must use the defined design tokens.

Do not hardcode colors directly in components.

| Role | Token | Value |
|---|---|---|
| Page background | `--bg-base` | `#F7F7F5` |
| Surface | `--bg-surface` | `#FFFFFF` |
| Elevated surface | `--bg-elevated` | `#FFFFFF` |
| Primary text | `--text-primary` | `#171717` |
| Secondary text | `--text-secondary` | `#525252` |
| Muted text | `--text-muted` | `#8A8A8A` |
| Primary accent | `--accent-primary` | `#635BFF` |
| Accent pressed | `--accent-pressed` | `#5148E5` |
| Border | `--border-default` | `#E5E5E2` |
| Border subtle | `--border-subtle` | `#EEEEEB` |
| State error | `--state-error` | `#DC2626` |
| State success | `--state-success` | `#16A34A` |
| State warning | `--state-warning` | `#D97706` |
| Overlay | `--overlay` | `rgba(0, 0, 0, 0.35)` |

### Color Rules

- Use `--accent-primary` primarily for primary actions and important interactive states.
- Do not use the accent color as a general decorative color.
- Primary buttons should have strong contrast.
- Secondary actions should generally use neutral surfaces and borders.
- Error, success, and warning colors should communicate state rather than decoration.
- Avoid introducing additional colors without updating this file.
- Never use arbitrary hex values in components.

## Typography

Grab should use a modern, highly legible sans-serif typeface.

| Role | Font | Token |
|---|---|---|
| Primary UI | Inter | `--font-sans` |
| Numbers / technical values | Inter | `--font-sans` |
| Monospace | JetBrains Mono | `--font-mono` |

Typography should prioritize readability over visual novelty.

### Type Hierarchy

| Context | Weight | Guidance |
|---|---|---|
| Large heading | 700 | Strong but compact |
| Screen title | 700 | Clear hierarchy |
| Section heading | 600 | Moderate emphasis |
| Body | 400 | Highly readable |
| Button | 600 | Clear action |
| Caption | 400–500 | Secondary information |
| Metadata | 400 | Muted |

Avoid excessive font sizes and excessive font-weight variation.

## Border Radius

Grab uses soft but restrained rounding.

| Context | Radius |
|---|---|
| Small controls | `rounded-md` |
| Buttons | `rounded-lg` |
| Inputs | `rounded-lg` |
| Cards / panels | `rounded-xl` |
| Bottom sheets | `rounded-t-2xl` |
| Large result surfaces | `rounded-2xl` |
| Floating elements | `rounded-full` where appropriate |

Avoid excessive pill-shaped UI.

Use fully rounded elements primarily for:

- Small status indicators
- Circular buttons
- Floating actions
- Compact tags

## Component Library

Use React Native components and the project's shared component system.

Components should live in the established `components/` structure.

Prefer reusable components for:

- Buttons
- Text
- Inputs
- Cards
- Bottom sheets
- Modals
- Loading states
- Error states
- Grab result cards
- Destination/action buttons

Do not create multiple visually similar components for the same purpose.

Components should receive behavior through props and callbacks rather than containing unrelated business logic.

## Layout Patterns

### Main Screens

Use a simple vertical mobile layout:

```text
┌─────────────────────────┐
│                         │
│       Screen title      │
│                         │
│       Main content      │
│                         │
│                         │
│                         │
│                         │
│       Primary action    │
│                         │
└─────────────────────────┘