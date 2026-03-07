# 🌌 Nova Wallet Frontend

**Nova Wallet Frontend** is a modern Single Page Application (SPA) built with **Next.js** and **React** that serves as the user interface for the **Nova Wallet** e-wallet platform — a production-grade fintech dashboard designed for secure, real-time financial interactions.

---

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Core Features](#3-core-features)
4. [UI/UX Protection & Interaction Safety](#4-uiux-protection--interaction-safety)
5. [Security Practices](#5-security-practices)
6. [UI / Design System](#6-ui--design-system)
7. [Project Structure](#7-project-structure)
8. [Setup & Installation](#8-setup--installation)
9. [Testing Notes](#9-testing-notes)
10. [UI Preview](#10-ui-preview)

---

## 1. Overview

Nova Wallet Frontend is the client-facing layer of the Nova Wallet fintech platform. It communicates exclusively with the Laravel-based REST API backend via HTTP-only cookie-authenticated requests, routed through a Next.js Edge Middleware proxy layer.

**Responsibilities of the frontend:**

- Presenting a secure, authenticated dashboard experience for end users
- Handling all wallet interaction flows: Top-Up, Transfer, and Transaction History
- Enforcing client-side validation, loading state management, and double-submission prevention
- Protecting session tokens by keeping them off the browser's JavaScript scope

The application is structured as a **pure SPA**, where all primary interactions occur on a single authenticated dashboard page rendered after login.

---

## 2. Tech Stack

| Category            | Technology                   |
| ------------------- | ---------------------------- |
| Framework           | Next.js 16                   |
| UI Library          | React 19                     |
| Styling             | Tailwind CSS 4               |
| UI Components       | Radix UI / shadcn            |
| State Management    | Zustand 5                    |
| Form Handling       | React Hook Form + Zod        |
| Animations          | Framer Motion                |
| Notification System | Sonner                       |
| Icons               | Lucide React / React Icons   |
| Payment Gateway     | Midtrans Snap                |
| Authentication      | HTTP-only Cookie (via proxy) |
| API Communication   | REST API (JSON)              |

---

## 3. Core Features

### 🔐 Authentication

- **Login & Registration** — Multi-step registration form with input validation via `react-hook-form` and `zod` schema enforcement.
- **PIN Verification** — A dedicated PIN verification step is included during registration and required before executing transfers.
- **Session Validation** — Authentication state is validated on every page load via the Edge Middleware proxy.
- **Protected Routes** — Unauthenticated users attempting to access `/dashboard` are automatically redirected to `/login` via Next.js middleware.

---

### 🏦 Dashboard

- **Balance Display** — Real-time wallet balance rendered with proper Indonesian Rupiah (IDR) currency formatting (`id-ID` locale).
- **Account Number Preview** — Displays the last 4 digits of the user's account number on the card component.
- **Synchronized State** — Balance and user data are managed globally via Zustand store and kept in sync after every transaction.

---

### 💸 Transfer System

- **Quick Transfer Modal** — A streamlined modal interface (`QuickTransfer.jsx` / `ActionModals.jsx`) for entering recipient account number and transfer amount.
- **PIN Confirmation** — PIN input is required via OTP-style UI before the transfer is submitted to the API.
- **Input Validation** — Numeric-only enforcement and minimum transfer amount validation with inline error messages rendered below input fields in real time.
- **Transfer Execution** — Calls the backend transfer endpoint; on success, displays a `SuccessModal.jsx` and refreshes the balance state.

---

### 💳 Top-Up

- **Modal-Based Flow** — Top-Up is initiated via a modal dialog with a custom amount input (minimum IDR 10,000).
- **Midtrans Snap Integration** — On submission, the backend generates a Snap Token; the frontend triggers the Midtrans Snap.js popup to handle payment.
- **Post-Payment Confirmation** — Balance is credited only after the backend receives a successful webhook notification from Midtrans.

---

### 📋 Transaction History

- **Chronological Listing** — Transactions are displayed in reverse-chronological order via the `TransactionsPreview` component.
- **Debit / Credit Indicator** — Outgoing transfers are visually distinguished (neutral/red) from incoming transactions (green).
- **Latest Transactions Preview** — The dashboard shows the most recent transactions at a glance without requiring navigation.

---

## 4. UI/UX Protection & Interaction Safety

### Error Handling

Three layers of error feedback are implemented to ensure users always receive clear and immediate responses:

1. **Toast Notifications** — Powered by **Sonner**, a contextual toast (red for errors, green for success) is rendered instantly in the screen corner upon API response.
2. **Global Error Modal** — Critical errors (e.g., "Insufficient Balance", server-side rejections) trigger a centralized `ErrorModal.jsx` managed via Zustand state, providing a more prominent and intentional user alert.
3. **Inline Validation** — Fields such as transfer amount validate in real time before form submission, displaying descriptive error text directly beneath the input field.

---

### Anti Double-Click Protection

During any API call (Top-Up or Transfer), interactive buttons are immediately:

- **Visually transformed** — The button switches to a loading spinner state (`"Processing..."` indicator).
- **Programmatically disabled** — The `disabled={isLoading}` attribute prevents any secondary click from firing a duplicate request.

This pattern protects both the UI and the backend database against race conditions, duplicate transactions, and **double-spending vulnerabilities**, ensuring ACID compliance on the server is not bypassed from the client side.

---

## 5. Security Practices

### Secure Token Storage

Nova Wallet Frontend deliberately avoids storing authentication tokens in `localStorage` or `sessionStorage`. These browser APIs are fully accessible to JavaScript and therefore vulnerable to **Cross-Site Scripting (XSS)** attacks.

Instead, session tokens issued by the backend (Laravel Sanctum) are stored exclusively in **HTTP-only cookies**, which are:

- Inaccessible to client-side JavaScript
- Automatically attached to same-origin requests by the browser
- Scoped and protected against XSS-based token theft

### Edge Middleware / Proxy Authentication

The application's `src/proxy.js` leverages **Next.js Edge Middleware** to act as an authentication proxy layer:

- Token validation occurs server-side at the edge before any protected page is rendered.
- Raw tokens are **never exposed** to the client-side JavaScript bundle.
- Authenticated requests are forwarded to the backend API with the cookie header automatically included.
- This architecture allows the SPA to function securely without manual token management in application-layer code.

---

## 6. UI / Design System

Nova Wallet's visual design follows a **premium dark-mode, glassmorphism-first** philosophy, built to feel like a modern fintech product.

### Design Tokens & Aesthetics

- **Color Palette** — Deep dark backgrounds with violet and blue accent gradients (`.nova-gradient`, `.nova-glass-strong`, `.nova-glow-shadow`).
- **Glassmorphism** — Card components use frosted-glass-style backgrounds with backdrop blur.
- **Smooth Animations** — All modal open/close transitions use `Framer Motion` for polished entrance and exit animations.
- **Hover & Focus Effects** — Interactive elements respond with subtle scale, glow, and blur transitions for tactile feedback.

### Interaction Polish

- **Autofill Override** — A global CSS override patches WebKit-based browsers (Chrome) to prevent browser autofill from rendering grey/white backgrounds that break the dark-mode aesthetic.
- **Success Modal** — After a successful transfer, an animated `SuccessModal.jsx` appears to clearly confirm the completed action.
- **Responsive Layout** — The sidebar adapts to mobile screen widths, collapsing into a drawer-style navigation. Transfer forms remain fluid across all viewport sizes.
- **Dark Mode Support** — Managed via `next-themes`, enabling system-level or user-toggled dark/light mode switching.

---

## 7. Project Structure

```
nova-wallet-FE/
├── src/
│   ├── app/
│   │   ├── (dashboard)/        # Protected dashboard route group
│   │   ├── login/              # Login page
│   │   ├── signup/             # Multi-step registration page
│   │   ├── globals.css         # Global styles and design tokens
│   │   └── layout.js           # Root application layout
│   │
│   ├── components/
│   │   ├── nova/               # Domain-specific feature components
│   │   │   ├── QuickTransfer.jsx
│   │   │   ├── ActionModals.jsx
│   │   │   ├── TransactionsPreview.jsx
│   │   │   ├── ErrorModal.jsx
│   │   │   ├── SuccessModal.jsx
│   │   │   └── ...
│   │   ├── ui/                 # Base UI primitives (shadcn/Radix)
│   │   ├── Sidebar.jsx         # Responsive navigation sidebar
│   │   ├── login-form.jsx      # Login form component
│   │   └── signup-form.jsx     # Multi-step registration form
│   │
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility functions and API service layer
│   └── proxy.js                # Next.js Edge Middleware (auth proxy)
│
├── public/                     # Static assets
├── .env.local                  # Local environment variables (not committed)
├── next.config.mjs             # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── package.json
```

**Folder Highlights:**

| Folder | Purpose |
| --- | --- |
| `app/(dashboard)/` | Protected SPA dashboard rendered post-authentication |
| `components/nova/` | Feature-level components: modals, cards, transaction lists |
| `components/ui/` | Unstyled, accessible base components from Radix UI / shadcn |
| `lib/` | API service functions and shared utility helpers |
| `hooks/` | Custom React hooks for shared stateful logic |
| `proxy.js` | Edge Middleware for session validation and route protection |

---

## 8. Setup & Installation

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- A running instance of the [Nova Wallet Backend](../nova-wallet-BE) (Laravel API)

---

### Clone Repository

```bash
git clone https://github.com/egisatriaa/Nova-Vault_Fintech_Website.git
cd Nova-Vault_Fintech_Website/nova-wallet-FE
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

```bash
cp .env.example .env.local
```

Open `.env.local` and set the backend API URL:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

> **Note:** Ensure the Laravel backend server is running and accessible at the configured URL before starting the frontend.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server supports **Hot Module Replacement (HMR)** — changes to JSX/CSS files are reflected instantly without a full page reload.

### Build for Production

```bash
npm run build
npm run start
```

---

## 9. Testing Notes

### UI Flow Testing

A full **End-to-End UI Flow Testing Report** — including annotated screenshots and a screen recording — is available in the separate testing document:

📄 **[E2E Frontend UI Testing Report → Testing-FE.md](./Testing-FE.md)**

The report covers:

- User registration and login flow
- Dashboard state on fresh account (Rp 0 balance)
- Transfer loading state behavior and anti-spam protection
- Error modal triggered by insufficient balance (HTTP 400 response)
- Form validation for invalid account numbers and amounts
- Cookie-based authentication verification

---

### Manual Testing Guide

| Test Scenario | How to Verify |
| --- | --- |
| **Loading state** | Open DevTools → Network tab, throttle to "Slow 3G", click Transfer and observe button state |
| **Double-click prevention** | Click the Transfer button rapidly; confirm only one request appears in the Network tab |
| **Insufficient balance error** | Attempt a transfer exceeding current balance; confirm `ErrorModal` appears with API message |
| **Inline validation** | Enter a non-numeric value or amount below minimum; confirm inline error renders without submit |
| **Responsive layout** | Toggle DevTools responsive mode; confirm sidebar collapses and forms remain usable on mobile |
| **Cookie session** | Inspect DevTools → Application → Cookies; confirm no raw token in `localStorage` |

---

## 10. UI Preview

### Landing Page

> The initial entry point of the application before authentication.

![Landing Page](./public/landing_page_1772892077172.png)

---

### Dashboard View

> Displays authenticated user balance, account number, and latest transactions after login.

![Dashboard View](./public/dashboard_view_1772892146744.png)

---

### Transfer Loading State

> Transfer button enters disabled loading state immediately upon submission to prevent duplicate requests.

![Transfer Loading State](./public/transfer_loading_state_1772892225089.png)

---

### Insufficient Balance Error Modal

> Global error modal triggered when the backend returns HTTP 400 for a rejected transfer attempt.

![Insufficient Balance Error](./public/insufficient_balance_error_1772892187945.png)

---

### UI Flow Screen Recording

> Full end-to-end browser recording covering login, dashboard interaction, error handling, and autofill validation.

![UI Flow Recording](./public/nova_ui_flow_v2_1772893344136.webp)

---

<div align="center">

**Nova Wallet Frontend** — Built with care for a secure, performant fintech experience.

</div>
