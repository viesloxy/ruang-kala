<p align="center">
  <img src="docs/ruangkala-logo.png" alt="RuangKala logo" width="120" />
</p>

<h1 align="center">RuangKala</h1>

<p align="center"><b>Campus equipment lending and rental platform for student committees</b></p>

<p align="center">Lock the dates, borrow or rent event gear from students on your campus and nearby clusters, without endless chat threads.</p>

<p align="center">
  <a href="https://www.ruangkala.web.id/"><b>Live Demo: ruangkala.web.id</b></a> &nbsp;|&nbsp;
  <a href="https://github.com/viesloxy/ruang-kala">Repository</a>
</p>

## Overview

RuangKala is a two sided marketplace that connects student committees (borrowers) with student owners and student organizations (lenders). It addresses three recurring committee problems: scattered chat threads, conflicting booking dates, and messy expense reports.

This repository holds the web prototype for the **Entrepreneurship in IT** course (FVK25612002), Group 10, D4 Informatics Engineering, Faculty of Vocational Studies, Universitas Airlangga.

- **Live site:** https://www.ruangkala.web.id/
- **Stack:** Vite, React 19, TypeScript, React Router 7 (HashRouter), Framer Motion, Lenis, Lucide icons, plain CSS tokens.
- **Data:** client side only, persisted in `localStorage`, with a reset button for demos.
- **Roles:** Student, Student Organization (Ormawa), Platform Admin.

## Team

| Name | NIM |
|---|---|
| Naisya Gina Azzahra | 434241068 |
| Ocha Della Fitriani | 434241070 |
| Vito Aditya | 434241084 |
| Muhammad Rizki Ibrahim | 434241085 |
| Nailurrachman Baldan Basyir | 434241121 |

Course: Entrepreneurship in IT (FVK25612002). Lecturer: Nambi Sembilu, S.Kom., M.Kom.

## Key Features

- **Date lock:** once the owner approves, the date range is locked across the catalog.
- **Verified NIM and condition photos:** identity checks plus before and after documentation.
- **Campus cluster:** expand the search to nearby campuses in one tap (78 public universities, 14 clusters).
- **Three revenue streams:** Rp1,000 per transaction, Rp25,000 per project, Rp99,000 per semester.
- **Admin moderation:** account verification, campus and cluster management, disputes, and finance.
- **Owner mode:** upload personal gear for free, set rates and access scope, manage incoming requests.
- **Responsive UI:** collapsible sidebar drawer, form first mobile login, and scrollable tables.
- **Catalog filters:** search with category and cluster filters inside a compact panel.
- **Item photos:** upload and preview images, compressed on the client before saving.
- **Admin catalog:** management table with owner, scope, rate, condition, location, and status.

## Screenshots

Captured from the live site at 1440x900.

### Guest

| Landing | Pricing |
|:--:|:--:|
| ![](docs/screenshots/01-landing.png) | ![](docs/screenshots/02-harga.png) |

| Demo Guide | Login |
|:--:|:--:|
| ![](docs/screenshots/03-panduan.png) | ![](docs/screenshots/04-masuk.png) |

### Student

| Dashboard | Catalog |
|:--:|:--:|
| ![](docs/screenshots/05-dashboard-mahasiswa.png) | ![](docs/screenshots/06-katalog.png) |

| Detail and Date Lock | Checkout |
|:--:|:--:|
| ![](docs/screenshots/07-detail-barang.png) | ![](docs/screenshots/08-checkout.png) |

| My Loans | My Items |
|:--:|:--:|
| ![](docs/screenshots/09-pinjaman-saya.png) | ![](docs/screenshots/10-barang-saya.png) |

| Handover | Profile and Verification |
|:--:|:--:|
| ![](docs/screenshots/11-serah-terima.png) | ![](docs/screenshots/12-profil.png) |

### Student Organization

| Organization Dashboard | SPS Two Terms |
|:--:|:--:|
| ![](docs/screenshots/13-dashboard-ormawa.png) | ![](docs/screenshots/14-sps.png) |

| Approval and LPJ | Organization Inventory |
|:--:|:--:|
| ![](docs/screenshots/15-approval.png) | ![](docs/screenshots/16-inventaris.png) |

| Subscription Plans | |
|:--:|:--:|
| ![](docs/screenshots/17-langganan.png) | |

### Admin

| Admin Dashboard | Platform Finance |
|:--:|:--:|
| ![](docs/screenshots/18-admin.png) | ![](docs/screenshots/19-keuangan.png) |

## Mobile Experience

Layout at 390px. The sidebar becomes a collapsible drawer, login opens directly on the form, and catalog filters collapse into a panel.

| Login | Dashboard |
|:--:|:--:|
| ![](docs/screenshots/mobile-01-login.png) | ![](docs/screenshots/mobile-02-dashboard.png) |

| Sidebar drawer | Catalog |
|:--:|:--:|
| ![](docs/screenshots/mobile-03-sidebar-drawer.png) | ![](docs/screenshots/mobile-04-catalog.png) |

| Filter panel | Item image upload |
|:--:|:--:|
| ![](docs/screenshots/mobile-05-catalog-filter.png) | ![](docs/screenshots/mobile-06-item-image-upload.png) |

