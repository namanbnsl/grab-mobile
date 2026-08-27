# Architecture Context

## Stack

| Layer | Technology | Role |
| --- | --- | --- |
| Framework | Expo + React Native + TypeScript | Primary mobile application framework and product UI |
| Android Native | Kotlin + Expo Modules API | Android-specific system functionality such as MediaProjection, foreground services, overlays, and screen capture |
| UI | React Native components + project design system | Grab UI, selection interface, results, actions, history, settings, authentication, and monetization |
| Backend | TypeScript API / server functions | Authentication validation, AI inference relay, usage enforcement, provider abstraction, and server-side secrets |
| Auth | Supabase Auth | User identity, anonymous-to-authenticated account transition, sessions, and cross-device identity |
| Database | Supabase PostgreSQL | User metadata, Grab metadata, semantic history, preferences, usage data, and device/account relationships |
| AI | Cloud multimodal inference behind a provider interface | Converts selected visual content into a validated `GrabObject` |
| AI Provider | Cerebras initially; provider abstraction for alternatives | Fast multimodal inference; must be replaceable without changing application logic |
| Monetization | RevenueCat | Subscription products, entitlements, purchase handling, and entitlement state |
| Storage | Local device storage + PostgreSQL metadata | Local-first state/history and cloud-synced semantic Grab data |
| Networking | HTTPS | Secure communication between the mobile app, backend, and inference provider |
| Validation | TypeScript schemas / runtime validation | Validate AI responses and external data before application use |
| Testing | TypeScript/React Native tests + Android real-device testing | Unit, integration, AI contract, and Android system behavior verification |

## System Boundaries

- `app/` — React Native/Expo application layer. Owns product UI, navigation, Grab state, selection UI, results, actions, history, settings, authentication UI, and RevenueCat UI. It must not contain Android system implementation details.

- `modules/` or the project-specific Expo native module directory — Android-native functionality. Owns Kotlin implementations for MediaProjection, screen capture, foreground services, overlays, Android-specific permissions, and other system capabilities that cannot reliably be implemented in React Native.

- `server/` or the project-specific backend directory — Server-side functionality. Owns authenticated API requests, usage/quota validation, AI inference orchestration, provider adapters, response validation, and server-side secrets. It must not persist user screen captures or raw inference payloads.

- `lib/` — Shared application logic and domain contracts. Owns `GrabObject` types, validation, action resolution, provider interfaces, API clients, and other platform-independent product logic.

- `supabase/` — Supabase configuration, database schema/migrations, and backend authentication/database integration.

- `docs/` — Context/specification files that define product behavior, architecture, AI contracts, privacy requirements, authentication, monetization, Android-native behavior, design, testing, and implementation progress.

- `assets/` — Static application assets such as icons, fonts, illustrations, and other bundled resources. User screen captures and temporary AI inference images must not be stored here.

## Storage Model

- **Local device storage**: Temporary Grab state, locally available history, preferences, cached non-sensitive application state, and other data explicitly defined as local-first. Raw screen captures should be discarded after the Grab operation unless a future feature explicitly allows the user to save one.

- **PostgreSQL / Supabase Database**: User/account metadata, semantic Grab history, preferences, usage information, device/account relationships, and other structured application data. Do not store raw screen captures or temporary inference images by default.

- **Ephemeral memory**: Screen frames, selected crops, and AI request payloads may exist temporarily in application/server memory while being processed. They must not be persisted as part of the normal Grab flow.

- **Blob/File Storage**: Not used for normal Grab inference. Do not create persistent storage objects or URLs for screenshots merely to send them to the AI provider. If future functionality requires user-saved media, it must be explicitly defined in the product and privacy specifications first.

- **RevenueCat**: Subscription and entitlement state is managed by RevenueCat. The application/database must not create an independent source of truth for paid subscription status.

## Auth and Access Model

- Users can experience the core Grab flow without creating an account.

- Anonymous/local identity may be used for initial usage and local state.

- Users authenticate through Supabase Auth when they need persistent account functionality such as cloud history, synchronization, personalization, usage accounting, subscription restoration, or future cross-device functionality.

