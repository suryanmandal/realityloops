# 🏗️ RealityLoops System & Website Architecture

Comprehensive architectural blueprint of the **RealityLoops** Spatial Commerce & Generative XR platform, detailing all frontend routes, navigation flows, backend microservices, database schemas, and cloud deployment infrastructure.

---

## 📑 Table of Contents
1. [High-Level System Architecture](#1-high-level-system-architecture)
2. [Technology Stack & Hosting Matrix](#2-technology-stack--hosting-matrix)
3. [Frontend Route & Navigation Architecture (`realityloops`)](#3-frontend-route--navigation-architecture-realityloops)
   - [Public Discovery & Landing](#a-public-discovery--landing)
   - [Virtual Try-On (VTO)](#b-virtual-try-on-vto)
   - [RealityForge (AI 3D Model Studio)](#c-realityforge-ai-3d-model-studio)
   - [Spatial Furniture AR](#d-spatial-furniture-ar)
   - [Dining 3D & Digital Menus](#e-dining-3d--digital-menus)
   - [Merchant Operations Dashboard (`/services/*`)](#f-merchant-operations-dashboard-services)
   - [Platform Administration (`/admin/*`)](#g-platform-administration-admin)
4. [Backend API Architecture (`realityloops_backend`)](#4-backend-api-architecture-realityloops_backend)
   - [API Structure & Route Groups](#a-api-structure--route-groups)
   - [Complete API Endpoint Catalog](#b-complete-api-endpoint-catalog)
   - [Storage Pipeline (Cloudflare R2)](#c-storage-pipeline-cloudflare-r2)
   - [3-Tier AI 3D Forge Engine](#d-3-tier-ai-3d-forge-engine)
5. [End-to-End User Journey Flows](#5-end-to-end-user-journey-flows)

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    subgraph Frontend["Frontend Layer (Next.js 16 App Router)"]
        Home["Homepage (/)"]
        VTO["VTO Suite (/tryon)"]
        Forge["AI 3D Forge (/forge)"]
        Furniture["Furniture AR (/furniture)"]
        Dining["Dining 3D (/restaurant)"]
        ResMenu["Digital 3D Menu (/res/:id)"]
        Dash["Merchant Dashboard (/services/dashboard)"]
        AdminUI["Platform Admin (/admin/dashboard)"]
    end

    subgraph Backend["Backend API Layer (Express.js / Node.js)"]
        PublicAPI["/api/v1/public (Catalog & Stores)"]
        ForgeAPI["/api/v1/forge (3D Model Generation)"]
        RestAPI["/api/v1/restaurant (Owner & Products)"]
        StaffAPI["/api/v1/staff (Orders & POS)"]
        AdminAPI["/api/v1/admin (System & GPU Config)"]
    end

    subgraph StorageCompute["Storage, Cloud & AI Compute"]
        Mongo[("MongoDB Atlas Database")]
        R2[("Cloudflare R2 Object Storage (GLB / USDZ)")]
        GPU["Google Colab / FastAPI (Stable Fast 3D sf3d)"]
        HF["Hugging Face Space (stabilityai/stable-fast-3d)"]
        Mail["GoDaddy SMTP Server (connect@realityloops.in)"]
    end

    Home --> VTO
    Home --> Forge
    Home --> Furniture
    Home --> Dining
    Dining --> ResMenu
    Dining --> Dash
    Home --> AdminUI

    Furniture --> PublicAPI
    Dining --> PublicAPI
    Forge --> ForgeAPI
    ResMenu --> StaffAPI
    Dash --> RestAPI
    Dash --> StaffAPI
    AdminUI --> AdminAPI

    ForgeAPI --> GPU
    ForgeAPI --> HF
    ForgeAPI --> R2
    RestAPI --> Mongo
    RestAPI --> R2
    StaffAPI --> Mongo
    AdminAPI --> Mongo
    RestAPI --> Mail
```

---

## 2. Technology Stack & Hosting Matrix

| Layer | Technology | Hosting / Infrastructure Provider | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 16** (App Router, React 19, Turbopack) | **Vercel** (`realityloops.vercel.app`, `www.realityloops.in`) | TypeScript, Tailwind CSS, GSAP, Swiper |
| **3D & WebXR Engine** | **`@google/model-viewer`** (v4.1.0) | Client-side runtime | WebXR, Apple Quick Look (`.usdz`), Google Scene Viewer (`.glb`) |
| **Backend REST API** | **Node.js** + **Express.js** (v4.19.2) | **Render / Railway / AWS EC2** (Port 3000) | TypeScript (`tsc`), Multer, Rate Limiting, Morgan |
| **Database & ODM** | **MongoDB** + **Mongoose** (v8.18.1) | **MongoDB Atlas** (Cloud Cluster) | `mongodb-memory-server` in local dev |
| **Object / Asset Storage** | **Cloudflare R2** via `@aws-sdk/client-s3` | **Cloudflare** (Zero-egress S3-compatible) | Public CDN for 3D GLB/USDZ models & product photos |
| **AI 3D Inference Engine** | **FastAPI** + **PyTorch** (FP16) + **sf3d** + **rembg** | **Google Colab** (NVIDIA Tesla T4 GPU) | Reverse-tunneled via **Ngrok** |
| **Public AI Space** | **Gradio Client** (`@gradio/client`) | **Hugging Face Spaces** | `stabilityai/stable-fast-3d` Free Tier |
| **Transactional Email** | **Nodemailer** (SMTP) | **GoDaddy / Secureserver** (Port 465) | Verification OTPs & staff credentials |

---

## 3. Frontend Route & Navigation Architecture (`realityloops`)

### A. Public Discovery & Landing

| Route | File Path | Description & Core Components | Navigation Links |
| :--- | :--- | :--- | :--- |
| **`/`** | `app/page.tsx` | **Main Homepage**: Interactive 3D hero wheel, spotlight preview, Discover Apps marquee, 4 core vertical showcases, Developer SDK/API sections, and FAQ accordion. | `/tryon`, `/forge`, `/furniture`, `/restaurant`, `/admin`, `/details` |
| **`/details/[id]`** | `app/details/[id]/page.tsx` | **WebXR High-Definition Inspector**: 3D orbit controls, environment lighting picker, scale calibration, and direct AR mobile launch. | `/`, `/furniture`, `/tryon` |

### B. Virtual Try-On (VTO)

| Route | File Path | Description & Core Components | Navigation Links |
| :--- | :--- | :--- | :--- |
| **`/tryon`** | `app/tryon/page.tsx` | **Virtual Try-On Hub**: Interactive camera-tracking architectural showcase covering: 1. Wrist & Hand, 2. Foot & Ankle, 3. Face & Head, 4. Full-Body Mesh. | `/`, Live camera showcase modal |
| **`/fashion`** | `app/fashion/page.tsx` | **Legacy Redirect**: Permanent 308 redirect ensuring backward compatibility from old URLs to `/tryon`. | Auto-redirects to `/tryon` |

### C. RealityForge (AI 3D Model Studio)

| Route | File Path | Description & Core Components | Navigation Links |
| :--- | :--- | :--- | :--- |
| **`/forge`** | `app/forge/page.tsx` | **5-Stage Generative 3D Wizard**:<br>1. *Engine Select* (Local Mock, Standard HF, Premium Lite GPU)<br>2. *Photo Upload / Live Camera*<br>3. *Live Terminal Diagnostics*<br>4. *Interactive `<model-viewer>` 3D Preview*<br>5. *Share Experience* | `/forge/library`, `/forge/experience/[id]` |
| **`/forge/library`** | `app/forge/library/page.tsx` | **Community Experience Feed**: Grid of community-generated 3D models with one-tap AR preview and category filtering. | `/forge`, `/forge/experience/[id]` |
| **`/forge/experience/[id]`** | `app/forge/experience/[id]/page.tsx` | **Standalone Experience Viewer**: Dedicated single-model experience page with AR QR Code, direct WebXR launch, and sharing actions. | `/forge`, `/forge/library` |

### D. Spatial Furniture AR

| Route | File Path | Description & Core Components | Navigation Links |
| :--- | :--- | :--- | :--- |
| **`/furniture`** | `app/furniture/page.tsx` | **Spatial Living Showcase**: Furniture catalog, dimensional filtering, room scaling options, and 3D preview cards. | `/fur/[id]`, `/` |
| **`/fur/[id]`** | `app/fur/[id]/page.tsx` | **Single Furniture AR Stager**: Fullscreen room placement viewer with floor-detection AR trigger. | `/furniture` |

### E. Dining 3D & Digital Menus

| Route | File Path | Description & Core Components | Navigation Links |
| :--- | :--- | :--- | :--- |
| **`/restaurant`** | `app/restaurant/page.tsx` | **Dining Portal**: Digital dining capabilities, 3D dish previews, and merchant onboarding CTAs. | `/res/[id]`, `/restaurant/auth/login`, `/restaurant/auth/signup` |
| **`/res/[id]`** | `app/res/[id]/page.tsx` | **Customer Interactive 3D Menu**: Interactive table-side menu for a specific restaurant ID. Browse 3D dishes, view nutrition/allergens, add to cart, and place orders. | `/product/[id]`, Order Confirmation |
| **`/product/[id]`** | `app/product/[id]/page.tsx` | **Dish Deep-Dive**: High-res 3D model, ingredient breakdown, and add-to-cart controls. | `/res/[id]` |
| **`/services/immensive-menu`** | `app/services/immensive-menu/page.tsx` | **Table Kiosk Mode**: Fullscreen touch kiosk mode designed for on-table physical tablets. | Cart / Order submission |

### F. Merchant Operations Dashboard (`/services/*`)

| Route | File Path | Role / Purpose |
| :--- | :--- | :--- |
| **`/services/login`** / **`/restaurantlogin`** | `app/services/login/page.tsx` | Merchant and staff authentication portal |
| **`/services/signup`** / **`/restaurant/auth/signup`** | `app/services/signup/page.tsx` | Restaurant business onboarding |
| **`/restaurant/auth/verify-otp`** | `app/restaurant/auth/verify-otp/page.tsx` | Email verification using 6-digit OTP |
| **`/restaurant/auth/forgot-password`** | `app/restaurant/auth/forgot-password/page.tsx` | Password recovery initiation |
| **`/restaurant/auth/reset-password`** | `app/restaurant/auth/reset-password/page.tsx` | Password update with reset token |
| **`/services/dashboard`** | `app/services/dashboard/page.tsx` | Real-time merchant dashboard summary |
| **`/services/dashboard/products`** | `app/services/dashboard/products/page.tsx` | Menu catalog & 3D model asset manager |
| **`/services/dashboard/products/[id]`** | `app/services/dashboard/products/[id]/page.tsx` | Edit dish pricing, 3D model (`.glb`), allergens |
| **`/services/dashboard/category`** | `app/services/dashboard/category/page.tsx` | Category organization (Appetizers, Mains, Drinks) |
| **`/services/dashboard/orders`** | `app/services/dashboard/orders/page.tsx` | Live POS kitchen board (Pending $\rightarrow$ Preparing $\rightarrow$ Ready $\rightarrow$ Paid) |
| **`/services/dashboard/inventory`** | `app/services/dashboard/inventory/page.tsx` | Ingredient & stock level tracking |
| **`/services/dashboard/analytics`** | `app/services/dashboard/analytics/page.tsx` | Recharts revenue & AR viewer conversion graphs |
| **`/services/dashboard/staff`** | `app/services/dashboard/staff/page.tsx` | Staff account creation (Kitchen & Waiter roles) |
| **`/services/dashboard/supplier`** | `app/services/dashboard/supplier/page.tsx` | Vendor and inventory supplier directories |
| **`/services/dashboard/settings`** | `app/services/dashboard/settings/page.tsx` | Business profile & Table QR Code Generator |

### G. Platform Administration (`/admin/*`)

| Route | File Path | Role / Purpose |
| :--- | :--- | :--- |
| **`/adminlogin`** / **`/admin/login`** | `app/admin/login/page.tsx` | Platform Super-Admin login |
| **`/admin/dashboard`** | `app/admin/dashboard/page.tsx` | System metrics, merchant verification, custom GPU server URL setting |
| **`/admin/restaurant/[id]`** | `app/admin/restaurant/[id]/page.tsx` | Restaurant profile moderation |
| **`/admin/product/[id]`** | `app/admin/product/[id]/page.tsx` | 3D asset inspection and moderation |

---

## 4. Backend API Architecture (`realityloops_backend`)

All backend endpoints are hosted under the base path: **`/api/v1`**.

### A. API Structure & Route Groups

```
realityloops_backend/routes/
├── index.ts                   --> Central router mounting all groups
├── publicRouter.ts            --> /api/v1/public
├── forgeRouter.ts             --> /api/v1/forge
├── restaurant/                --> /api/v1/restaurant
│   ├── authRouter.ts          --> /api/v1/restaurant/auth
│   ├── categoryRouter.ts      --> /api/v1/restaurant/category
│   ├── productRouter.ts       --> /api/v1/restaurant/product
│   ├── staffRouter.ts         --> /api/v1/restaurant/staff
│   └── accountRouter.ts       --> /api/v1/restaurant/profile
├── staff/                     --> /api/v1/staff
│   ├── authRouter.ts          --> /api/v1/staff/auth
│   └── orderRouter.ts         --> /api/v1/staff/orders
├── user/                      --> /api/v1/user
└── admin/                     --> /api/v1/admin
    ├── authRouter.ts          --> /api/v1/admin/auth
    ├── settingsRouter.ts      --> /api/v1/admin/settings
    ├── restaurantRouter.ts    --> /api/v1/admin/restaurant
    └── uploadRouter.ts        --> /api/v1/admin/upload
```

### B. Complete API Endpoint Catalog

#### 1. Public Discovery (`/api/v1/public`)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/public/products` | Public | List active products across all categories |
| `GET` | `/api/v1/public/restaurants` | Public | List verified restaurants with operational status |
| `GET` | `/api/v1/public/furniture/products` | Public | List spatial furniture models with 3D links |
| `GET` | `/api/v1/public/furniture/stores` | Public | List furniture brand storefronts |

#### 2. RealityForge Generative 3D (`/api/v1/forge`)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/forge/generate` | Public / Multipart | Takes `image`, generates 3D model, stores to R2, returns GLB metadata |
| `GET` | `/api/v1/forge/feed` | Public | Community feed of generated 3D AR experiences |
| `GET` | `/api/v1/forge/experience/:id` | Public | Retrieve metadata and 3D asset URL for a specific experience |

#### 3. Restaurant Owner Operations (`/api/v1/restaurant`)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/restaurant/auth/register` | Public | Create restaurant owner account |
| `POST` | `/api/v1/restaurant/auth/verify-otp` | Public | Verify owner email with 6-digit OTP |
| `POST` | `/api/v1/restaurant/auth/login` | Public | Owner login; returns Access & Refresh JWTs |
| `POST` | `/api/v1/restaurant/auth/refresh-token` | Public | Rotate expired access token |
| `GET` | `/api/v1/restaurant/profile` | 🔒 Owner | Get restaurant business profile |
| `PATCH`| `/api/v1/restaurant/profile` | 🔒 Owner | Update restaurant details, address, business hours |
| `POST` | `/api/v1/restaurant/category` | 🔒 Owner | Create menu category |
| `GET` | `/api/v1/restaurant/category` | 🔒 Owner | List menu categories |
| `POST` | `/api/v1/restaurant/product` | 🔒 Owner | Add dish with Cloudflare R2 `.glb` 3D upload |
| `GET` | `/api/v1/restaurant/product` | 🔒 Owner | List restaurant's own dishes |
| `POST` | `/api/v1/restaurant/staff` | 🔒 Owner | Add new Waiter/Kitchen staff account |
| `GET` | `/api/v1/restaurant/staff` | 🔒 Owner | List all active staff accounts |

#### 4. Staff & Order Lifecycle (`/api/v1/staff`)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/staff/auth/login` | Public | Staff login with generated credentials |
| `GET` | `/api/v1/staff/orders` | 🔒 Staff | Live order queue (filters by status & table) |
| `PATCH`| `/api/v1/staff/orders/:id/status` | 🔒 Kitchen/Waiter | Transition status (`PENDING` $\rightarrow$ `PREPARING` $\rightarrow$ `READY` $\rightarrow$ `DELIVERED`) |
| `PATCH`| `/api/v1/staff/orders/:id/payment` | 🔒 Waiter | Record payment and mark order as paid |

#### 5. Platform Admin (`/api/v1/admin`)
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/admin/auth/login` | Public | Platform admin login |
| `GET` | `/api/v1/admin/restaurant` | 🔒 Admin | Platform-wide restaurant directory |
| `GET` | `/api/v1/admin/settings` | 🔒 Admin | Read system configuration |
| `PATCH`| `/api/v1/admin/settings` | 🔒 Admin | Update `custom_gpu_url` (Ngrok GPU endpoint) |
| `POST` | `/api/v1/admin/upload/3d-model` | 🔒 Admin | Direct upload of GLB/USDZ models to Cloudflare R2 |

---

### C. Storage Pipeline (Cloudflare R2)

All 3D assets and product images pass through the **Cloudflare R2 pipeline** (`utils/r2.util.ts`):
1. **Upload:** Multer buffers the multipart file to disk temporarily.
2. **Transfer:** The S3 Client streams the file to the Cloudflare R2 Bucket (`endpoint: https://<account_id>.r2.cloudflarestorage.com`).
3. **Distribution:** Returns a public HTTPS CDN URL (`https://pub-....r2.dev/...`) eliminating all egress bandwidth costs.
4. **Local Fallback:** If R2 environment keys are missing, falls back transparently to `/uploads/` on the local file system.

---

### D. 3-Tier AI 3D Forge Engine

The `POST /api/v1/forge/generate` endpoint supports three distinct execution tiers:

1. **Local Mode (`mode=local`)**:
   - Instant mock compilation with mesh decimation simulation and Draco compression headers for development without GPU overhead.
2. **Standard AI Mode (`mode=standard`)**:
   - Connects to Hugging Face Space `stabilityai/stable-fast-3d` using `@gradio/client`. Ideal for free, zero-setup inference.
3. **Premium Lite Mode (`mode=premium_lite`)**:
   - Queries `SystemSetting` for `custom_gpu_url`.
   - Sends image to private Python FastAPI server (`colab_server.py`) running on Google Colab / dedicated GPU via Ngrok.
   - Executes PyTorch FP16 Turing-compatible Stable Fast 3D inference + `rembg` background isolation.
   - Streams resulting GLB directly to Cloudflare R2.

---

## 5. End-to-End User Journey Flows

```
1. Customer / Diner Journey:
   Homepage (/)
     └─► Click Dining 3D (/restaurant)
           └─► Select Restaurant (/res/:id)
                 └─► Orbit 3D Dish in WebXR
                       └─► Add to Cart & Place Order
                             └─► Live updates on Staff POS

2. 3D Generative Creator Journey:
   Homepage (/)
     └─► Click AI 3D Forge (/forge)
           └─► Capture / Upload Photo
                 └─► Select Generator Tier (Standard / GPU)
                       └─► Watch Real-time Terminal Log Stream
                             └─► Inspect 3D Model in WebXR Viewer
                                   └─► Share AR Link (/forge/experience/:id)

3. Restaurant Onboarding & Menu Curation Journey:
   Homepage (/)
     └─► Click Launch Studio (/restaurant/auth/signup)
           └─► Verify Email with 6-Digit OTP
                 └─► Open Dashboard (/services/dashboard)
                       └─► Add Food Categories (/services/dashboard/category)
                             └─► Upload Dishes with 3D Models (/services/dashboard/products)
                                   └─► Generate Table QR Codes (/services/dashboard/settings)

4. Waiter & Kitchen Order Fulfillment Journey:
   Staff Portal (/services/login)
     └─► Kitchen Live Board (/services/dashboard/orders)
           └─► Mark Order as "Preparing"
                 └─► Mark Order as "Ready"
                       └─► Waiter Delivers to Table & Marks "Delivered"
                             └─► Collect Payment & Mark "Paid" (/api/v1/staff/orders/:id/payment)
```
