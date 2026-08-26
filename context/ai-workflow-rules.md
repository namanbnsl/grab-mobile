# AI Workflow Rules

## Approach

Build this project incrementally using a spec-driven workflow.

Context files define what to build, how to build it, and the current state of progress. Always implement against these specs — do not infer or invent behavior from scratch.

Grab is an Android-first mobile app whose core interaction is:

**select something → understand it with AI → turn it into a useful structured object → act on it.**

The core product should feel extremely fast and simple. The user should not need to explain what they want to the AI when the selected content itself provides enough context.

The initial product direction is:

- Grab content from the current Android screen.
- Allow the user to select the specific region/content they want.
- Send only the selected content for multimodal inference.
- Convert it into a typed `GrabObject`.
- Present useful deterministic actions for that object.
- Execute the selected action through Android/app integrations.
- Support other input methods such as screenshots, camera, and Android Share where explicitly specified.
- Support authentication, history, syncing, usage limits, and monetization as later product layers rather than blocking the first-use experience.
- Use cloud multimodal inference rather than relying on device-specific on-device AI.
- Keep the AI provider replaceable so Cerebras or another provider can be used without changing the product architecture.
- Treat privacy as a core product requirement: Grab should only send what the user explicitly grabs, and raw images should not be persisted by default.

The project is being developed with AI coding agents. Context files and the progress tracker therefore need to be detailed enough that an agent can continue work without relying on previous conversation context.

When a decision is made during development, update the relevant context file so future agents do not have to rediscover the decision.

Build complete vertical slices wherever possible. A small working feature is preferable to a large amount of unfinished infrastructure.

---

## Scoping Rules

- Work on one feature unit at a time.
- Prefer small, verifiable increments over large speculative changes.
- Do not combine unrelated system boundaries in a single implementation step.
- Prefer implementing a complete end-to-end vertical slice before adding abstractions that are not yet required.
- Do not build speculative features simply because they may be useful later.
- Do not expand the product scope without updating the relevant context/specification first.
- Keep the Android-native layer separate from the React Native/application layer.
- Keep AI inference separate from action execution.
- Keep authentication separate from the core first-use Grab experience.
- Keep monetization separate from the underlying Grab functionality.
- Keep cloud inference behind a provider abstraction.
- Prefer the simplest implementation that satisfies the specification.
- Do not introduce infrastructure, dependencies, providers, or abstractions without a concrete current requirement.
- Do not optimize for iOS or desktop unless explicitly specified.
- Android is the primary platform for the initial implementation.

---

## When to Split Work

Split an implementation step if it combines:

- React Native UI changes and Android native system changes
- Screen capture/MediaProjection and unrelated UI work
- AI inference changes and authentication changes
- AI inference changes and RevenueCat changes
- Backend/database changes and unrelated visual changes
- Multiple unrelated Android integrations
- Multiple unrelated API routes
- New product behavior and refactoring of an unrelated existing feature
- Multiple independent user flows
- Behavior not clearly defined in the context files
- More than one major system boundary
- A feature that cannot be verified end to end quickly

Examples:

- Do not implement MediaProjection, the overlay, and the AI backend in one step.
- Do not implement authentication and Grab Mode in one step.
- Do not implement RevenueCat and cloud history in one step.
- Do not implement five new destination integrations simultaneously.
- Do not redesign the entire UI while implementing one new Grab type.

If a change cannot be verified end to end quickly, the scope is too broad — split it.

---

## Handling Missing Requirements

- Do not invent product behavior not defined in the context files.
- If a requirement is ambiguous, resolve it in the relevant context file before implementing.
- If a requirement is missing, add it as an open question in `progress-tracker.md` before continuing.
- If multiple implementations are possible, choose the simplest one only when the product behavior is already defined.
- Do not silently introduce new user-facing behavior.
- Do not silently add new AI object types or destinations.
- Do not silently change the authentication or monetization model.
- Do not silently change the AI provider or inference architecture.
- If an Android platform limitation prevents the specified behavior, document the limitation in `progress-tracker.md` and propose the smallest viable alternative.
- If a specification must change, update the specification first and then implement against the updated version.

---

## Protected Files

Do not modify the following unless explicitly instructed:

- `node_modules/**`
- Third-party library internals
- Generated build artifacts
- Generated Expo files that are regenerated by tooling
- Generated Android build files
- Environment files containing secrets
- API keys, credentials, signing keys, or tokens
- Unrelated feature specifications
- Existing shared UI components when the current feature does not require changing them
- Lockfiles unless a dependency change explicitly requires them

Never commit:

- API keys
- Supabase service-role keys
- AI provider keys
- RevenueCat secret keys
- Android signing credentials
- Authentication secrets
- User screenshots or captured screen data
- Production user data

If a protected file must be changed, document why and keep the change as small as possible.

---

## Keeping Docs in Sync

Update the relevant context file whenever implementation changes:

- System architecture or boundaries
- Android-native architecture
- AI provider architecture
- `GrabObject` schema
- Storage model decisions
- Authentication behavior
- RevenueCat products or entitlements
- Privacy behavior
- Supported Grab types
- Supported destinations
- User-facing behavior
- Code conventions or standards
- Error handling
- Testing requirements
- Feature scope

The repository should maintain context/specification files that clearly define:

- Product requirements
- Architecture
- AI behavior and schemas
- Privacy rules
- Authentication
- Monetization
- Android-native functionality
- Design system
- Testing
- Current implementation progress

The context files are the source of truth.

Do not allow implementation details to exist only in chat history.

If an implementation decision changes an existing specification:

1. Update the specification.
2. Record the change in `progress-tracker.md`.
3. Implement against the updated specification.
4. Verify that existing invariants still hold.

---

## Project Architecture Rules

The application is Android-first and should use Expo/React Native for the primary application layer, with Kotlin/native Android code only where Android system capabilities require it.

The architecture should maintain a clear boundary:

**React Native / Expo**

- Product UI
- Grab result UI
- Selection UI
- History UI
- Settings
- Authentication UI
- RevenueCat UI
- Product state
- API communication
- Action presentation

**Android native / Kotlin**

- MediaProjection
- Screen capture
- Foreground service
- Overlay/Grab handle
- Android-specific permissions
- Native Android intents where required
- Other system-level behavior that cannot be reliably implemented through Expo/React Native

Do not move product logic into native code unnecessarily.

Do not implement system-level Android behavior in React Native if it requires privileged/native APIs.

---

## Core Grab Flow

The fundamental product flow is:

1. User invokes Grab.
2. User selects the specific content/region.
3. Grab captures only the required content.
4. The selected region is sent to the multimodal inference API.
5. AI identifies and structures the content.
6. The response is validated into a `GrabObject`.
7. Grab determines useful destinations/actions.
8. User selects an action.
9. Grab executes the action deterministically.
10. The result is shown to the user.
11. The raw image is discarded unless a feature explicitly requires saving it.

The AI should understand content.

The application should perform actions.

Do not give an LLM direct control over Android actions when deterministic application logic can perform them.

---

## AI Inference Rules

Cloud multimodal inference is the primary AI strategy.

Do not make Grab dependent on device-specific on-device AI availability.

The AI provider must be abstracted behind a stable interface so the application can use Cerebras, Gemini, or another provider without changing the rest of the product.

The AI should return structured data rather than free-form prose.

The conceptual contract is:

```ts
interface VisionProvider {
  analyze(
    image: Uint8Array,
    schema: GrabSchema
  ): Promise<GrabObject>;
}