# Product Requirements Document: Consultancy Management System (CMS)

| Field | Detail |
|-------|--------|
| **Product Name** | ConsultancyPro |
| **Version** | 1.0 |
| **Status** | Draft |
| **Author** | Product Team |
| **Date** | 2026-06-22 |

---

## 1. Executive Summary

ConsultancyPro is a unified web-based platform combining a Consultancy Management System and an integrated Content Management System. It serves educational, immigration, training, and business consultancies by digitizing operations — managing clients, applications, staff, communication, documents, and website content from a single interface.

The system replaces fragmented tools (spreadsheets, email chains, disparate CRMs) with a purpose-built solution supporting multi-branch operations, role-based access, automated workflows, and real-time analytics. A self-service client portal reduces administrative overhead, while the CMS module gives non-technical staff full control over the company website.

---

## 2. Business Requirements

| ID | Requirement | Priority | Rationale |
|----|------------|----------|-----------|
| BR-01 | Digitize all client-facing workflows | Critical | Eliminate paper-based processes and manual tracking |
| BR-02 | Centralise client data across branches | Critical | Single source of truth for client interactions |
| BR-03 | Enable role-specific dashboards | High | Different roles need different visibility |
| BR-04 | Automate follow-ups and reminders | High | Reduce missed opportunities |
| BR-05 | Generate real-time business reports | High | Data-driven decision making |
| BR-06 | Self-service client portal | High | Reduce staff workload for status inquiries |
| BR-07 | Website CMS without developer dependency | Medium | Marketing team autonomy |
| BR-08 | Multi-branch isolation with central oversight | Medium | Franchise/expansion readiness |
| BR-09 | Compliance-ready audit trails | Medium | Regulatory requirements |
| BR-10 | Integration with email/SMS/WhatsApp | Medium | Multi-channel communication |

---

## 3. Functional Requirements

### 3.1 Dashboard

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-01 | Display KPI cards (total leads, active clients, revenue MTD, conversion rate) | KPIs update in real-time; cards show % change vs previous period |
| FR-02 | Show recent activities feed | Last 20 actions across the system with user, timestamp, and description |
| FR-03 | Application status summary chart | Pie/bar chart showing count by status; clickable to drill down |
| FR-04 | Revenue summary (monthly/quarterly/yearly) | Line/bar chart with period toggle; shows invoiced vs collected |
| FR-05 | Upcoming appointments panel | List of next 10 appointments with countdown; click to join/view |

### 3.2 Lead Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-06 | Capture leads via web form, manual entry, and import | Manual form validates required fields; CSV import with mapping UI |
| FR-07 | Track lead source (website, referral, social media, walk-in, call) | Source is mandatory; reportable in analytics |
| FR-08 | Lead status pipeline (New → Contacted → Qualified → Proposal → Converted → Lost) | Visual kanban board; drag-drop to change status; timestamp per transition |
| FR-09 | Automated follow-up reminders | Configurable rules (e.g., if no activity in 3 days → create task) |
| FR-10 | Lead assignment to specific counselors | Round-robin or manual assignment; reassignment with history |

### 3.3 Client Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-11 | Comprehensive client profile (personal, contact, demographic) | Profile sections; custom fields support |
| FR-12 | Service history timeline | Chronological view of all services purchased/completed |
| FR-13 | Internal notes with @mentions | Rich text; mentions trigger notifications |
| FR-14 | Document tab per client | Upload, view, delete with permission checks |
| FR-15 | Communication log | All email, SMS, WhatsApp interactions linked to client record |

### 3.4 Student Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-16 | Academic information (institutions, grades, qualifications) | Add multiple entries; upload transcripts |
| FR-17 | Standardised test scores (IELTS, TOEFL, GRE, GMAT, SAT) | Score cards with expiry dates; auto-alert when nearing expiry |
| FR-18 | Preferred countries and universities | Ranked list with application status per university |
| FR-19 | Application history across universities | Status per application; document checklist per university requirement |

### 3.5 Application Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-20 | Application workflow (Draft → Submitted → Under Review → Accepted/Rejected) | Configurable workflow stages per service type |
| FR-21 | Deadline tracking with alerts | Configurable before-deadline alerts (7d, 3d, 1d, due) |
| FR-22 | University/institution database | Searchable; add custom institutions |
| FR-23 | Visa processing pipeline | Separate workflow: Document Collection → Application → Biometrics → Interview → Decision |

### 3.6 Appointment Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-24 | Calendar view (day/week/month) | Google Calendar-style; colour-coded by type |
| FR-25 | Meeting scheduling with duration and type | In-person, video call, phone call |
| FR-26 | Online meeting integration (Zoom/Google Meet/Teams) | Auto-generate link; send to client |
| FR-27 | Counselor availability management | Set working hours; block out time |

### 3.7 Document Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-28 | Upload files (PDF, DOC, JPG, PNG, XLS) | Drag-drop; max 25MB per file; virus scan |
| FR-29 | Categorisation (Passport, Visa, Offer Letter, etc.) | Configurable categories; multi-select |
| FR-30 | Version control | Keep last 5 versions; diff view for text files |
| FR-31 | Secure access permissions | Per-document or per-folder ACL; role-based |

### 3.8 Task Management

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-32 | Create tasks with title, description, priority | Markdown description; priority: Low/Medium/High/Urgent |
| FR-33 | Assign tasks to users | Single or multiple assignees; notify on assign |
| FR-34 | Due dates with status tracking | Overdue highlighting; progress % |
| FR-35 | Task board view | Kanban by status: To Do → In Progress → Review → Done |

### 3.9 Communication Module

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-36 | Email integration (SMTP/IMAP) | Send/receive within system; templates; bulk send |
| FR-37 | SMS integration (Twilio/API) | Templates; delivery status tracking |
| FR-38 | WhatsApp integration (WhatsApp Business API) | Template messages; quick replies |
| FR-39 | Notification center | In-app bell icon; digest email; configurable preferences |

### 3.10 Finance Module

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-40 | Generate invoices | Auto-numbering; tax calculation; PDF download |
| FR-41 | Record payments (cash, bank transfer, card, online) | Multiple currency support; partial payment |
| FR-42 | Generate receipts | Linked to payment; email to client |
| FR-43 | Track expenses | Category; attach receipts; approve workflow |
| FR-44 | Revenue reports | By branch, service line, period; export to Excel/PDF |

### 3.11 CMS Module

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-45 | Page builder with drag-drop sections | Pre-built blocks (hero, features, team, CTA, etc.) |
| FR-46 | Rich text editor (TinyMCE/Quill) | Bold, italic, lists, links, images, embed |
| FR-47 | SEO management per page | Meta title, description, OG tags, canonical URL |
| FR-48 | Slug management | Auto-generate from title; manual override |
| FR-49 | Media library | Upload, organise folders, reuse across pages |
| FR-50 | Menu management | Multi-level menus; drag-drop reorder |
| FR-51 | Banner/slider management | Image, link, text overlay; schedule publish |
| FR-52 | Blog with categories and tags | Author, publish date, featured image, comments toggle |
| FR-53 | Testimonials and success stories | Rich text; client photo; approval workflow |
| FR-54 | FAQ management | Accordion layout; searchable; categories |
| FR-55 | Gallery with albums | Lightbox view; caption per image |

