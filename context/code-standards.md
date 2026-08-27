# Code Standards

## General

- Keep modules small, focused, and single-purpose.
- Prefer simple, explicit code over clever abstractions.
- Fix root causes; do not layer workarounds over broken architecture.
- Do not mix unrelated concerns in one component, module, service, or route.
- Keep product logic separate from platform-specific implementation.
- Keep AI inference separate from deterministic action execution.
- Prefer reusable domain logic over duplicated behavior.
- Do not introduce abstractions until there is a concrete need for them.
- Do not add dependencies without a clear reason.
- Keep changes scoped to the current feature unit.
- Do not refactor unrelated code while implementing a feature.
- Remove temporary debugging code before considering a feature complete.
- Fail explicitly rather than silently falling back to incorrect behavior.
- Preserve existing behavior unless the current specification explicitly requires a change.
- Prefer deterministic behavior wherever possible.
- Treat external data as untrusted until validated.
- Keep privacy-sensitive data out of logs, analytics, crash reports, and persistent storage.
- Keep secrets and credentials out of client-side code.
- Write code that an AI coding agent can understand and continue without relying on hidden context.

## TypeScript

- Strict mode is required throughout the project.
- Avoid `any`; use explicit interfaces, discriminated unions, generics, or narrowly scoped types.
- Prefer `unknown` over `any` for untrusted external values.
- Validate unknown external input at system boundaries before trusting it.
- Use explicit types for API requests and responses.
- Use discriminated unions for `GrabObject` types and action types where appropriate.
- Keep domain types centralized rather than redefining them across features.
- Do not use type assertions to bypass validation unless there is a documented reason.
- Avoid non-null assertions (`!`) unless the invariant is guaranteed and documented.
- Prefer immutable data transformations where practical.
- Use `async/await` rather than deeply nested promise chains.
- Handle rejected promises explicitly.
- Do not swallow errors with empty `catch` blocks.
- Keep provider-specific types inside provider adapters.
- Keep Android-native types out of platform-independent domain code.
- Validate AI responses before converting them into trusted `GrabObject` values.

## Expo / React Native

- Use Expo and React Native for the primary application layer.
- Keep Android-specific system functionality inside the native module boundary.
- Do not place MediaProjection, foreground-service, overlay, or Android permission implementation directly inside React Native components.
- Components should primarily handle presentation and user interaction.
- Move complex business logic into hooks, services, or domain modules.
- Keep navigation concerns separate from feature/business logic.
- Avoid large components that combine UI, API calls, AI processing, persistence, and platform behavior.
- Prefer controlled, explicit component state.
- Do not duplicate server/business logic inside UI components.
- Keep API calls in dedicated client/service modules.
- Keep authentication state centralized.
- Keep RevenueCat integration isolated from general UI/business logic.
- Do not make product behavior dependent on whether a specific AI provider is available.
- Handle Android permission states explicitly rather than assuming permissions are granted.

## Android / Kotlin

- Kotlin is used for Android-specific functionality.
- Keep native Android code behind a small, explicit Expo/native-module interface.
- Native modules should expose only the capabilities the React Native layer actually needs.
- Keep MediaProjection, foreground services, overlays, and screen capture isolated from unrelated native functionality.
- Do not put product/business logic into Android services when it can live in shared TypeScript/domain code.
- Handle Android lifecycle changes explicitly.
- Handle permission denial and service termination explicitly.
- Do not assume a screen-capture session remains valid indefinitely.
- Clean up MediaProjection, services, callbacks, listeners, and overlay resources when they are no longer needed.
- Avoid memory leaks from Android listeners, services, activities, or callbacks.
- Do not use AccessibilityService for arbitrary cross-app automation unless explicitly approved by the architecture specification.
- Do not continuously capture or upload the screen.
- Capture only when the user explicitly invokes Grab.

## AI / Multimodal Inference