| Admin catalog | |
|:--:|:--:|
| ![](docs/screenshots/mobile-07-admin-catalog.png) | |

## System Architecture

```mermaid
flowchart LR
  U[Student, Ormawa, Admin] -->|HTTPS| W[React SPA from Vite build]
  W --> R[React Router HashRouter]
  R --> S[AppContext global state]
  S <--> L[(localStorage)]
  W --> V[Vercel Edge, CDN and TLS]
```

## System Flow

```mermaid
flowchart TD
  A[Open catalog] --> B[Pick item and dates]
  B --> C{Access scope allowed}
  C -->|No| C2[Show internal lock message]
  C -->|Yes| D[Submit request]
  D --> E{Owner approves}
  E -->|No| E2[Rejected or revised]
  E -->|Yes| F[Dates locked]
  F --> G{Platform fee by role}
  G -->|Student quota| H[Free]
  G -->|QRIS| I[Pay Rp1,000]
  G -->|Ormawa plan| J[Trial or subscription]
  H --> K[Ready for pickup]
  I --> K
  J --> K
  K --> L[Handover with condition photos]
  L --> M[On loan]
  M --> N[Return, checklist and rating]
  N --> O[Completed]
```

## Use Case Diagram

```mermaid
flowchart LR
  M((Student)) --> UC1[Search catalog]
  M --> UC2[Book and lock dates]
  M --> UC3[Pay platform fee]
  M --> UC4[Handover and rating]
  M --> UC5[Upload personal items]
  O((Ormawa)) --> UC2
  O --> UC6[Manage SPS two terms]
  O --> UC7[Approval chain and LPJ]
  O --> UC8[Manage organization inventory]
  O --> UC9[Buy subscription or project plan]
  A((Admin)) --> UC10[Verify NIM and SK]
  A --> UC11[Manage campus and cluster]
  A --> UC12[Resolve disputes and blacklist]
  A --> UC13[Monitor finance and BEP]
```

## Booking and Payment Sequence

```mermaid
sequenceDiagram
  actor S as Student
  participant C as Catalog UI
  participant API as AppContext
  participant DB as localStorage
  actor O as Owner
  S->>C: Pick item and date range
  C->>API: Create booking
  API->>API: Validate scope and date conflicts
  API->>DB: Save PENDING_OWNER
  API-->>S: Request submitted
  O->>C: Approve request
  C->>API: Set LOCKED_AWAITING_PAY
  API->>DB: Lock dates and save
  S->>C: Pay platform fee
  C->>API: payBooking
  API->>DB: Save CONFIRMED_READY
  S->>C: Confirm handover
  C->>API: confirmCheckout
  API->>DB: Save ON_LOAN
  S->>C: Return and rate
  C->>API: confirmReturn
  API->>DB: Save COMPLETED
```

## Data Model

```mermaid
erDiagram
  USER ||--o{ EQUIPMENT : owns
  USER ||--o{ BOOKING : borrows
  EQUIPMENT ||--o{ BOOKING : reserved_in
  BOOKING ||--|| HANDOVER : has
  BOOKING ||--o{ APPROVAL : requires
  BOOKING ||--o{ LEDGER_ENTRY : generates
  ORMAWA ||--o{ SPS_ITEM : plans

  USER {
    string id
    string nim
    string name
    string role
    string kampus
    int reputation
    int quota
  }
  EQUIPMENT {
    string id
    string name
    string category
    string ownerOrg
    string scope
    int dailyRate
    int condition
    string location
  }
  BOOKING {
    string id
    string code
    string status
    string startDate
    string endDate
    int total
  }
  HANDOVER {
    string bookingId
    bool checkoutPhoto
    bool checkinPhoto
    bool completenessOk
    int rating
  }
  SPS_ITEM {
    string division
    string item
    int qty
    int term
    int cost
  }
  APPROVAL {
    string role
    string status
    string name
  }
  LEDGER_ENTRY {
    string source
    int amount
    string status
  }
```

## Business Model

RuangKala earns from three streams while keeping owner listings free.

| Stream | Price | Paid by |
|---|---|---|
| Transaction fee | Rp1,000 per transaction after 3 free | Student |
| Project package | Rp25,000 per project | Ormawa |
| Semester plan | Rp99,000 per semester | Ormawa |
| Owner listing | Free | Student owner |

### Cost Structure

| Item | Monthly | Note |
|---|---|---|
| Domain | Rp15,000 | annual Rp180,000 |
| Hosting | Rp50,000 | Vercel Pro |
| WhatsApp notification | Rp50,000 | Fonnte, 1,000 messages |
| QRIS MDR | Rp0 | Bank Indonesia 0 percent up to Rp100,000 |
| **Fixed total** | **Rp115,000** | about Rp690,000 per semester |
| Variable per transaction | about Rp100 | 2 WhatsApp messages |

### Unit Economics