### 3.12 Client Portal

| FR-ID | Requirement | Acceptance Criteria |
|-------|-------------|-------------------|
| FR-56 | Self-registration with email verification | OTP/email link verification |
| FR-57 | View application status | Timeline view with current stage |
| FR-58 | Upload requested documents | Categorised upload form; status per document |
| FR-59 | Book appointments | See available slots; book; cancel; reschedule |
| FR-60 | View payment history | Invoices and receipts; download PDF |
| FR-61 | Receive notifications | In-portal bell; email copy |

---

## 4. User Stories

1. As a **Super Admin**, I want to view all KPIs on one dashboard, so that I can monitor business health at a glance.
2. As a **Super Admin**, I want to create and manage branches, so that I can scale operations across locations.
3. As a **Super Admin**, I want to configure system-wide settings (email, SMS, payment gateways), so that integrations work across all modules.
4. As a **Super Admin**, I want to view audit logs for all user actions, so that I can ensure compliance and security.
5. As a **Branch Admin**, I want to manage users within my branch, so that I control access and permissions locally.
6. As a **Branch Admin**, I want to view branch-specific reports, so that I can track my branch's performance.
7. As a **Branch Admin**, I want to transfer clients between counselors, so that workload is balanced.
8. As a **Counselor**, I want to receive auto-assigned leads, so that I can follow up promptly.
9. As a **Counselor**, I want to track my leads through a kanban pipeline, so that I prioritise my outreach.
10. As a **Counselor**, I want to log notes and activities against a client, so that I have context in every interaction.
11. As a **Counselor**, I want to schedule appointments from the client profile, so that I don't switch screens.
12. As a **Counselor**, I want to see my upcoming appointments for the day, so that I prepare in advance.
13. As a **Counselor**, I want to upload documents to a client folder, so that all related files are centralised.
14. As a **Counselor**, I want to send emails and WhatsApp messages directly from the client record, so that communication is tracked.
15. As a **Staff member**, I want to view tasks assigned to me, so that I know what to work on.
16. As a **Staff member**, I want to update task status, so that managers can track progress.
17. As a **Staff member**, I want to view client details relevant to my role, so that I can perform my duties.
18. As an **Accountant**, I want to generate invoices for services, so that clients receive accurate billing.
19. As an **Accountant**, I want to record payments and issue receipts, so that financial records are up to date.
20. As an **Accountant**, I want to track expenses by category, so that I can report on profitability.
21. As an **Accountant**, I want to view revenue reports by branch and service line, so that management has financial visibility.
22. As a **Client**, I want to log in to the portal, so that I can track my application progress.
23. As a **Client**, I want to upload requested documents, so that I don't need to visit the office.
24. As a **Client**, I want to book appointments online, so that I choose a convenient time.
25. As a **Client**, I want to view my payment history, so that I have records for my reference.
26. As a **Client**, I want to receive notifications about status changes, so that I stay informed.
27. As a **Website Visitor**, I want to browse services offered, so that I understand what the consultancy provides.
28. As a **Website Visitor**, I want to read client testimonials and success stories, so that I gauge credibility.
29. As a **Website Visitor**, I want to fill a contact/enquiry form, so that I can get in touch.
30. As a **Marketing Manager**, I want to update website content without developer help, so that changes go live quickly.
31. As a **Marketing Manager**, I want to manage blog posts with SEO metadata, so that our website ranks better.
32. As a **Marketing Manager**, I want to manage banners and sliders, so that promotional content is current.
33. As a **Marketing Manager**, I want to manage FAQs and gallery, so that common questions are addressed publicly.

---

## 5. Use Cases

### UC-01: Lead Capture and Conversion
```
Actor: Counselor
Precondition: Lead source identified
Flow:
  1. Counselor creates lead record (manual/import/web form)
  2. System assigns lead (auto/manual)
  3. Counselor contacts lead and logs interaction
  4. Counselor moves lead through pipeline stages
  5. On "Qualified" — system prompts to create client profile
  6. On "Converted" — client profile auto-created from lead data
  7. On "Lost" — system logs reason and offers re-activation timer
Postcondition: Lead is either converted to client or archived
```

### UC-02: Application Processing
```
Actor: Counselor
Precondition: Client profile exists with service agreement
Flow:
  1. Counselor selects service type (study visa, training, etc.)
  2. System creates application in "Draft" status
  3. Counselor fills requirements checklist
  4. System sends document request to client portal
  5. Client uploads documents
  6. Counselor reviews and submits
  7. System tracks status changes and sends notifications
  8. On decision — system archives or triggers next workflow
Postcondition: Application marked as accepted/rejected/withdrawn
```

### UC-03: CMS Page Publishing
```
Actor: Marketing Manager
Precondition: User has CMS editor role
Flow:
  1. User navigates to Pages → Add New
  2. User enters page title (slug auto-generated)
  3. User adds sections via drag-drop builder
  4. User edits content in rich text editor
  5. User sets SEO metadata
  6. User chooses publish date (immediate or scheduled)
  7. System publishes page and invalidates cache
Postcondition: Page live on website with correct URL
```

---

## 6. Authentication Flow