- AI inference must be accessed through a provider abstraction.
- Do not call Cerebras, Gemini, or another provider directly from UI components.
- Provider-specific API code belongs in provider adapters.
- The rest of the application must depend on the common inference interface.
- AI output must be schema-validated before application logic uses it.
- Never assume the AI returned valid JSON merely because the model was instructed to do so.
- Never trust AI-generated fields without validation.
- Do not allow the AI to directly execute Android actions.
- AI identifies and structures content; deterministic application code resolves and executes actions.
- Do not send more user content to the AI provider than necessary.
- When a region has been selected, send the selected region rather than the full screen.
- Do not persist raw screen captures or inference images by default.
- Never log raw image payloads, prompts containing private content, or model responses containing private content.
- Keep inference latency and provider errors observable without exposing user content.
- Keep the provider replaceable so Cerebras can be replaced without changing the product architecture.

## Styling

- Follow the project's design specification as the source of truth for colors, typography, spacing, borders, shadows, and motion.
- Use shared design tokens rather than scattering visual constants throughout components.
- Do not introduce arbitrary colors, font sizes, spacing values, or border radii when an existing design token applies.
- Avoid hardcoded visual values when an appropriate design token exists.
- Keep the visual language consistent across onboarding, Grab interaction, result states, history, settings, and monetization.
- Prefer reusable UI primitives over duplicated styling.
- Do not redesign unrelated screens while implementing a feature.
- Interactive states must be explicitly designed where applicable: default, pressed, disabled, loading, success, and error.
- Accessibility and readable contrast must be preserved.
- Animations should reinforce the Grab interaction rather than add decoration without purpose.
- Keep the interface fast and responsive; do not introduce expensive visual effects into the critical Grab flow.

## API Routes

- Validate and parse request input before application logic runs.
- Authenticate requests where the endpoint accesses account-level resources, usage, or paid functionality.
- Validate authorization before accessing or mutating user-owned resources.
- Never trust client-provided user IDs, entitlement states, or usage counters.
- Derive authenticated identity from the validated server-side auth context.
- Keep each endpoint focused on one responsibility.
- Keep provider credentials exclusively on the server.
- Do not expose AI provider API keys to the mobile application.
- Validate AI provider responses before returning them to the client.
- Return consistent, predictable response shapes.
- Use explicit error codes/types for expected failures.
- Do not expose internal stack traces or secrets to clients.
- Do not log request bodies containing screenshots or private user content.
- Do not persist inference images merely to pass them between services.
- Prefer ephemeral image processing.
- Enforce usage/quota limits server-side.
- RevenueCat entitlement state must not be accepted from the client as authoritative.
- Keep provider-specific request/response formats inside the provider adapter.

## Data and Storage

- Semantic application data belongs in the database.
- User/account metadata belongs in the database.
- Grab history should store structured semantic results rather than raw screenshots.
- Preferences and other small structured state belong in the database when synchronization is required.
- Usage/account metadata belongs in the database when it must persist across devices.
- Raw screen captures should not be stored by default.
- Temporary inference images should remain ephemeral.
- Do not create persistent blob/file-storage objects for screenshots solely for AI inference.
- Large media belongs in file/blob storage only when an explicitly specified feature requires persistent media.
- Do not store large binary content directly in PostgreSQL.
- Do not store secrets in the database unless specifically required and securely managed.
- Do not duplicate RevenueCat's entitlement state as an independent source of truth.
- Local-only data should remain local unless the product specification explicitly requires synchronization.
- Delete temporary data as soon as it is no longer required for the current operation.

## Authentication and Identity

- The core Grab experience must work before authentication.
- Anonymous/local identity may be used for the initial experience.
- Supabase Auth is the canonical authentication system.
- The authenticated Supabase user ID is the canonical application identity.
- Do not create multiple competing user identity systems.
- When an anonymous user signs in, preserve applicable local state and associate it with the authenticated account.
- RevenueCat should use the authenticated application identity for persistent entitlement association.
- Authentication tokens must never be logged.
- Authentication secrets must never be committed.
- Server-side authorization must be based on the authenticated identity, not client-provided IDs.

## RevenueCat

