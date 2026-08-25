# AI Workflow Rules

## Approach

Build Grab incrementally using a spec-driven, agentic development workflow.

The repository context files are the source of truth for the product, architecture, implementation state, and decisions:

* `PRODUCT.md` — what Grab is and what is in/out of scope
* `ARCHITECTURE.md` — how Grab is structured and how system boundaries interact
* `IMPLEMENTATION_PLAN.md` — ordered implementation roadmap
* `progress-tracker.md` — current implementation state and remaining work
* `DECISIONS.md` — important technical and product decisions
* `API_CONTRACTS.md` — shared API and data contracts
* `TESTING.md` — testing requirements and verification procedures

**Always read the relevant context files before implementing.**

Do not infer product behavior, architecture, APIs, or requirements from the task description alone when the repository already defines them.

Do not invent features, abstractions, integrations, or behavior that are not supported by the context files.

The goal is to make small, working, verifiable changes that continuously move Grab toward the defined product.

---

## Core Agent Loop

For every implementation task:

1. Read `AGENTS.md`.
2. Read the relevant context files.
3. Inspect the existing implementation before changing anything.
4. Identify the smallest feature unit that satisfies the task.
5. Implement only that unit.
6. Test the change.
7. Fix any issues discovered during verification.
8. Update `progress-tracker.md`.
9. Update other context files if the implementation changes an established decision, contract, architecture boundary, or convention.
10. Run the required validation commands.
11. Report exactly what was implemented and verified.

Never skip directly from a prompt to implementation without first understanding the existing repository state.

---

## Scoping Rules

* Work on **one feature unit at a time**.
* Prefer small, independently verifiable increments.
* Do not implement speculative functionality.
* Do not combine unrelated concerns in one task.
* Reuse existing abstractions before introducing new ones.
* Do not refactor unrelated code while implementing a feature.
* Do not change architecture merely because another approach appears cleaner.
* Do not add dependencies unless they are necessary for the defined feature.
* Keep React Native/Expo logic and Android-native Kotlin logic separated according to `ARCHITECTURE.md`.
* Treat shared types and API contracts as boundaries between systems.

A feature unit should ideally have:

```text
one clear purpose
→ one bounded implementation
→ one clear verification path
```

If a task cannot be understood or verified this way, reduce its scope.

---

## When to Split Work

Split an implementation step if it combines:

* UI behavior and unrelated backend behavior
* React Native changes and unrelated Android-native changes
* Multiple unrelated API endpoints
* Authentication and an unrelated product feature
* AI inference changes and unrelated UI changes
* RevenueCat changes and unrelated application behavior
* Multiple independent screens or flows
* Multiple unrelated database/storage changes
* A new feature and a large refactor
* Behavior that is not clearly defined by the context files

For example, do not implement:

```text
Grab Mode
+ authentication
+ RevenueCat
+ AI extraction
+ history
```

as one task.

Instead, split it into independently verifiable units.

If a change cannot be tested end to end within its defined scope, the scope is probably too broad.

---

## Handling Missing Requirements

Do not invent missing product requirements.

If behavior is ambiguous:

1. Check `PRODUCT.md`.
2. Check `ARCHITECTURE.md`.
3. Check `DECISIONS.md`.
4. Check `IMPLEMENTATION_PLAN.md`.
5. Check existing implementation and tests.

If the requirement is still ambiguous, **do not silently choose behavior**.

Add the unresolved issue to `progress-tracker.md` under `Open Questions` and stop if implementation cannot safely continue.

Example:

```md
## Open Questions

- [ ] Define behavior when AI confidence is below the configured threshold.
- [ ] Decide whether failed Grabs are stored in history.
```

If a reasonable implementation can proceed without deciding the ambiguous behavior, isolate the ambiguity and continue without making an irreversible decision.

---

## Product Boundaries

Grab's core flow is:

```text
Input
  ↓
Selection
  ↓
Understanding
  ↓
GrabObject
  ↓
Destination
  ↓
Deterministic Action
```

Do not bypass this architecture by introducing unrelated agentic behavior.

The AI is responsible for **understanding content**.

The application/native layer is responsible for **executing actions**.

Do not allow an LLM to directly control arbitrary Android applications unless explicitly added to the architecture specification.

---

## Android / Native Rules

Grab is Android-first.

Android-specific functionality may include:

* MediaProjection
* foreground services
* overlay UI
* screen capture
* Android intents
* native permissions
* native sharing
* other OS-level integrations explicitly defined in `ARCHITECTURE.md`

Native Android code must remain isolated behind the defined Expo/React Native native-module boundary.

Before modifying Kotlin/native code:

1. Read the native architecture section.
2. Inspect existing native modules.
3. Confirm the JS ↔ native interface.
4. Avoid exposing unnecessary native implementation details to JavaScript.

Do not introduce AccessibilityService-based automation or arbitrary cross-app control unless explicitly specified.

---

## AI / Inference Rules

AI inference must return the defined structured `GrabObject` contract.

Do not build product logic around free-form model responses.

AI should:

* understand the selected content
* classify the object
* extract structured fields
* provide confidence where defined

AI should not:

* execute arbitrary device actions
* invent missing information
* decide undocumented product behavior
* receive more user data than necessary