### 6.1 Auth Architecture Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                        AUTH FLOW                                  │
│                                                                  │
│  ┌────────┐     ┌──────────────┐     ┌──────────────────────┐   │
│  │ React  │────►│  Laravel API │────►│   JWT Middleware      │   │
│  │  SPA   │◄────│  /api/auth/* │◄────│  (Sanctum/Passport)   │   │
│  └────────┘     └──────┬───────┘     └──────────────────────┘   │
│                        │                                         │
│                        ▼                                         │
│              ┌────────────────────┐                              │
│              │  Access Token (JWT) │ 15 min expiry               │
│              │  Refresh Token      │ 7 day expiry, HTTP-only     │
│              └────────────────────┘                              │
└──────────────────────────────────────────────────────────────────┘
```

### 6.2 Token Strategy

| Token | Type | Lifetime | Storage | Purpose |
|-------|------|----------|---------|---------|
| Access Token | JWT (HS256) | 15 minutes | Memory (React state) | Authenticate API requests |
| Refresh Token | JWT (HS256) | 7 days | HTTP-only secure cookie | Obtain new access token |
| Remember Me Token | Random string | 30 days | Database | Persistent session across browser closes |

**Flow:**
1. User logs in → server returns access token (JSON body) + refresh token (HTTP-only cookie)
2. SPA stores access token in memory (not localStorage — prevents XSS theft)
3. Every API request includes `Authorization: Bearer <access_token>`
4. On 401 response → SPA calls `/api/auth/refresh` using the cookie
5. If refresh fails → redirect to login
6. On logout → server revokes both tokens and clears the cookie

### 6.3 Multi-Role Auth Flow

```
                    ┌─────────────────────────┐
                    │     Login Page           │
                    │  email + password + MFA  │
                    └───────────┬─────────────┘
                                ▼
                    ┌─────────────────────────┐
                    │   Credential Verification│
                    └───────────┬─────────────┘
                                ▼
                    ┌─────────────────────────┐
                    │   Role Resolution        │
                    └──────┬──────────┬───────┘
                           │          │
              ┌────────────┘          └────────────┐
              ▼                                     ▼
    ┌────────────────────┐              ┌────────────────────┐
    │ Staff Role          │              │ Client Role        │
    │ (Super Admin,       │              │ (Portal User)      │
    │  Branch Admin,      │              │                    │
    │  Counselor, Staff,  │              │                    │
    │  Accountant)        │              │                    │
    └─────────┬───────────┘              └─────────┬──────────┘
              │                                     │
              ▼                                     ▼
    ┌────────────────────┐              ┌────────────────────┐
    │ Redirect /admin    │              │ Redirect /portal   │
    │ Admin Dashboard    │              │ Client Portal      │
    └────────────────────┘              └────────────────────┘
```

**Staff roles** authenticate via `/api/auth/login` and are redirected to the Admin dashboard SPA.
**Client roles** authenticate via `/api/auth/login` (same endpoint, different role guard) and are redirected to the Client Portal SPA.

### 6.4 Registration Flow

```
┌────────────────────────────────────────────────────────────────┐
│                     CLIENT REGISTRATION FLOW                    │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  1. Client visits /portal/register                             │
│  2. Fills form: name, email, phone, password                   │
│  3. POST /api/auth/register                                   │
│  4. Server creates user with role = client, is_active = false  │
│  5. Server sends verification email with OTP/link              │
│  6. Client clicks link / enters OTP                           │
│  7. POST /api/auth/verify-email with token                     │
│  8. Server sets email_verified_at, is_active = true            │
│  9. Auto-login or redirect to login                            │
│                                                                │
│  Staff users are created only by Super Admin / Branch Admin    │
│  via the admin dashboard (no public staff registration).       │
└────────────────────────────────────────────────────────────────┘
```

### 6.5 Password Reset Flow

```
┌────────────────────────────────────────────────────────────────┐
│                     PASSWORD RESET FLOW                         │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  1. User clicks "Forgot Password"                              │
│  2. POST /api/auth/forgot-password { email }                   │
│  3. Server generates reset token (60 min expiry)               │
│  4. Server emails reset link: /reset-password?token=xxx        │
│  5. User clicks link → enters new password + confirm           │
│  6. POST /api/auth/reset-password { token, email, password }   │
│  7. Server validates token, updates password, revokes old      │
│     tokens, sends confirmation email                           │
│  8. Redirect to login                                          │
└────────────────────────────────────────────────────────────────┘
```

### 6.6 Multi-Factor Authentication (MFA)

Available for Super Admin and Branch Admin roles (configurable).

| Method | Description | Implementation |
|--------|-------------|----------------|
| Email OTP | 6-digit code sent to registered email | TOTP-based, 5 min expiry |
| Google Authenticator | Time-based one-time password via authenticator app | TOTP, QR code setup |
| Backup Codes | 8 one-time use recovery codes | Generated on MFA enable; stored hashed |

**MFA Enrollment Flow:**
1. Admin enables MFA from profile settings
2. Server generates secret + QR code
3. Admin scans with authenticator app
4. Admin enters current TOTP to confirm
5. Backup codes displayed (shown once, download required)
6. On next login → after password verification → MFA challenge page → token issued

### 6.7 Session Management

| Feature | Implementation |
|---------|---------------|
| Concurrent sessions | Configurable max (default: 5 per user) |
| Session revocation | Invalidate all tokens for a user (Admin: "Logout all devices") |
| Remember me | 30-day token stored in DB; bypasses session limit |
| Idle timeout | Auto-logout after configurable idle period (default: 2 hours) |
| IP tracking | Log IP + user agent on every login; display in profile |

**API:** `GET /api/auth/sessions` — list active sessions  
**API:** `DELETE /api/auth/sessions/{id}` — revoke specific session  
**API:** `DELETE /api/auth/sessions` — revoke all other sessions

### 6.8 Role-Based Authorization

```
┌────────────────────────────────────────────────────────────────┐
│                    RBAC IMPLEMENTATION                          │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌─────────┐     ┌────────┐     ┌──────────────┐              │
│  │  User   │────►│  Role  │────►│  Permission   │              │
│  └─────────┘     └────────┘     └──────────────┘              │
│       │              │                  │                      │
│       │              │                  │                      │
│       ▼              ▼                  ▼                      │
│  users.role_id   roles.name     permissions.name              │
│                  (lookup)        (CRUD convention)             │
│                                                                │
│  Convention: {action}_{entity}, e.g.:                          │
│  - create_leads, read_leads, update_leads, delete_leads        │
│  - create_clients, read_clients, manage_all_clients            │
│  - manage_branches, view_reports, manage_settings              │
│                                                                │
│  Super Admin: All permissions implicitly (bypass check)        │
│  Branch Admin: All permissions within own branch scope         │
│  Counselor: Lead/Client/Appointment/ Document permissions      │
│  Staff: Read-only on assigned clients + task permissions       │
│  Accountant: Finance permissions + read on clients             │
│  Client: Own record only (portal scope)                        │
└────────────────────────────────────────────────────────────────┘
```

**Middleware chain per API route:**
```
Route::middleware(['auth:sanctum', 'verified', 'permission:create_leads'])
```

### 6.9 Auth Guard & Route Protection

| Guard | Scope | Applied To |
|-------|-------|------------|
| `auth:sanctum` | Valid JWT access token | All protected API routes |
| `verified` | Email must be verified | Staff + Client routes |
| `role:super-admin` | Super admin only | Settings, audit logs |
| `permission:{action}` | Specific permission check | Entity CRUD routes |
| `branch.scope` | Branch isolation filter | Multi-branch data routes |

### 6.10 Client Portal Auth

The client portal is a separate React SPA with its own auth flow that shares the same backend:

```
┌────────────────────────────────────────────────────────────────┐
│                   CLIENT PORTAL AUTH FLOW                       │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Registration:                                                 │
│  ┌──────────┐    ┌──────────┐    ┌──────────────┐             │
│  │ Register │───►│ Verify   │───►│ Link to      │             │
│  │ Form     │    │ Email    │    │ Client Record│             │
│  └──────────┘    └──────────┘    └──────┬───────┘             │
│                                         │                      │
│                                         ▼                      │
│                              ┌──────────────────────┐         │
│                              │ Match by email/phone  │         │
│                              │ OR enter invitation   │         │
│                              │ code from counselor   │         │
│                              └──────────────────────┘         │
│                                                                │
│  Login: email/password → JWT pair → portal dashboard           │
│  Social login (optional): Google OAuth for convenience         │
│                                                                │
│  Portal-specific restrictions:                                 │
│  - Read own profile only                                       │
│  - Upload documents to own folder                              │
│  - Book/cancel own appointments                                │
│  - View own application status                                 │
│  - View own payment history                                    │
└────────────────────────────────────────────────────────────────┘
```

### 6.11 Auth API Endpoints (Detailed)

| Method | Endpoint | Auth | Rate Limit | Description |
|--------|----------|------|------------|-------------|
| POST | `/api/auth/login` | None | 5/min per IP | Login with email + password |
| POST | `/api/auth/register` | None | 3/min per IP | Client self-registration |
| POST | `/api/auth/logout` | Bearer | 10/min | Logout + revoke tokens |
| POST | `/api/auth/refresh` | Cookie | 10/min | Get new access token |
| POST | `/api/auth/forgot-password` | None | 3/min per email | Send reset link |
| POST | `/api/auth/reset-password` | None | 3/min per token | Reset password |
| POST | `/api/auth/verify-email` | None | 3/min per email | Verify email with OTP |
| POST | `/api/auth/resend-verification` | None | 2/min per email | Resend OTP |
| POST | `/api/auth/mfa/enable` | Bearer | 5/min | Enable TOTP MFA |
| POST | `/api/auth/mfa/verify` | None | 5/min | Verify MFA during login |
| POST | `/api/auth/mfa/disable` | Bearer | 3/min | Disable MFA |
| GET | `/api/auth/mfa/recovery-codes` | Bearer | 3/min | Get new recovery codes |
| GET | `/api/auth/sessions` | Bearer | 10/min | List active sessions |
| DELETE | `/api/auth/sessions/{id}` | Bearer | 10/min | Revoke session |
| DELETE | `/api/auth/sessions` | Bearer | 5/min | Revoke all other sessions |
| PUT | `/api/auth/profile` | Bearer | 10/min | Update profile (name, phone, avatar) |
| PUT | `/api/auth/password` | Bearer | 5/min | Change password |

### 6.12 Token Refresh Sequence

```
React SPA                         Laravel API
    │                                  │
    │   POST /api/auth/login           │
    │─────────────────────────────────►│
    │◄─────────────────────────────────│
    │  { access_token, user, roles }   │
    │  Set-Cookie: refresh_token (http-only, secure, same-site=strict)
    │                                  │
    │   GET /api/clients               │
    │   Authorization: Bearer <token>  │
    │─────────────────────────────────►│
    │◄─────────────────────────────────│
    │  200 { data: [...] }             │
    │                                  │
    │   GET /api/leads (token expired) │
    │─────────────────────────────────►│
    │◄─────────────────────────────────│
    │  401 { message: "Token expired" }│
    │                                  │
    │   POST /api/auth/refresh         │
    │   Cookie: refresh_token          │
    │─────────────────────────────────►│
    │◄─────────────────────────────────│
    │  { access_token }                │
    │  Set-Cookie: refresh_token (rotated)
    │                                  │
    │   GET /api/leads (retry)         │
    │   Authorization: Bearer <new>    │
    │─────────────────────────────────►│
    │◄─────────────────────────────────│
    │  200 { data: [...] }             │
    │                                  │
```

### 6.13 Security Measures

| Measure | Implementation |
|---------|---------------|
| Password hashing | Bcrypt (cost factor 12) |
| Token storage | Refresh token in HTTP-only, Secure, SameSite=Strict cookie; access token in memory only |
| Brute force protection | Rate limiting + account lockout after 5 failed attempts (15 min lock) |
| Password policy | Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special |
| Token rotation | Each refresh issues a new refresh token and invalidates the old one |
| Audit logging | All auth events logged (login, logout, failed attempt, password change, MFA actions) |
| Email verification | Required for all new accounts before accessing protected features |
| CORS | Whitelist specific origins only (admin.domain.com, portal.domain.com, website.domain.com) |
| CSRF | SameSite cookies + custom header validation for state-changing requests |

### 6.14 Auth Database Tables

```sql
users
  - id (UUID, PK)
  - branch_id (FK, NULLABLE)
  - role_id (FK → roles.id)
  - email (VARCHAR, UNIQUE, INDEX)
  - password_hash (VARCHAR)
  - first_name, last_name (VARCHAR)
  - phone (VARCHAR, INDEX)
  - avatar_url (TEXT, NULLABLE)
  - email_verified_at (TIMESTAMP, NULLABLE)
  - is_active (BOOLEAN, DEFAULT 1)
  - last_login_at (TIMESTAMP, NULLABLE)
  - last_login_ip (VARCHAR, NULLABLE)
  - password_changed_at (TIMESTAMP, NULLABLE)
  - remember_token (VARCHAR, NULLABLE)
  - mfa_secret (TEXT, NULLABLE) -- encrypted TOTP secret
  - mfa_enabled (BOOLEAN, DEFAULT 0)
  - mfa_recovery_codes (JSON, NULLABLE) -- hashed recovery codes
  - lockout_until (TIMESTAMP, NULLABLE)
  - failed_login_attempts (INT, DEFAULT 0)
  - created_at, updated_at (TIMESTAMPS)

password_reset_tokens
  - email (VARCHAR, INDEX)
  - token (VARCHAR, INDEX)
  - created_at (TIMESTAMP)
  - expires_at (TIMESTAMP)

personal_access_tokens (Sanctum)
  - id (ULID, PK)
  - tokenable_type (VARCHAR)
  - tokenable_id (UUID, FK → users.id)
  - name (VARCHAR)
  - token (VARCHAR, UNIQUE, INDEX) -- hashed
  - abilities (JSON, NULLABLE)
  - last_used_at (TIMESTAMP, NULLABLE)
  - expires_at (TIMESTAMP, NULLABLE)
  - ip_address (VARCHAR, NULLABLE)
  - user_agent (TEXT, NULLABLE)
  - created_at, updated_at (TIMESTAMPS)

mfa_backup_codes
  - id (UUID, PK)
  - user_id (FK → users.id)
  - code_hash (VARCHAR)
  - used_at (TIMESTAMP, NULLABLE)
  - created_at (TIMESTAMP)
```

### 6.15 Auth Error Responses

| HTTP Status | Code | Meaning | Client Action |
|-------------|------|---------|---------------|
| 401 | `unauthenticated` | No token or expired token | Redirect to login |
| 401 | `token_expired` | Access token expired | Call refresh endpoint |
| 401 | `token_revoked` | Token manually revoked | Redirect to login |
| 403 | `email_not_verified` | Email not yet verified | Show verification prompt |
| 403 | `account_locked` | Account temporarily locked | Show lockout timer |
| 403 | `mfa_required` | MFA challenge needed | Show MFA input form |
| 422 | `invalid_credentials` | Wrong email/password | Show error message |
| 429 | `too_many_attempts` | Rate limit exceeded | Show retry-after timer |

---

## 7. Database Schema

### Core Tables

```
users
  - id (UUID, PK)
  - branch_id (FK → branches.id)
  - role_id (FK → roles.id)
  - email (VARCHAR, UNIQUE)
  - password_hash (VARCHAR)
  - first_name, last_name (VARCHAR)
  - phone (VARCHAR)
  - avatar_url (TEXT)
  - is_active (BOOLEAN)
  - email_verified_at (TIMESTAMP)
  - last_login_at (TIMESTAMP)
  - created_at, updated_at (TIMESTAMPS)

branches
  - id (UUID, PK)
  - name (VARCHAR)
  - code (VARCHAR, UNIQUE)
  - address (TEXT)
  - phone, email (VARCHAR)
  - is_active (BOOLEAN)
  - created_at, updated_at (TIMESTAMPS)

roles
  - id (UUID, PK)
  - name (VARCHAR, UNIQUE) -- super_admin, branch_admin, counselor, staff, accountant, client
  - guard_name (VARCHAR)
  - created_at, updated_at (TIMESTAMPS)

permissions
  - id (UUID, PK)
  - name (VARCHAR, UNIQUE)
  - guard_name (VARCHAR)
  - created_at, updated_at (TIMESTAMPS)

role_has_permissions
  - role_id (FK)
  - permission_id (FK)

leads
  - id (UUID, PK)
  - branch_id (FK)
  - assigned_to (FK → users.id, NULLABLE)
  - first_name, last_name (VARCHAR)
  - email, phone (VARCHAR)
  - source (ENUM: website, referral, social_media, walk_in, call, other)
  - status (ENUM: new, contacted, qualified, proposal, converted, lost)
  - service_interest (VARCHAR)
  - notes (TEXT)
  - converted_to_client_id (FK → clients.id, NULLABLE)
  - lost_reason (TEXT)
  - created_at, updated_at (TIMESTAMPS)

clients
  - id (UUID, PK)
  - branch_id (FK)
  - lead_id (FK → leads.id, NULLABLE)
  - user_id (FK → users.id, NULLABLE) -- portal login
  - first_name, last_name (VARCHAR)
  - email, phone (VARCHAR)
  - date_of_birth (DATE)
  - nationality (VARCHAR)
  - passport_number (VARCHAR)
  - address (TEXT)
  - emergency_contact_name, emergency_contact_phone (VARCHAR)
  - notes (TEXT)
  - created_at, updated_at (TIMESTAMPS)

students
  - id (UUID, PK)
  - client_id (FK → clients.id)
  - highest_qualification (VARCHAR)
  - institution_name (VARCHAR)
  - graduation_year (INT)
  - created_at, updated_at (TIMESTAMPS)

test_scores
  - id (UUID, PK)
  - student_id (FK → students.id)
  - test_type (ENUM: ielts, toefl, gre, gmat, sat, other)
  - overall_score (DECIMAL)
  - listening, reading, writing, speaking (DECIMAL, NULLABLE)
  - test_date (DATE)
  - expiry_date (DATE)
  - created_at, updated_at (TIMESTAMPS)

student_preferences
  - id (UUID, PK)
  - student_id (FK → students.id)
  - country (VARCHAR)
  - university_name (VARCHAR)
  - course_name (VARCHAR)
  - priority_rank (INT)
  - status (ENUM: interested, applied, accepted, rejected)
  - created_at, updated_at (TIMESTAMPS)

applications
  - id (UUID, PK)
  - client_id (FK)
  - service_type (ENUM: study_visa, tourist_visa, training, immigration, business_setup, other)
  - status (ENUM: draft, submitted, under_review, additional_info, accepted, rejected, withdrawn)
  - university_id (FK, NULLABLE)
  - course_name (VARCHAR)
  - intake (VARCHAR) -- e.g., "Fall 2026"
  - deadline (DATE)
  - submitted_at (TIMESTAMP)
  - decision_at (TIMESTAMP)
  - assigned_counselor_id (FK → users.id)
  - notes (TEXT)
  - created_at, updated_at (TIMESTAMPS)

appointments
  - id (UUID, PK)
  - client_id (FK)
  - counselor_id (FK → users.id)
  - type (ENUM: in_person, video_call, phone_call)
  - title (VARCHAR)
  - description (TEXT)
  - start_time (TIMESTAMP)
  - end_time (TIMESTAMP)
  - meeting_link (TEXT, NULLABLE)
  - status (ENUM: scheduled, completed, cancelled, rescheduled)
  - location (TEXT, NULLABLE)
  - created_at, updated_at (TIMESTAMPS)

documents
  - id (UUID, PK)
  - client_id (FK)
  - uploaded_by (FK → users.id)
  - category (ENUM: passport, visa, offer_letter, transcript, test_score, id_proof, photo, other)
  - file_name (VARCHAR)
  - file_path (TEXT)
  - file_size (INT)
  - mime_type (VARCHAR)
  - version (INT)
  - is_verified (BOOLEAN)
  - created_at, updated_at (TIMESTAMPS)

tasks
  - id (UUID, PK)
  - client_id (FK, NULLABLE)
  - created_by (FK → users.id)
  - assigned_to (FK → users.id)
  - title (VARCHAR)
  - description (TEXT)
  - priority (ENUM: low, medium, high, urgent)
  - status (ENUM: todo, in_progress, review, done)
  - due_date (DATE)
  - completed_at (TIMESTAMP)
  - created_at, updated_at (TIMESTAMPS)

invoices
  - id (UUID, PK)
  - client_id (FK)
  - invoice_number (VARCHAR, UNIQUE)
  - subtotal (DECIMAL)
  - tax_percentage (DECIMAL)
  - tax_amount (DECIMAL)
  - total (DECIMAL)
  - currency (VARCHAR, DEFAULT 'USD')
  - status (ENUM: draft, sent, paid, overdue, cancelled)
  - due_date (DATE)
  - notes (TEXT)
  - created_at, updated_at (TIMESTAMPS)

invoice_items
  - id (UUID, PK)
  - invoice_id (FK)
  - description (VARCHAR)
  - quantity (INT)
  - unit_price (DECIMAL)
  - total (DECIMAL)
  - created_at (TIMESTAMP)

payments
  - id (UUID, PK)
  - invoice_id (FK)
  - amount (DECIMAL)
  - payment_method (ENUM: cash, bank_transfer, card, online)
  - transaction_id (VARCHAR, NULLABLE)
  - payment_date (DATE)
  - notes (TEXT)
  - created_at (TIMESTAMP)

expenses
  - id (UUID, PK)
  - branch_id (FK)
  - category (VARCHAR)
  - amount (DECIMAL)
  - description (TEXT)
  - receipt_path (TEXT, NULLABLE)
  - approved_by (FK → users.id, NULLABLE)
  - expense_date (DATE)
  - created_at, updated_at (TIMESTAMPS)

communications
  - id (UUID, PK)
  - client_id (FK)
  - sent_by (FK → users.id)
  - type (ENUM: email, sms, whatsapp, in_app_notification)
  - subject (VARCHAR, NULLABLE)
  - body (TEXT)
  - status (ENUM: sent, delivered, read, failed)
  - external_id (VARCHAR, NULLABLE) -- provider reference
  - created_at (TIMESTAMP)

notifications
  - id (UUID, PK)
  - user_id (FK → users.id)
  - title (VARCHAR)
  - body (TEXT)
  - type (VARCHAR) -- task_assigned, appointment_reminder, status_change, etc.
  - reference_type (VARCHAR, NULLABLE) -- polymorphic
  - reference_id (UUID, NULLABLE)
  - is_read (BOOLEAN, DEFAULT FALSE)
  - created_at (TIMESTAMP)

### CMS Tables

cms_pages
  - id (UUID, PK)
  - title (VARCHAR)
  - slug (VARCHAR, UNIQUE)
  - meta_title (VARCHAR, NULLABLE)
  - meta_description (TEXT, NULLABLE)
  - og_image (TEXT, NULLABLE)
  - canonical_url (TEXT, NULLABLE)
  - published_at (TIMESTAMP, NULLABLE)
  - is_draft (BOOLEAN, DEFAULT TRUE)
  - created_by (FK → users.id)
  - created_at, updated_at (TIMESTAMPS)

cms_sections
  - id (UUID, PK)
  - page_id (FK → cms_pages.id)
  - type (VARCHAR) -- hero, features, team, testimonials, cta, gallery, faq, etc.
  - content (JSONB)
  - sort_order (INT)
  - created_at, updated_at (TIMESTAMPS)

cms_blog_posts
  - id (UUID, PK)
  - title (VARCHAR)
  - slug (VARCHAR, UNIQUE)
  - excerpt (TEXT)
  - content (TEXT)
  - featured_image (TEXT)
  - author_id (FK → users.id)
  - category_id (FK → cms_categories.id, NULLABLE)
  - tags (JSONB)
  - meta_title, meta_description (VARCHAR)
  - published_at (TIMESTAMP, NULLABLE)
  - is_published (BOOLEAN)
  - created_at, updated_at (TIMESTAMPS)

cms_categories
  - id (UUID, PK)
  - name (VARCHAR)
  - slug (VARCHAR, UNIQUE)
  - created_at (TIMESTAMP)

cms_media
  - id (UUID, PK)
  - file_name (VARCHAR)
  - file_path (TEXT)
  - file_size (INT)
  - mime_type (VARCHAR)
  - alt_text (VARCHAR, NULLABLE)
  - folder (VARCHAR, DEFAULT '/')
  - uploaded_by (FK → users.id)
  - created_at (TIMESTAMP)

cms_testimonials
  - id (UUID, PK)
  - client_name (VARCHAR)
  - client_photo (TEXT, NULLABLE)
  - designation (VARCHAR, NULLABLE)
  - content (TEXT)
  - rating (INT, NULLABLE)
  - is_approved (BOOLEAN)
  - sort_order (INT)
  - created_at, updated_at (TIMESTAMPS)

cms_faqs
  - id (UUID, PK)
  - question (VARCHAR)
  - answer (TEXT)
  - category (VARCHAR, NULLABLE)
  - sort_order (INT)
  - is_published (BOOLEAN)
  - created_at, updated_at (TIMESTAMPS)

activity_logs
  - id (UUID, PK)
  - user_id (FK → users.id)
  - action (VARCHAR) -- created, updated, deleted, viewed
  - entity_type (VARCHAR) -- lead, client, application, etc.
  - entity_id (UUID)
  - old_values (JSONB, NULLABLE)
  - new_values (JSONB, NULLABLE)
  - ip_address (VARCHAR)
  - user_agent (TEXT)
  - created_at (TIMESTAMP)
```

---

## 8. ER Diagram Description

```
branches ──< users ──>─< role_has_permissions >─ roles
  |            |              |
  |            |         permissions
  |         leads ──> clients ──>─< applications
  |            |         |            |
  |            |         |         student_preferences
  |            |         |
  |            |      students ──> test_scores
  |            |
  |         appointments
  |            |
  |         documents
  |            |
  |         tasks
  |            |
  |      communications
  |            |
  |      invoices ──> invoice_items
  |            |
  |      payments
  |            |
  |      expenses
  |
  cms_pages ──> cms_sections
  cms_blog_posts ──> cms_categories
  cms_media
  cms_testimonials
  cms_faqs
  activity_logs

Key:
  ──>  = One-to-Many
  ───  = One-to-One
  >──  = Many-to-Many
```

---

## 9. API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | Client self-registration |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/auth/refresh` | Refresh JWT token |
| POST | `/api/auth/forgot-password` | Send reset link |
| POST | `/api/auth/reset-password` | Reset password |

### Users & Roles

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users (paginated, filterable) |
| POST | `/api/users` | Create user |
| GET | `/api/users/{id}` | Get user details |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Soft-delete user |
| GET | `/api/roles` | List roles |
| POST | `/api/roles` | Create role |
| PUT | `/api/roles/{id}/permissions` | Update role permissions |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/kpis` | KPI cards data |
| GET | `/api/dashboard/recent-activities` | Recent activity feed |
| GET | `/api/dashboard/application-summary` | Application status counts |
| GET | `/api/dashboard/revenue-summary` | Revenue chart data |
| GET | `/api/dashboard/upcoming-appointments` | Next appointments |

### Leads

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List leads |
| POST | `/api/leads` | Create lead |
| GET | `/api/leads/{id}` | Get lead |
| PUT | `/api/leads/{id}` | Update lead |
| DELETE | `/api/leads/{id}` | Delete lead |
| PUT | `/api/leads/{id}/status` | Update lead status |
| POST | `/api/leads/import` | Bulk import leads |

### Clients

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/clients` | List clients |
| POST | `/api/clients` | Create client |
| GET | `/api/clients/{id}` | Get client with relations |
| PUT | `/api/clients/{id}` | Update client |
| DELETE | `/api/clients/{id}` | Soft-delete client |
| GET | `/api/clients/{id}/applications` | Client applications |
| GET | `/api/clients/{id}/documents` | Client documents |
| GET | `/api/clients/{id}/communications` | Client communication log |

### Applications

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/{id}` | Get application |
| PUT | `/api/applications/{id}` | Update application |
| PUT | `/api/applications/{id}/status` | Update status |

### Appointments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/appointments` | List appointments (calendar) |
| POST | `/api/appointments` | Create appointment |
| PUT | `/api/appointments/{id}` | Update |
| DELETE | `/api/appointments/{id}` | Cancel appointment |

### Documents

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/documents` | List documents |
| POST | `/api/documents/upload` | Upload file |
| GET | `/api/documents/{id}` | Download file |
| DELETE | `/api/documents/{id}` | Delete document |
| PUT | `/api/documents/{id}/verify` | Verify document |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| PUT | `/api/tasks/{id}/status` | Update status |

### Finance

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/invoices` | List invoices |
| POST | `/api/invoices` | Create invoice |
| GET | `/api/invoices/{id}` | Get invoice with items |
| PUT | `/api/invoices/{id}` | Update invoice |
| GET | `/api/invoices/{id}/pdf` | Download PDF |
| POST | `/api/payments` | Record payment |
| GET | `/api/expenses` | List expenses |
| POST | `/api/expenses` | Create expense |

### Communications

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/communications` | List communications |
| POST | `/api/communications/send-email` | Send email |
| POST | `/api/communications/send-sms` | Send SMS |
| POST | `/api/communications/send-whatsapp` | Send WhatsApp |
| GET | `/api/notifications` | List user notifications |
| PUT | `/api/notifications/{id}/read` | Mark as read |

### CMS

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cms/pages` | List pages |
| POST | `/api/cms/pages` | Create page |
| GET | `/api/cms/pages/{id}` | Get page with sections |
| PUT | `/api/cms/pages/{id}` | Update page |
| PUT | `/api/cms/pages/{id}/publish` | Publish/unpublish |
| POST | `/api/cms/pages/{id}/sections` | Add section |
| PUT | `/api/cms/sections/{id}` | Update section |
| DELETE | `/api/cms/sections/{id}` | Delete section |
| GET | `/api/cms/blog-posts` | List blog posts |
| POST | `/api/cms/blog-posts` | Create blog post |
| GET | `/api/cms/media` | List media |
| POST | `/api/cms/media/upload` | Upload media |
| GET | `/api/cms/testimonials` | List testimonials |
| POST | `/api/cms/testimonials` | Create testimonial |
| GET | `/api/cms/faqs` | List FAQs |
| POST | `/api/cms/faqs` | Create FAQ |

### Client Portal

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/portal/applications` | My applications |
| GET | `/api/portal/documents` | My documents |
| POST | `/api/portal/documents/upload` | Upload document |
| GET | `/api/portal/appointments` | My appointments |
| POST | `/api/portal/appointments` | Book appointment |
| GET | `/api/portal/payments` | My payment history |

### Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/leads` | Lead analytics |
| GET | `/api/reports/conversions` | Conversion funnel |
| GET | `/api/reports/revenue` | Revenue analytics |
| GET | `/api/reports/staff-performance` | Staff KPIs |
| GET | `/api/reports/export/{type}` | Export to Excel/PDF |

---

## 10. System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                 │
│                                                                     │
│  ┌─────────────────┐  ┌──────────────────┐  ┌───────────────────┐   │
│  │  Admin Dashboard │  │  Client Portal   │  │  Public Website   │   │
│  │  (React SPA)     │  │  (React SPA)     │  │  (SSR/Next.js)    │   │
│  └────────┬────────┘  └────────┬─────────┘  └────────┬──────────┘   │
│           │                     │                      │             │
└───────────┼─────────────────────┼──────────────────────┼─────────────┘
            │                     │                      │
            │          HTTPS/TLS  │                      │
            │                     │                      │
┌───────────┼─────────────────────┼──────────────────────┼─────────────┐
│           │    API GATEWAY      │                      │             │
│           ▼                     ▼                      ▼             │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   REST API (Laravel/FastAPI)                  │   │
│  │                                                               │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐   │   │
│  │  │ Auth     │ │ Users    │ │ Leads    │ │ Clients        │   │   │
│  │  │ Service  │ │ & RBAC   │ │ Service  │ │ Service        │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────────┘   │   │
│  │                                                               │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐   │   │
│  │  │ Appoint. │ │ Document │ │ Finance  │ │ Communication  │   │   │
│  │  │ Service  │ │ Service  │ │ Service  │ │ Service        │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────────┘   │   │
│  │                                                               │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────┐   │   │
│  │  │ CMS      │ │ Reports  │ │ Tasks    │ │ Notification   │   │   │
│  │  │ Service  │ │ Service  │ │ Service  │ │ Service        │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────────┘   │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                      │                                               │
│              ┌───────┴────────┬───────────────┐                     │
│              ▼                ▼               ▼                     │
│  ┌────────────────┐ ┌──────────────┐ ┌──────────────────┐          │
│  │   PostgreSQL   │ │  Redis       │ │  File Storage    │          │
│  │   (Primary DB) │ │  (Cache/Queue)│ │  (S3/Local)     │          │
│  └────────────────┘ └──────────────┘ └──────────────────┘          │
│              │                                                     │
│              ▼                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  EXTERNAL SERVICES                                            │  │
│  │  ┌─────────┐ ┌──────┐ ┌──────────┐ ┌──────────┐ ┌────────┐  │  │
│  │  │ Email   │ │ SMS  │ │ WhatsApp │ │ Payment  │ │ Meeting │  │  │
│  │  │ Service │ │Gateway│ │ Business │ │ Gateway  │ │ API     │  │  │
│  │  │(SMTP)   │ │Twilio│ │ API      │ │(Stripe)  │ │(Zoom)   │  │  │
│  │  └─────────┘ └──────┘ └──────────┘ └──────────┘ └────────┘  │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

### Technology Stack Recommendations

| Layer | Technology |
|-------|-----------|
| Frontend (Admin Dashboard) | React 18+, TypeScript, Tailwind CSS |
| Frontend (Client Portal) | React SPA (same monorepo) |
| Frontend (Public Website) | React SPA (same monorepo, API-driven) |
| Backend API | Laravel 11+ (REST API) |
| Database | MySQL 8 |
| Cache | Redis 7 |
| File Storage | AWS S3 / Local disk |
| Queue | Laravel Horizon + Redis |
| Auth | JWT (Laravel Sanctum) |
| Email | Mailgun / SMTP |
| SMS | Twilio |
| WhatsApp | WhatsApp Business API |
| Payments | Stripe |
| Search | MySQL full-text / Meilisearch |
| Monitoring | Sentry + Laravel Telescope |

### Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Repository structure | Monorepo | Single repo for backend + frontend apps; shared configs and CI |
| Frontend architecture | SPA (Single Page Application) | All React apps consume the same Laravel REST API; no SSR complexity |
| Backend | Laravel REST API | Stateless API with JWT auth; decoupled from frontend |
| Database | MySQL 8 | Reliable, widely supported, transactional integrity |
| API interaction | Axios + React Query | Data fetching, caching, and optimistic updates |

### Monorepo Structure
```
consultancy-management/
├── backend/              # Laravel API
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── ...
├── frontend/
│   ├── apps/
│   │   ├── admin/        # Admin dashboard SPA
│   │   ├── portal/       # Client portal SPA
│   │   └── website/      # Public website SPA
│   ├── packages/         # Shared UI components, hooks, utils
│   │   └── shared/
│   └── ...
├── docs/
├── tests/
├── docker-compose.yml
└── package.json
```

---

## 11. User Flow Diagrams

### Lead to Client Conversion Flow
```
                    ┌─────────────┐
                    │  Lead Entry │
                    │ (Manual/Web │
                    │  /Import)   │
                    └──────┬──────┘
                           ▼
                    ┌─────────────┐
                    │    New      │
                    └──────┬──────┘
                           ▼
                    ┌─────────────┐
                    │  Contacted  │◄──── Follow-up Task
                    └──────┬──────┘
                           ▼
                    ┌─────────────┐
                    │  Qualified  │
                    └──────┬──────┘
                           ▼
              ┌───────────────────────┐
              │                       │
              ▼                       ▼
      ┌──────────────┐       ┌──────────────┐
      │   Proposal   │       │     Lost     │
      └──────┬───────┘       └──────────────┘
             ▼
      ┌──────────────┐
      │  Converted   │──► Client Profile Created
      └──────────────┘
```

### Client Portal Registration Flow
```
    ┌─────────────┐
    │ Visit Portal│
    └──────┬──────┘
           ▼
    ┌─────────────┐     ┌──────────────┐
    │ Has Account?│──Yes──► Login Page  │
    └──────┬──────┘     └──────┬───────┘
           │No                  │
           ▼                    ▼
    ┌─────────────┐     ┌──────────────┐
    │ Registration│──►  │ Email Verify │
    └──────┬──────┘     └──────┬───────┘
           │                    │
           ▼                    ▼
    ┌──────────────────────────────────┐
    │ Link to Existing Client Record  │
    │ (Via email/phone match or code) │
    └──────────────────────────────────┘
```

---

## 12. Wireframe Descriptions

### Dashboard
- **Header:** Global search bar, notification bell, user avatar dropdown, dark/light toggle
- **Sidebar:** Collapsible navigation with icons; modules grouped by category
- **Main Content:** 4 KPI cards in a row (Leads, Clients, Revenue, Conversion) with sparkline charts
- **Below KPIs:** Two-column layout — left has Application Status doughnut chart, right has Recent Activity feed
- **Bottom Row:** Revenue trend line chart on left, Upcoming Appointments list on right

### Lead Management
- **Top:** Filter bar (status, source, date range, assigned to) + "Add Lead" button + Import button
- **Main:** Tabbed view between Table and Kanban
- **Table:** Sortable columns with inline status badge, action buttons (Edit, Assign, Delete)
- **Kanban:** Horizontal swimlanes for each status; cards show name, source, days since created, avatar
- **Lead Detail Modal:** Side panel or full page with tabs (Details, Notes, Activity, Documents)

### Client Profile
- **Header:** Client name, photo, status badge, quick actions (Send Message, Book Appointment, Add Document)
- **Tabs:** Overview | Applications | Documents | Notes | Communication | Finance
- **Overview:** Personal info card, service history timeline, counselor info
- **Documents:** Categorised grid view with upload button; status icons (verified/pending)

### CMS Page Builder
- **Left Panel:** Drag-drop section blocks (Hero, Features, Team, CTA, Testimonials, FAQ, Gallery, Custom)
- **Center:** Live preview of the page with drop zones highlighted on hover
- **Right Panel:** Selected section settings (background, padding, content editor)
- **Top Bar:** Page title, slug, Save Draft / Publish toggle, SEO button

### Appointment Calendar
- **Header:** Month/Week/Day toggle, navigation arrows, "Today" button, "New Appointment" button
- **Main:** Full calendar with colour-coded events; click to view details
- **Create Modal:** Client select, type, date/time, duration, counselor, meeting link, notes

---

## 13. Permission Matrix

| Module | Super Admin | Branch Admin | Counselor | Staff | Accountant | Client |
|--------|:-----------:|:------------:|:---------:|:-----:|:----------:|:------:|
| **Dashboard** | CRUD | CRU | RU | R | RU | - |
| **Users** | CRUD | CRU (branch) | R | R | R | - |
| **Branches** | CRUD | R | - | - | - | - |
| **Roles & Permissions** | CRUD | - | - | - | - | - |
| **Leads** | CRUD | CRUD | CRUD | R | R | - |
| **Clients** | CRUD | CRUD | CRUD | R | R | R (own) |
| **Students** | CRUD | CRUD | CRUD | R | R | R (own) |
| **Applications** | CRUD | CRUD | CRUD | R | R | R (own) |
| **Appointments** | CRUD | CRUD | CRUD | R | R | CR (own) |
| **Documents** | CRUD | CRUD | CRUD | R | R | CR (own) |
| **Tasks** | CRUD | CRUD | CRUD | CRU | - | - |
| **Communications** | CRUD | CRUD | CRU | R | R | R (own) |
| **Invoices** | CRUD | CRUD | R | - | CRUD | R (own) |
| **Payments** | CRUD | CRUD | R | - | CRUD | R (own) |
| **Expenses** | CRUD | CRUD | - | - | CRUD | - |
| **Reports** | CRUD | CRU (branch) | R (own) | - | RU | - |
| **CMS Pages** | CRUD | CRU | - | - | - | - |
| **CMS Blog** | CRUD | CRUD | - | - | - | - |
| **CMS Media** | CRUD | CRUD | - | - | - | - |
| **CMS Testimonials** | CRUD | CRUD | - | - | - | - |
| **CMS FAQs** | CRUD | CRUD | - | - | - | - |
| **Settings** | CRUD | R (limited) | - | - | - | - |
| **Audit Logs** | CRUD | RU (branch) | - | - | - | - |

**Legend:** C=Create, R=Read, U=Update, D=Delete, -=No Access

---

## 14. Development Roadmap

### Phase 1: Foundation (Weeks 1-4)
- Project scaffolding and architecture setup
- Database schema and migrations
- Authentication and RBAC system
- User management and branch management
- Admin dashboard layout with sidebar
- API foundation and error handling

### Phase 2: Core CRM (Weeks 5-8)
- Lead management (CRUD, pipeline, kanban)
- Client management (profiles, history)
- Appointment management (calendar, scheduling)
- Task management (board, assignments)
- Dashboard KPIs and charts

### Phase 3: Operations (Weeks 9-12)
- Application management with workflow engine
- Student management (academics, test scores, preferences)
- Document management (upload, versioning, permissions)
- Communication module (email, SMS, WhatsApp)

### Phase 4: Finance & Reporting (Weeks 13-16)
- Invoicing and payments
- Expense tracking
- Revenue analytics and reports
- Export to Excel/PDF
- Staff performance reports

### Phase 5: CMS (Weeks 17-20)
- Page builder with drag-drop
- Blog management
- Media library
- SEO management
- Public website routes
- Testimonials, FAQs, Gallery

### Phase 6: Client Portal & Polish (Weeks 21-24)
- Client self-registration and login
- Portal dashboard (status, documents, appointments)
- Payment history in portal
- Notification center
- Multi-language support
- Dark/light mode
- Performance optimization
- Security audit and testing

---

## 15. MVP Scope

The MVP targets **8 weeks** and covers essential functionality for a single-branch consultancy to go live:

### Included (Must-Have)
- User authentication with role-based access (Admin, Counselor, Staff)
- Dashboard with core KPIs (leads, clients, appointments)
- Lead management (manual add, pipeline, assignment)
- Client management (profile, notes, service history)
- Application management (basic workflow, status tracking)
- Appointment management (calendar, scheduling)
- Document management (upload, download, categorization)
- Basic communication (email via SMTP, in-app notifications)
- Task management (create, assign, track)
- Simple CMS (pages, blog, media library)

### Excluded (Post-MVP)
- Multi-branch management
- WhatsApp integration
- SMS integration
- Client portal
- Advanced reporting and analytics
- Multi-language support
- Drag-drop page builder
- SEO management
- Version control for documents
- Online meeting integration
- Payment gateway integration

---

## 16. Future Enhancements

| Feature | Description | Priority |
|---------|-------------|----------|
| AI Lead Scoring | ML-based lead prioritisation based on conversion probability | High |
| Automated Workflows | Trigger-based actions (e.g., send welcome email on client creation) | High |
| Mobile App | Native iOS/Android apps with offline support | Medium |
| E-Signature Integration | DocuSign/Adobe Sign for digital agreements | Medium |
| Bulk SMS/Email Campaigns | Mass communication with templates and analytics | Medium |
| Advanced Analytics | Custom report builder, predictive analytics, cohort analysis | Medium |
| Website Live Chat | Embedded chat widget with counselor assignment | Medium |
| Calendar Sync | Google/Outlook calendar two-way sync | Low |
| API Marketplace | Public API for third-party integrations | Low |
| White-Label | Custom branding per branch | Low |
| GDPR/CCPA Compliance Tools | Data export, deletion request, consent management | Low |
| Biometric Auth | Fingerprint/face login for mobile app | Low |

---

## Implementation Recommendations

1. **Start with Laravel** — ships with built-in auth, RBAC (via Spatie permissions), queues, notifications, and Eloquent ORM.
2. **Build REST API first**, then consume it from all three React SPAs — keeps frontend decoupled and replaceable.
3. **Use React Query** for server state management — caching, pagination, optimistic updates out of the box.
4. **Use MySQL JSON columns** for flexible CMS content storage where needed.
5. **Implement queues from day one** for email, SMS, and notifications.
6. **Seed demo data** for every environment to accelerate development and QA.