- When an anonymous user authenticates, their applicable local identity/data should be associated with the authenticated account rather than discarded.

- The authenticated Supabase user ID is the canonical application identity.

- RevenueCat should be associated with the authenticated application user ID after authentication so subscription state can persist across devices.

- Backend endpoints must validate the authenticated user before accessing account-specific resources or performing account-level operations.

- Users may only access or mutate their own account data unless an explicitly defined future feature introduces another access model.

- AI inference requests must be authenticated when they affect account-level quotas, usage, or paid entitlements.

- AI provider API keys and other secrets must never be shipped in the mobile application.

- The backend acts as the secure relay between the mobile client and cloud AI provider.

- Subscription entitlement is determined by RevenueCat, not by client-provided values.

## AI and Inference Boundary

- The mobile application owns capture, user selection, and transmission of the selected content.

- The backend owns authentication, quota enforcement, provider selection, provider credentials, and validation of the returned `GrabObject`.

- The AI provider owns multimodal inference only.

- The AI provider must not directly execute Android actions.

- AI output must pass runtime schema validation before it reaches action execution.

- Provider-specific APIs must be isolated behind a common provider interface.

- Cerebras may be used as the initial multimodal provider, but application logic must not depend directly on Cerebras-specific behavior.

- A future provider can replace Cerebras without changing `GrabObject`, action resolution, UI, authentication, or storage.

## Privacy Boundary

- The application captures a screen only when the user explicitly invokes Grab.

- The user selects the content they want Grab to understand.

- Only the selected region should be sent to cloud inference.

- The complete screen should not be uploaded when a smaller selection is available.

- The full captured frame should be discarded after the local crop is created.

- The selected crop should be treated as temporary inference data.

- The backend must not persist screen captures or selected crops during normal inference.

- AI request and response bodies must not be written to logs.

- Screenshots and private user content must not be sent to analytics or crash-reporting systems.

- The system should store semantic Grab results rather than source screenshots.

## Invariants

1. **The AI understands; application code acts.** AI inference produces a validated `GrabObject`; it must never directly execute Android actions or arbitrary application behavior.

2. **Only selected content is sent for cloud inference.** Grab must not continuously upload or analyze the user's screen, and it must not send the entire screen when the user has selected a smaller region.

3. **Raw screen content is not persistent application data.** Screenshots, screen captures, and inference crops must not be stored by default. Semantic Grab results may be stored according to the storage specification.

4. **AI providers are replaceable.** No product logic may depend directly on Cerebras or another specific inference provider. All providers must implement the common inference contract.

5. **Secrets remain server-side.** AI provider credentials, Supabase service credentials, RevenueCat secret credentials, and other private keys must never be embedded in the mobile application.

6. **RevenueCat is the source of truth for paid entitlement.** The application must not maintain a conflicting subscription/Pro state.

7. **Authentication does not block first-use Grab.** A new user must be able to experience the core product before being required to create an account.

8. **Android system functionality stays native.** MediaProjection, foreground services, overlays, screen capture, and Android-specific permissions belong in the Android/Kotlin boundary rather than being scattered through React Native product code.

9. **Product logic remains platform-independent where possible.** `GrabObject`, action resolution, validation, AI contracts, and other domain logic should not depend on Android implementation details.

10. **External data is never trusted blindly.** AI responses, API responses, authentication state, and client-provided usage information must be validated at the appropriate boundary before being used.

11. **The backend is an inference relay, not a screenshot database.** The backend may temporarily process image data to perform inference but must not persist raw screen content as part of the normal Grab flow.

12. **Documentation is part of the architecture.** Any change to system boundaries, storage, authentication, AI behavior, privacy, monetization, or other architectural decisions must be reflected in the relevant context file and `progress-tracker.md`.

13. **No undocumented product behavior is introduced.** Agents must resolve ambiguity in the context files rather than inventing behavior during implementation.

14. **Every implementation remains verifiable.** A feature unit must be testable within its defined scope before work proceeds to the next unit.

15. **The build must remain healthy.** Each completed implementation unit must leave the project in a buildable state, with `npm run build` passing and relevant tests passing.