For image inference:

```text
screen/image
    ↓
user selection
    ↓
crop selected region
    ↓
inference
    ↓
validated GrabObject
```

Do not upload or process the entire screen when only a selected region is required.

Never log screenshots, selected images, raw OCR content, or sensitive inference payloads.

---

## Privacy Rules

Treat screenshots and captured screen content as sensitive by default.

Unless explicitly required:

* Do not persist raw screenshots.
* Do not upload the entire screen when a crop is sufficient.
* Do not log image payloads.
* Do not send image payloads to analytics.
* Do not send image payloads to crash-reporting systems.
* Do not store AI request bodies.
* Do not expose API keys in the mobile application.

Prefer:

```text
local capture
→ local selection
→ minimal crop
→ ephemeral inference request
→ structured result
→ discard image
```

Any change to this flow must be documented in `DECISIONS.md`.

---

## Authentication Rules

Authentication should support the product rather than unnecessarily block the core Grab experience.

Use the authentication architecture defined in `ARCHITECTURE.md`.

Do not introduce a second authentication system.

User identity must remain consistent across:

* application data
* backend
* RevenueCat
* device synchronization

Anonymous/guest behavior must follow the product specification.

Do not invent account requirements.

---

## RevenueCat Rules

RevenueCat is the source of truth for subscription entitlement state.

Do not implement a second independent subscription state system.

When modifying monetization:

1. Check the RevenueCat architecture.
2. Check entitlement identifiers.
3. Check the product configuration.
4. Test both free and Pro states.
5. Verify restoration behavior.

Do not gate unrelated functionality merely to increase subscription conversion.

---

## Protected Files

Do not modify the following unless explicitly instructed:

* generated files
* third-party library internals
* lockfiles unless dependency installation genuinely requires the change
* platform-generated files unless explicitly required
* secrets or environment files containing credentials
* production configuration without verifying its intended environment

Examples:

```text
node_modules/
.expo/
.env
.env.local
generated/
third-party/
```

If a protected file must change for a legitimate implementation reason, explain why before modifying it.

Never commit secrets, API keys, signing keys, service credentials, or private certificates.

---

## Dependencies

Before adding a dependency:

1. Check whether the functionality already exists in the project.
2. Check whether Expo/React Native/Android already provides the required capability.
3. Prefer the smallest maintained dependency that satisfies the requirement.
4. Verify compatibility with the current Expo/React Native/Android versions.
5. Document important dependency decisions in `DECISIONS.md`.

Do not add libraries merely for convenience when the functionality is trivial to implement with the existing stack.

---

## Keeping Documentation in Sync

Documentation is part of the implementation.

Update the relevant context file when implementation changes:

* product scope
* architecture
* system boundaries
* database/storage model
* API contracts
* authentication behavior
* AI behavior
* native Android behavior
* RevenueCat behavior
* coding conventions
* testing requirements
* important technical decisions

Do not allow the codebase and context files to drift apart.

If the implementation intentionally differs from the existing specification, update the specification in the same task.

---

## Progress Tracking

`progress-tracker.md` must always reflect the actual state of the repository.

For each completed feature, record:

```md
### Feature
Status: Complete

Implementation:
- ...

Verification:
- ...

Files changed:
- ...

Remaining issues:
- None
```

Do not mark work complete merely because code was written.

A feature is complete only after it has been verified according to `TESTING.md`.

---

## Testing Rules

Every implementation must include appropriate verification.

Prefer, in order:

1. Unit tests for pure logic
2. Integration tests for system boundaries
3. End-to-end tests for user flows
4. Real Android-device testing for native functionality

For Grab, native Android functionality must be tested on a real Android device whenever emulator behavior is insufficient.

Particularly test:

* permissions
* MediaProjection
* foreground services
* overlays
* Android intents
* Share → Grab
* screen capture
* AI failures
* network failures
* authentication state
* RevenueCat entitlement state

Do not claim a native feature works solely because TypeScript/Kotlin compilation succeeds.

---

## Before Moving to the Next Unit

The current unit must satisfy all of the following:

1. The feature works end to end within its defined scope.
2. Relevant tests pass.
3. No invariant defined in `ARCHITECTURE.md` was violated.
4. No undocumented product behavior was introduced.
5. No secrets or sensitive data were added.
6. `progress-tracker.md` reflects the actual completed work.
7. Relevant context files are synchronized.
8. `npm run lint` passes, if defined.
9. `npm run typecheck` passes, if defined.
10. `npm run test` passes, if defined.
11. `npm run build` passes, if defined.
12. Android-native validation passes when native code was changed.

Do not move to the next implementation unit if the current unit is knowingly broken.

---

## Agent Completion Report

At the end of every task, report:

```text
## Implemented
- ...

## Files Changed
- ...

## Verification
- ...

## Open Questions
- ...

## Next Task
- ...
```

Keep the report factual and concise.

Do not claim tests passed unless they were actually run.

Do not claim a feature works on a real device unless it was actually tested on a real device.

---

## Golden Rule

**Read the spec. Inspect the existing code. Make the smallest correct change. Verify it. Update the context. Then move on.**

Never compensate for missing requirements by inventing product behavior.
