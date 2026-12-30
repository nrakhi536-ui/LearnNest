# LearnNest API & Database Contract

This document defines the relational database schema, mock `localStorage` JSON shapes, and integration mapping needed to back the LearnNest React frontend with a Java/DBMS backend.

---

## 1. Exact `localStorage` JSON Shape: `learnnest_auth_user_v1`

Source of truth: [`src/context/AuthContext.jsx`](src/context/AuthContext.jsx) (`STORAGE_KEY = 'learnnest_auth_user_v1'`).

### Individual Account Example

```json
{
  "name": "Aarav Sharma",
  "email": "aarav.sharma@gmail.com",
  "accountType": "individual",
  "ssoVerified": false,
  "recoveryEmail": "",
  "orgRole": "learner",
  "activeWorkspace": "personal",
  "initials": "AS",
  "onboardingCompleted": false,
  "selectedGoal": null
}
```

### Organization Account Example

```json
{
  "name": "Priya Nair",
  "email": "priya.nair@acme.edu",
  "accountType": "organization",
  "organizationName": "Acme University",
  "ssoVerified": true,
  "recoveryEmail": "priya.backup@gmail.com",
  "orgRole": "admin",
  "activeWorkspace": "organization",
  "initials": "PN",
  "onboardingCompleted": true,
  "selectedGoal": "Start or advance my career"
}
```

### Field Reference

| Field | Type | Allowed / Default Values | Notes |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Required (fallback: capitalized email prefix) | Display name used in navbar/profile |
| `email` | `string` | Required | Primary login identifier; `loadStoredUser()` discards the object if missing |
| `accountType` | `string` | `"individual"` \| `"organization"` | Normalized to `"individual"` for any other value |
| `organizationName` | `string` | Optional (omitted when absent or individual) | Only included when `accountType === "organization"` and non-empty |
| `ssoVerified` | `boolean` | Default `false` | Forced to `false` when `accountType === "individual"` |
| `recoveryEmail` | `string` | Default `""` | Trimmed string; empty string if unset |
| `orgRole` | `string` | `"learner"` \| `"admin"` | Forced to `"learner"` when `accountType === "individual"` |
| `activeWorkspace` | `string` | `"personal"` \| `"organization"` | Forced to `"personal"` when `accountType === "individual"`; defaults to `"organization"` for org accounts unless explicitly `"personal"` |
| `initials` | `string` | 1–2 uppercase chars (e.g., `"AS"`, fallback `"LN"`) | Derived from `name` or `email` prefix via `computeInitials()` |
| `onboardingCompleted` | `boolean` | Default `false` | Set to `true` by `completeOnboarding()` or `skipOnboarding()` |
| `selectedGoal` | `string \| null` | Default `null` | Set by `completeOnboarding(goal)`; remains unchanged when skipped |

### Related `localStorage` Shape: `learnnest_learning_state_v1`

Source of truth: [`src/context/LearningContext.jsx`](src/context/LearningContext.jsx) (`STORAGE_KEY = 'learnnest_learning_state_v1'`).

```json
{
  "enrolledSlugs": ["modern-react-web-development", "python-for-data-science"],
  "completedLessonIds": [
    "modern-react-web-development:w1:l1",
    "modern-react-web-development:w1:l2"
  ]
}
```

Lesson IDs are generated deterministically by [`src/utils/courseLessons.js`](src/utils/courseLessons.js) using the format:

```text
{course.slug}:w{module.week}:l{lessonNumber}
```

---

## 2. Relational Database Schema

Recommended SQL tables and columns aligned with `AuthContext.jsx`, `LearningContext.jsx`, and `src/data/courses.json`.

### `users`

Stores individual and organization-affiliated user accounts.

| Column | Suggested Type | Constraints | Maps to UI Field |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` / `UUID` | `PRIMARY KEY` | Internal user identifier |
| `name` | `VARCHAR(150)` | `NOT NULL` | `user.name` |
| `email` | `VARCHAR(255)` | `NOT NULL UNIQUE` | `user.email` |
| `password_hash` | `VARCHAR(255)` | `NULL` (nullable for SSO-only accounts) | Backend auth only |
| `account_type` | `VARCHAR(20)` | `NOT NULL DEFAULT 'individual' CHECK (account_type IN ('individual', 'organization'))` | `user.accountType` |
| `sso_provider` | `VARCHAR(30)` | `NULL` (e.g., `'google'`, `'facebook'`, `'apple'`, `'enterprise'`) | Used by `loginWithSSO()` |
| `sso_verified` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | `user.ssoVerified` |
| `recovery_email` | `VARCHAR(255)` | `NULL` (UI serializes `NULL` as `""`) | `user.recoveryEmail` |
| `active_workspace` | `VARCHAR(20)` | `NOT NULL DEFAULT 'personal' CHECK (active_workspace IN ('personal', 'organization'))` | `user.activeWorkspace` |
| `initials` | `VARCHAR(2)` | `NOT NULL` | `user.initials` |
| `onboarding_completed` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | `user.onboardingCompleted` |
| `selected_goal` | `VARCHAR(150)` | `NULL` | `user.selectedGoal` |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Audit |
| `updated_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Audit |

