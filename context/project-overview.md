# Grab

## Overview

Grab is an Android-first AI utility that lets people turn anything they can see on their phone into something immediately useful. Instead of copying text, switching between apps, taking screenshots, searching manually, or explaining context to an AI chatbot, the user simply grabs the relevant content, selects what matters, and Grab understands it. Multimodal AI converts the selection into a structured `GrabObject`, after which Grab presents useful, deterministic actions such as adding an event to a calendar, opening a place in Maps, saving a contact, extracting a table, copying code, or opening a link. Grab is designed around one simple idea: **anything you can grab should become actionable.**

## Goals

1. **Make the core Grab interaction extremely fast and low-friction.** A user should be able to invoke Grab, select content, and receive a useful result without manually typing a prompt or switching between multiple applications.

2. **Turn visual content into structured, actionable information.** Multimodal AI should reliably identify supported content and convert it into validated `GrabObject` structures that the application can act on deterministically.

3. **Make Grab feel private and trustworthy.** Only the content explicitly selected by the user should be sent for cloud inference, raw screen captures should not be persisted by default, and sensitive content should never appear in logs or analytics.

## Core User Flow

1. User encounters useful content on their Android phone.

2. User invokes Grab.

3. Grab captures the current screen only when explicitly invoked.

4. User selects the specific region/content they want Grab to understand.

5. Grab crops the selected region locally and discards the unnecessary full-screen capture.

6. The selected content is sent over HTTPS to the Grab inference backend.

7. The backend authenticates the request, applies applicable usage limits, and sends the selected content to the configured multimodal AI provider.

8. The AI identifies the content and returns structured data.

9. The backend validates the response against the `GrabObject` schema.

10. Grab displays the interpreted result and the useful actions available for that object.

11. User chooses an action.

12. Grab executes the action deterministically through the appropriate Android/app integration.

13. Temporary image/inference data is discarded.

14. If the user is signed in and the feature is enabled, the semantic Grab result may be saved to history/sync.

## Features

### Grab

- Invoke Grab from supported Android entry points.
- Capture the current screen only when the user explicitly invokes Grab.
- Select the specific region of content to analyze.
- Crop the selection locally before cloud inference.
- Send only the selected content to the inference backend.
- Return a structured `GrabObject`.
- Display the result in a fast, focused interface.
- Provide useful actions based on the recognized object.

### AI Understanding

- Use cloud multimodal inference.
- Support a provider abstraction so the underlying model can change without changing the product architecture.
- Initially support Cerebras as an inference provider where appropriate.
- Validate all model output against the application's schema.
- Handle ambiguous, unsupported, or low-confidence content gracefully.
- Never allow AI output to directly execute arbitrary actions.

### Grab Objects

Support the object types explicitly defined by the product specification, initially including:

- Events
- Places
- Contacts
- Tasks
- Tables
- Code
- Text
- Links

Each object should contain structured semantic information rather than simply storing the source image.

### Actions

Provide deterministic actions appropriate to the recognized content, including where supported:

- Add events to Calendar.
- Open places in Maps.
- Save/contact recognized contact information.
- Extract tables into structured/CSV data.
- Copy code or text.
- Open links.
- Share recognized content.
- Copy structured information to the clipboard.

Only actions explicitly defined by the product specification should be implemented.

### Input Methods

- Android screen Grab.
- Screenshot-based Grab.
- Camera/photo-based Grab.
- Android Share integration.

These input methods should ultimately feed the same semantic `GrabObject` and action system rather than creating separate product architectures.

### Grab Mode

- Optional persistent Grab entry point on Android.
- Foreground service where required.
- Android overlay/Grab affordance.
- User-controlled screen capture.
- No continuous screen uploading or background AI analysis.
- Explicit Android permission handling.
- Graceful handling when screen-capture permissions are unavailable.

### History and Sync

- Store semantic Grab results rather than raw screenshots.
- Provide local history where specified.
- Support authenticated cloud history where specified.
- Sync applicable Grab metadata across devices.
- Preserve useful local state when an anonymous user signs in.

### Authentication

- Allow users to experience the core Grab flow without signing in.
- Support anonymous/local identity.
- Use Supabase Auth for authenticated accounts.
- Support account-based history, syncing, personalization, usage accounting, and subscription restoration.
- Associate authenticated users with their persistent RevenueCat identity.

