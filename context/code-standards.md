Is it UI or product logic?
        ↓
      React Native

Does it require an Android platform API?
        ↓
      Kotlin

Does it require persistent user data?
        ↓
      Supabase

Does it require AI understanding?
        ↓
      AI Gateway → AI Provider

Does it concern subscriptions?
        ↓
      RevenueCat

# Code Standards

## General

- Keep modules small and single-purpose
- Fix root causes, do not layer workarounds
- Do not mix unrelated concerns in one component or route
- Prefer minimal, focused changes over large refactors
- Treat React Native/Expo logic and Android-native Kotlin logic as separate boundaries

## TypeScript

- Strict mode is required throughout the project
- Avoid `any` — use explicit interfaces or narrowly scoped types
- Validate unknown external input at system boundaries before trusting it
- Use TypeScript for type safety, not just for documentation

## Expo / React Native

- Use Expo Router for navigation
- Keep components focused on UI and user interaction
- Business logic should be separated from presentation
- Use React Native's built-in components before adding dependencies
- Follow Expo's best practices for native module integration

## Styling

- Use design tokens defined in ui-context.md — no hardcoded hex values
- Follow the border radius scale defined in ui-context.md
- Light mode is the primary and default theme
- Use the defined color tokens for all styling
- Typography should follow the type hierarchy in ui-context.md

## Android / Native

- Android-specific functionality lives in Kotlin native modules
- Keep the JS ↔ native interface clean and minimal
- Do not expose unnecessary native implementation details to JavaScript
- Native code handles: MediaProjection, foreground services, overlays, intents, permissions, and other OS-level integrations

## API / Backend

- Validate and parse request input before any logic runs
- Enforce auth and ownership before any mutation
- Return consistent, predictable response shapes
- AI inference must return the structured GrabObject contract
- AI requests go through the backend gateway, not directly from the client

## Data and Storage

- Metadata belongs in the database (Supabase PostgreSQL)
- Large generated content belongs in file or blob storage
- Do not store large content directly in the database
- Screenshots and captured content are treated as sensitive by default
- Do not persist raw screenshots by default

## File Organization

- `src/app/` — Expo Router pages and layouts
- `src/components/` — Reusable React Native components
- `src/lib/` — Shared utilities and helpers
- `src/services/` — API clients and external service integrations
- `src/types/` — TypeScript type definitions
- `android/` — Kotlin native modules and Android-specific code
- `context/` — Project architecture, standards, and documentation