| Metric | Value |
|---|---|
| Contribution margin per transaction | about Rp900 |
| Ormawa lifetime value | Rp198,000 for 2 semesters |
| Ormawa acquisition cost | about Rp20,000, organic |
| LTV to CAC ratio | about 9.9x, target minimum 3x |
| Break even point | 7 Ormawa on semester plan |

### Break Even and Base Scenario

7 Ormawa x Rp99,000 = Rp693,000, which covers Rp690,000 fixed cost per semester.

Base scenario for one faculty with 20 Ormawa:

| Line | Amount |
|---|---|
| 12 semester plans x Rp99,000 | Rp1,188,000 |
| 30 transactions per month x 6 months x Rp1,000 | Rp180,000 |
| **Total revenue** | **Rp1,368,000** |
| Fixed cost per semester | Rp690,000 |
| **Semester surplus** | **Rp678,000** |

### 12 Month Cash Flow

Revenue for 12 months is about Rp3.1 million and cost about Rp1.38 million. Cash is positive from month 2. Reported checkpoints in the projection are Rp873,000, Rp2.02 million, and Rp1.72 million.

### Market Size

| Layer | Definition | Value |
|---|---|---|
| TAM | 7,800 Ormawa across 78 public universities | Rp1.54 billion per year |
| SAM | 500 Ormawa in one cluster of 5 campuses | Rp99 million per year |
| SOM | 12 of 20 Ormawa at FV UNAIR | Rp2.4 million per year |

Assumption: about 100 Ormawa per campus and Rp198,000 per year.

### Pilot KPI Targets

| Metric | Target |
|---|---|
| Reach | 2,000 accounts per month |
| Engagement | 5 percent |
| Verified NIM sign ups | 100 |
| Active listings | 50 items |
| Bookings | 30 per month |

User testing target: at least 5 testers, 80 percent task success, SUS score 86. One finding was confusion about locked dates, fixed with a blue locked label.

## Getting Started

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Routes

| Route | Page | Role |
|---|---|---|
| / | Landing | Guest |
| /paket | Public pricing | Guest |
| /panduan | Demo guide with quick login | Guest |
| /masuk | Login and register | Guest |
| /katalog | Catalog | All roles |
| /katalog/:id | Detail and date lock | All roles |
| /checkout/:id | Status and payment | Student, Ormawa |
| /dashboard | Student dashboard | Student |
| /pinjaman-saya | My loans | Student |
| /barang-saya | Owner mode | Student, Ormawa |
| /profil | Profile and verification | All roles |
| /serah-terima/:id | Handover | Student, Ormawa |
| /ormawa | Organization dashboard | Ormawa |
| /sps | SPS two terms | Ormawa |
| /approval | Approval and LPJ | Ormawa |
| /inventaris | Organization inventory | Ormawa |
| /langganan | Subscription plans | Ormawa |
| /admin | Admin dashboard | Admin |
| /admin/keuangan | Platform finance | Admin |

## Demo Flow

1. Open the live site and go to the Demo Guide for quick role login.
2. Student: open the catalog, pick an item, choose 1 to 3 days, then submit the request.
3. Owner: approve the request, dates are locked.
4. Student: pay with quota, QRIS, or an organization plan.
5. Student: confirm handover with photos, then return the item and rate.
6. Ormawa: manage SPS, approval chain, inventory, and subscription.
7. Admin: verify accounts, manage campuses, resolve disputes, monitor finance.

## Project Structure

```text
src/
  context/   AppContext with localStorage persistence
  data/      mock data and campus list
  hooks/     smooth scroll hook
  layouts/   dashboard layout with sidebar and topbar
  views/     pages for all roles
  App.tsx    routing and role guards
  index.css  design tokens and components
  types.ts   domain types
  utils.tsx  formatters and badges
docs/
  screenshots/
  ruangkala-logo.png
```

## Deploy

This is a static SPA with HashRouter, so no rewrite rules are needed.

### Vercel
1. Import the repository.
2. Preset: Vite. Build: `npm run build`. Output: `dist`.
3. Add the domain in Settings, Domains. Production domain: https://www.ruangkala.web.id/

DNS records used:

- A `@` to `76.76.21.21`
- CNAME `www` to `cname.vercel-dns.com`

### GitHub Pages
The workflow `.github/workflows/deploy.yml` builds with `--base=/ruang-kala/` and deploys to Pages on every push to `main`. Mirror: https://viesloxy.github.io/ruang-kala/

### Netlify
Build with `npm run build` and publish `dist`.

## Notes

- No backend. All data lives in `localStorage`, and the demo reset button restores the initial data.
- The Admin catalog uses a management table, while the Student and Ormawa catalog uses booking cards.
- Upload form fields map one to one with the Equipment model that the catalog renders.
- Mobile sidebar is a drawer opened from the top bar and closes on navigation.
- Catalog date fields use a styled overlay above the native picker to avoid iOS overflow.
- Uploaded photos are resized to max 900px JPEG and stored as data URLs.
- Catalog filters open from the blue filter icon and include category and cluster controls.
- The bundle size warning from Vite is expected for a prototype and can be reduced with lazy routes.

## License

Academic project by Group 10, D4 Informatics Engineering, Faculty of Vocational Studies, Universitas Airlangga. Use for learning with attribution.