### Monetization

- Use RevenueCat for subscription and entitlement management.
- Provide a free tier with defined AI usage limits.
- Provide a Pro tier with higher/fair-use usage and advanced functionality.
- Do not require payment before the user can experience the core Grab interaction.
- Keep entitlement logic separate from core Grab functionality.

### Privacy

- Analyze only user-selected content.
- Do not continuously capture or upload the screen.
- Do not persist screen captures by default.
- Do not persist temporary inference crops.
- Do not log screenshots, prompts, AI responses, or other sensitive user content.
- Do not send private screen content to analytics or crash-reporting systems.
- Keep AI provider credentials on the server.

## Scope

### In Scope

- Android-first mobile application using Expo/React Native and TypeScript.
- Kotlin/native Android functionality where system APIs require it.
- The core Grab interaction.
- User-controlled screen capture and region selection.
- Cloud multimodal inference.
- A provider abstraction for AI inference.
- Cerebras integration where appropriate.
- Validated `GrabObject` structured output.
- Deterministic action resolution.
- Core supported Grab object types.
- Core destination/action integrations.
- Screenshot, camera/photo, and Share-based input where implemented.
- Android Grab Mode.
- Anonymous usage and authenticated accounts.
- Supabase Auth.
- Semantic Grab history.
- Cloud synchronization where specified.
- Usage limits and server-side quota enforcement.
- RevenueCat subscriptions and entitlements.
- Privacy-preserving inference architecture.
- Automated tests for domain logic and AI contracts.
- Real-device Android testing.
- Public/open-source project structure required for the Next Gen Award.

### Out of Scope

- Continuous background screen monitoring.
- Continuously uploading the user's screen to the cloud.
- Sending the full screen to AI when only a selected region is required.
- Persistent storage of raw screen captures as part of normal Grab operation.
- AI-controlled arbitrary Android automation.
- AccessibilityService-based arbitrary cross-app automation unless explicitly approved later.
- Building a general-purpose chatbot.
- Requiring users to describe their content in a text prompt before Grab can understand it.
- Building a desktop application as part of the initial mobile product.
- Building a separate iOS implementation before the Android product is complete.
- Supporting every possible document/image/content type.
- Adding destinations or integrations that are not defined in the product specification.
- Training or fine-tuning a proprietary foundation model.
- Exposing AI provider API keys in the mobile application.
- Creating a separate subscription/entitlement system outside RevenueCat.
- Building persistent media storage without an explicitly defined product requirement.
- Speculative features that do not improve the core Grab → understand → act workflow.

## Success Criteria

1. A user can launch the Android app and experience the core Grab flow without being forced to create an account.

2. A user can invoke Grab, select a region of the current screen, and submit that selection for multimodal inference.

3. Grab sends only the selected region for cloud inference rather than continuously uploading or analyzing the entire screen.

4. The AI response is validated into a typed `GrabObject` before application logic uses it.

5. Supported content such as an event, place, contact, table, code, text, or link can be correctly structured into the corresponding supported object type.

6. A recognized `GrabObject` produces deterministic, relevant actions rather than an arbitrary AI-generated response.

7. A user can complete at least one compelling end-to-end action from each implemented core object type.

8. The application handles invalid AI output, unsupported content, network failures, provider failures, and Android permission failures without crashing.

9. Raw screenshots and temporary inference images are not persisted by the normal Grab flow.

10. Screenshots, AI prompts, AI responses, authentication tokens, and other sensitive user content do not appear in application logs or analytics.

11. AI provider credentials remain server-side and are never exposed to the mobile application.

12. Cerebras can be replaced by another supported inference provider without changing the `GrabObject`, action-resolution, authentication, storage, or UI layers.

13. An authenticated user can access the account functionality defined by the product, including applicable history, synchronization, usage accounting, and subscription restoration.

14. RevenueCat correctly determines paid entitlement without a conflicting client-side subscription system.

15. Android-specific Grab functionality works correctly with the required permissions on a real Android device.

16. The application remains buildable and testable throughout development, with `npm run build` passing before an implementation unit is considered complete.

17. The final product demonstrates a clear, immediate value proposition: **a user sees something useful on their phone, grabs it, and gets a useful action without manually copying, typing, or explaining it.**