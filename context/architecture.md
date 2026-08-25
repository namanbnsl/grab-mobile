# Architecture Context

## Stack

| Layer | Technology | Role |
|---|---|---|
| Framework | Expo + React Native + TypeScript | Primary mobile application and UI |
| Native Android | Kotlin + Android SDK | OS-level Grab functionality, screen capture, foreground services, overlays, intents, permissions, and other Android capabilities unavailable through Expo |
| UI | React Native + project design system | Application UI, interactions, navigation, states, and reusable components |
| Backend | Supabase | Authentication, database, Edge Functions, and backend access control |
| Auth | Supabase Auth | User identity and authentication |
| Database | Supabase PostgreSQL | Persistent user data, Grab history metadata, structured GrabObjects, preferences, and usage metadata |
| AI Inference | Cerebras + pluggable multimodal providers | Multimodal understanding of selected Grab content |
| AI Gateway | Supabase Edge Functions | Authenticated AI requests, provider abstraction, validation, quota enforcement, and protection of provider API keys |
| Monetization | RevenueCat | Subscriptions, purchases, entitlements, and restoration |
| Error Monitoring | Sentry | Crash reporting, errors, and performance monitoring without sensitive user content |
| Build / Distribution | Expo EAS | Android builds, signing, and distribution |
| Testing | Jest + React Native testing + Android/device testing | Automated and platform-specific verification |

---

# System Architecture

## High-Level Architecture

Grab is an Android-first mobile application built with Expo/React Native and Kotlin native modules.

The system is divided into five primary layers:

```text
┌──────────────────────────────────────────────┐
│                 Android Device               │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │          React Native Application      │  │
│  │                                        │  │
│  │  UI → Grab Service → Destination       │  │
│  └───────────────────┬────────────────────┘  │
│                      │ Native Module          │
│  ┌───────────────────▼────────────────────┐  │
│  │          Kotlin Android Layer          │  │
│  │                                        │  │
│  │ MediaProjection / Overlay / Intents    │  │
│  └───────────────────┬────────────────────┘  │
└──────────────────────┼───────────────────────┘
                       │ HTTPS
                       ▼
              ┌──────────────────┐
              │     Supabase      │
              │                  │
              │ Auth             │
              │ PostgreSQL       │
              │ Edge Functions   │
              └────────┬─────────┘
                       │
                       ▼
              ┌──────────────────┐
              │   AI Provider    │
              │                  │
              │    Cerebras      │
              │    Gemini        │
              │    Other         │
              └──────────────────┘