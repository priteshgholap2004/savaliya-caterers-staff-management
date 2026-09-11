# PROJECT AUDIT: Savaliya Caterers Management System

## 1. Current Architecture
*   **Framework:** React 19 with Vite.
*   **Routing & SSR:** TanStack Router and TanStack Start (v1.168.x).
*   **Styling:** Tailwind CSS v4.
*   **UI Components:** Radix UI primitives wrapped as shadcn/ui components (located in `src/components/ui/`).
*   **State & Data Management:** 
    *   No database or backend API currently integrated.
    *   All data is hardcoded mock data residing in `src/lib/demo-data.ts`.
    *   State is entirely client-side using React `useState`.
*   **Application Structure:** Highly monolithic. The entire application (Dashboard, Employees, Events, Locations, Attendance, Payments, Reports, Settings) is housed within a single massive `src/routes/index.tsx` file (~43KB), using state-based view switching rather than URL-based routing.

## 2. Existing Features (Mock UI)
*   **Dashboard:** Displays overall metrics, upcoming events, and a quick list of today's deployed staff.
*   **Staff/Employees View:** A mocked table showing staff list, with basic add/edit mock modals.
*   **Events View:** A basic list of events.
*   **Locations View:** Placeholder for venues.
*   **Attendance View:** A simple mocked checklist for marking presence.
*   **Payments View:** Mock payment and advance recording screens.
*   **Reports:** Placeholder for analytics.

## 3. Missing Features
*   **Real Persistence:** No database schema or ORM for storing persistent records.
*   **Proper URL Routing:** Lack of deep-linking; the user cannot share a link to a specific event or staff profile because everything lives on the `/` route.
*   **Core Business Logic: Availability vs Assignment vs Attendance:** The current data model completely ignores "Availability". It jumps straight to "Assigned/Attendance", which violates the central business workflow.
*   **Event Requirements vs Fulfillment:** No mechanism to define "We need 10 cooks" and track that "We have assigned 7, 3 more needed."
*   **Dynamic Rates:** No support for overriding a worker's default rate for a specific event assignment.
*   **Conflict Prevention:** No logic to prevent double-booking a worker at overlapping events.
*   **Authentication:** No login or role-based access control.

## 4. Technical Problems
*   **Monolithic Route (`index.tsx`):** All views and major structural components are crammed into one file. This is unmaintainable and defeats the purpose of using TanStack Router.
*   **Data Model Inadequacy:** The current `demo-data.ts` structs (`Worker`, `Event`, `attendanceSeed`) are too simplistic to support the complex temporary-worker lifecycle required by the business.
*   **Tight Coupling:** Data fetching, state management, and UI rendering are tightly coupled in the monolithic `App` component.

## 5. Recommended Architecture
*   **Keep the Stack:** Retain React, Tailwind, and TanStack Start/Router. It is a solid modern stack.
*   **Routing Restructure:** Embrace file-based routing.
    *   `/` -> Dashboard
    *   `/staff` -> Staff Pool & Filtering (especially for Women Cooks)
    *   `/staff/$staffId` -> Detailed Profile (History, Earnings, Advances)
    *   `/events` -> Events List
    *   `/events/$eventId` -> Event Details & Staff Assignment
    *   `/availability` -> Daily/Weekly Availability Grid
    *   `/attendance` -> Post-event Attendance Marking
    *   `/payments` -> Ledger & Advances
*   **Database & ORM:** Integrate **SQLite** (for local development/prototype transition) using an ORM like **Drizzle** or **Prisma**.
*   **Core Entity Model:**
    1.  `Worker`: Base details, default rate, role/category.
    2.  `Location`: Venues.
    3.  `Event`: Details, time, location.
    4.  `EventRequirement`: E.g., Event X requires 10 Cooks.
    5.  `Availability`: Date, Worker, Status (Available/Not Available).
    6.  `Assignment`: Links Worker to Event, stores *Agreed Rate*.
    7.  `Attendance`: Links Assignment to actual presence and *Earned Amount*.
    8.  `Ledger/Payment`: Records advances and final settlements.

## 6. Implementation Phases
*   **Phase 1: Routing & Code Reorganization (No DB yet)**
    *   Deconstruct `index.tsx` into proper TanStack Router files (`/staff`, `/events`, etc.).
    *   Extract components into `src/components/features/`.
    *   Keep using mock data to ensure the UI remains fully functional and verifiable.
*   **Phase 2: Database Setup & Data Modeling**
    *   Install ORM (e.g., Prisma or Drizzle) and set up local SQLite.
    *   Define the schema to properly separate Availability, Assignment, and Attendance.
    *   Seed the database with the existing demo data.
*   **Phase 3: Core Features (Staff & Availability)**
    *   Implement real backend queries for the Staff Pool.
    *   Build the new **Availability Module** to track who is available on which dates.
*   **Phase 4: Events & Assignment**
    *   Implement event creation and requirement definition (e.g., "need 5 helpers").
    *   Build the assignment UI that filters *only* available workers and allows rate overrides.
    *   Add conflict detection for overlapping times.
*   **Phase 5: Execution (Attendance & Payments)**
    *   Implement post-event attendance recording.
    *   Calculate earnings dynamically.
    *   Build the ledger for advances and settlement tracking.
*   **Phase 6: Reports & Polish**
    *   Implement the reporting dashboards (Location Report, Labour Cost, etc.).
    *   Final UI/UX polish.