- RevenueCat owns subscription and entitlement state.
- Keep RevenueCat integration in a dedicated service/module.
- Do not scatter RevenueCat SDK calls throughout unrelated UI components.
- Do not implement a second subscription system.
- Do not trust client-provided Pro/entitlement state on the backend.
- Product identifiers and entitlement identifiers should be centralized.
- Paywall behavior should be defined by the monetization specification.
- Keep purchase handling separate from general Grab/action logic.
- Ensure anonymous-to-authenticated identity transitions preserve applicable purchase state.
- Do not gate the first successful Grab behind a paywall.

## Privacy and Logging

- Never log screenshots.
- Never log screen captures.
- Never log selected image regions.
- Never log raw AI prompts containing user content.
- Never log raw AI responses containing user content.
- Never send screenshots to analytics.
- Never send screenshots to crash-reporting tools.
- Never include authentication tokens or API keys in logs.
- Never include provider credentials in client bundles.
- Telemetry may include non-sensitive metadata such as:
  - Grab type
  - destination type
  - success/failure
  - latency
  - provider identifier
  - model identifier
  - error code
- Privacy-sensitive payloads must be explicitly excluded from telemetry.

## Error Handling

- Handle errors at the boundary where they can be meaningfully resolved.
- Never silently swallow errors.
- Do not use fake success states to hide failures.
- Distinguish user-actionable errors from internal failures.
- Give users concise, useful recovery actions.
- Preserve technical details for developers without exposing private user data.
- AI failures should not crash the application.
- Invalid AI output should be rejected rather than coerced into an unsafe structure.
- Android permission failures should be handled explicitly.
- Network and provider failures should provide a retry path where appropriate.
- Avoid uncontrolled retries of expensive AI requests.

## Data and External Boundaries

- Treat all external data as untrusted.
- Validate:
  - AI responses
  - API responses
  - authentication claims
  - database inputs
  - RevenueCat state
  - Android native-module responses
  - user-provided configuration
- Never assume external services behave exactly as documented.
- Keep boundary validation close to the boundary.
- Convert external representations into internal domain types before passing them through the application.

## File Organization

- `app/` — React Native/Expo application screens, navigation, feature UI, and user interaction.

- `components/` — Reusable React Native UI components and project-specific visual primitives. Components should remain presentation-focused.

- `lib/` — Shared domain logic, types, schemas, API clients, action resolution, AI interfaces, and platform-independent utilities.

- `services/` — Application service integrations such as authentication, RevenueCat, AI inference, history, and other external systems. Keep integrations isolated and explicit.

- `modules/` — Android/Expo native modules. Contains Kotlin/native implementations for MediaProjection, screen capture, foreground services, overlays, and Android-specific capabilities.

- `server/` — Backend API logic, authentication validation, AI provider adapters, quota enforcement, and server-side integrations.

- `supabase/` — Supabase migrations, database configuration, and database-related definitions.

- `assets/` — Static bundled application assets. Never use this directory for user screenshots, temporary captures, or runtime-generated private data.

- `docs/` — Product, architecture, AI, privacy, authentication, monetization, design, testing, and progress context files.

- `tests/` — Unit, integration, contract, and fixture-based tests where not colocated with the relevant source.

- `android/` — Generated/native Android project files where required by the Expo build configuration. Do not manually modify generated files unless the implementation specifically requires it and the change is documented.

## Naming

- Use descriptive names based on product/domain behavior.
- Prefer `GrabObject`, `ActionResolver`, `VisionProvider`, `InferenceService`, etc. over generic names such as `Manager`, `Helper`, or `Utils`.
- Use nouns for data structures and verbs for operations.
- Keep names consistent across TypeScript, Kotlin, API contracts, and documentation.
- Avoid abbreviations unless they are established project terminology.

## Before Committing Code

Before considering a change complete:

1. The implementation matches the relevant context specification.
2. The current feature scope has not expanded.
3. Types are valid and no unnecessary `any` or unsafe assertions were introduced.
4. External inputs are validated.
5. AI output is schema-validated.
6. Secrets and private user content are not exposed.
7. No screenshots or sensitive inference payloads are logged or persisted.
8. Android lifecycle and permission behavior is handled where applicable.
9. Relevant tests pass.
10. `npm run build` passes.
11. Documentation is updated if architecture or behavior changed.
12. `progress-tracker.md` reflects the current state.