### `organizations`

Stores business, university, and government tenant records.

| Column | Suggested Type | Constraints | Maps to UI Field |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` / `UUID` | `PRIMARY KEY` | Internal org identifier |
| `name` | `VARCHAR(200)` | `NOT NULL` | `user.organizationName` |
| `slug` | `VARCHAR(150)` | `NOT NULL UNIQUE` | URL-safe tenant identifier |
| `org_type` | `VARCHAR(30)` | `NOT NULL DEFAULT 'business'` (`'business'`, `'university'`, `'government'`) | Matches `/business`, `/universities`, `/governments` |
| `domain` | `VARCHAR(255)` | `NULL UNIQUE` | Enterprise SSO domain verification |
| `sso_enabled` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | Determines `ssoVerified` eligibility |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Audit |

### `org_members`

Join table linking `users` to `organizations` with role-based access.

| Column | Suggested Type | Constraints | Maps to UI Field |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` / `UUID` | `PRIMARY KEY` | Membership record ID |
| `organization_id` | `BIGINT` / `UUID` | `NOT NULL REFERENCES organizations(id) ON DELETE CASCADE` | Tenant link |
| `user_id` | `BIGINT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Member link |
| `org_role` | `VARCHAR(20)` | `NOT NULL DEFAULT 'learner' CHECK (org_role IN ('learner', 'admin'))` | `user.orgRole` |
| `joined_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Audit |
| *(unique constraint)* | — | `UNIQUE (organization_id, user_id)` | One role per user per org |

### `courses`

Course catalog table matching [`src/data/courses.json`](src/data/courses.json).

| Column | Suggested Type | Constraints | Maps to JSON Field |
| :--- | :--- | :--- | :--- |
| `id` | `VARCHAR(100)` | `PRIMARY KEY` | `id` (e.g., `"course-react-foundations"`) |
| `slug` | `VARCHAR(150)` | `NOT NULL UNIQUE` | `slug` (used in `/courses/:slug`, `/learn/:slug`, `enrolledSlugs`) |
| `title` | `VARCHAR(255)` | `NOT NULL` | `title` |
| `provider` | `VARCHAR(150)` | `NOT NULL` | `provider` |
| `instructor` | `VARCHAR(150)` | `NOT NULL` | `instructor` |
| `category` | `VARCHAR(100)` | `NOT NULL` | `category` |
| `program_type` | `VARCHAR(100)` | `NOT NULL` | `programType` (e.g., `"Professional Certificate"`, `"Course"`) |
| `home_section` | `VARCHAR(100)` | `NULL` | `homeSection` (e.g., `"popular"`) |
| `level` | `VARCHAR(50)` | `NOT NULL` | `level` (e.g., `"Beginner"`) |
| `rating` | `DECIMAL(2,1)` | `NOT NULL DEFAULT 0.0` | `rating` |
| `review_count` | `INTEGER` | `NOT NULL DEFAULT 0` | `reviewCount` |
| `enrolled_count` | `INTEGER` | `NOT NULL DEFAULT 0` | `enrolledCount` |
| `duration` | `VARCHAR(100)` | `NOT NULL` | `duration` (e.g., `"6 weeks · 4–6 hrs/week"`) |
| `lessons_count` | `INTEGER` | `NOT NULL DEFAULT 0` | `lessonsCount` |
| `has_certificate` | `BOOLEAN` | `NOT NULL DEFAULT TRUE` | `certificate` |
| `is_free_audit` | `BOOLEAN` | `NOT NULL DEFAULT TRUE` | `isFreeAudit` |
| `accent` | `VARCHAR(40)` | `NULL` | `accent` (UI theme color key, e.g., `"blue"`) |
| `badge` | `VARCHAR(60)` | `NULL` | `badge` (e.g., `"Bestseller"`, `"Top Rated"`) |
| `summary` | `TEXT` | `NOT NULL` | `summary` |
| `skills` | `JSONB` / `JSON` | `NOT NULL DEFAULT '[]'` | `skills` (`string[]`) |
| `syllabus` | `JSONB` / `JSON` | `NOT NULL DEFAULT '[]'` | `syllabus` (`[{ week, title, lessons }]`) |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Audit |

### `enrollments`

Tracks which courses a user is enrolled in and their lesson completion state.

| Column | Suggested Type | Constraints | Maps to UI Field |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` / `UUID` | `PRIMARY KEY` | Enrollment record ID |
| `user_id` | `BIGINT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Authenticated learner |
| `course_id` | `VARCHAR(100)` | `NOT NULL REFERENCES courses(id) ON DELETE CASCADE` | Joined to return `course.slug` in `enrolledSlugs` |
| `organization_id` | `BIGINT` / `UUID` | `NULL REFERENCES organizations(id) ON DELETE SET NULL` | Optional org seat attribution |
| `status` | `VARCHAR(20)` | `NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'dropped'))` | Enrollment state |
| `completed_lesson_ids` | `JSONB` / `JSON` | `NOT NULL DEFAULT '[]'` | Array of IDs matching `LearningContext.completedLessonIds` (e.g., `"modern-react-web-development:w1:l1"`) |
| `progress_percentage` | `INTEGER` | `NOT NULL DEFAULT 0 CHECK (progress_percentage BETWEEN 0 AND 100)` | Matches `getCourseProgress(course).percentage` |
| `enrolled_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Enrollment timestamp |
| `completed_at` | `TIMESTAMP` | `NULL` | Set when progress reaches `100` |
| *(unique constraint)* | — | `UNIQUE (user_id, course_id)` | Prevent duplicate enrollments |

> **Normalization note:** If your DBMS schema prefers a separate progress table instead of storing `completed_lesson_ids` as JSON, create a `lesson_completions (enrollment_id FK, lesson_id VARCHAR(200), completed_at TIMESTAMP, PRIMARY KEY (enrollment_id, lesson_id))` table and aggregate the `lesson_id` strings into `completedLessonIds` in the API response.

### `certificates`

Issued when a user completes an eligible course (`courses.has_certificate = TRUE` and enrollment reaches 100%).

| Column | Suggested Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` / `UUID` | `PRIMARY KEY` | Certificate record ID |
| `enrollment_id` | `BIGINT` / `UUID` | `NOT NULL UNIQUE REFERENCES enrollments(id) ON DELETE CASCADE` | One certificate per enrollment |
| `user_id` | `BIGINT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Certificate holder |
| `course_id` | `VARCHAR(100)` | `NOT NULL REFERENCES courses(id) ON DELETE CASCADE` | Completed course |
| `certificate_code` | `VARCHAR(100)` | `NOT NULL UNIQUE` | Public verification code (e.g., `LN-2026-XXXXXX`) |
| `issued_at` | `TIMESTAMP` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Issue date displayed in UI |

---

## 3. Recommended REST Endpoint Mapping

| Frontend Context Function | Suggested Endpoint | Notes |
| :--- | :--- | :--- |
| `AuthContext.loadStoredUser()` | `GET /api/auth/me` | Returns the `learnnest_auth_user_v1` JSON object (or `401`) |
| `AuthContext.login(...)` | `POST /api/auth/login` | Authenticates user and returns user payload |
| `AuthContext.loginWithSSO(provider)` | `POST /api/auth/sso/{provider}` | Handles Google / Facebook / Apple / Enterprise SSO |
| `AuthContext.logout()` | `POST /api/auth/logout` | Clears session / invalidates token |
| `AuthContext.updateProfile(...)` | `PATCH /api/users/me/profile` | Updates `name` and (for org accounts) `organizationName` |
| `AuthContext.updateRecoveryEmail(...)` | `PATCH /api/users/me/recovery-email` | Updates `recoveryEmail` |
| `AuthContext.switchWorkspace(...)` | `PATCH /api/users/me/workspace` | Updates `activeWorkspace` (`"personal"` \| `"organization"`) |
| `AuthContext.completeOnboarding(goal)` | `POST /api/users/me/onboarding` | Sets `onboardingCompleted = true` and `selectedGoal` |
| `AuthContext.skipOnboarding()` | `POST /api/users/me/onboarding/skip` | Sets `onboardingCompleted = true` without overwriting `selectedGoal` |
| `LearningContext.loadInitialState()` | `GET /api/learning/state` | Returns `{ enrolledSlugs, completedLessonIds }` |
| `LearningContext.enrollCourse(slug)` | `POST /api/enrollments` | Body: `{ "courseSlug": slug }` |
| `LearningContext.toggleLessonComplete(lessonId, courseSlug)` | `PUT /api/enrollments/{slug}/lessons/{lessonId}/toggle` | Auto-enrolls if needed, toggles lesson completion, recalculates progress |
| Catalog import (`courses.json`) | `GET /api/courses`, `GET /api/courses/{slug}` | Replaces static JSON catalog |
| Certificates display (`MyLearning`) | `GET /api/certificates` | Lists earned certificates for current user |
