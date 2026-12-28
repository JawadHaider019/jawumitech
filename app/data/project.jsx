export const projects = [
  {
    id: 1,
    slug: "riden",
    title: "Riden",
    description:
      "Full-stack ride-hailing platform—combining a customer web booking portal, multi-tier fare calculator, mobile passenger & driver experience, and an RBAC Admin Dispatch & Fleet Management Console.",
    image: "/Projects/riden-studio-1.png",
    isFlatStudio: true,
    gallery: [
      {
        src: "/Projects/riden-studio-1.png",
        angle: "01 / Ecosystem",
        label: "Multi-Device Hero Stage · Web, Booking, Admin Dispatch & Mobile",
      },
      {
        src: "/Projects/riden-studio-2.png",
        angle: "02 / Booking UX",
        label: "Instant Ride Booking & Multi-Tier Fare Engine",
      },
      {
        src: "/Projects/riden-studio-3.png",
        angle: "03 / Admin & Dispatch",
        label: "Driver Verification, Fleet & Dynamic Fare Controls",
      },
      {
        src: "/Projects/riden-studio-4.png",
        angle: "04 / Full Platform",
        label: "Isometric Ride-Hailing Platform Walkthrough",
      },
      {
        src: "/Projects/riden-studio-5.jpg",
        angle: "05 / Mobile UI Kit",
        label: "Passenger Ride Flow, Riden Cash Wallet & Live Map",
      },
      {
        src: "/Projects/riden-studio-6.jpg",
        angle: "06 / Mobile App",
        label: "Ride Sharing Mobile App · GPS, Fare Engine & Safety",
      },
    ],
    category: "Ride-Hailing · Web, Mobile & Admin",
    client: "Riden Mobility",
    year: "2026",
    challenge: [
      "Passenger Booking & Fare Transparency: Riders needed instant pickup/dropoff selection, multi-stop routing, and upfront per-km pricing across Economy, Comfort, Sedan, Premium Sedan, SUV, and Premium SUV tiers",
      "Real-Time Driver Matching & Mobile UX: Delivering sub-second driver discovery radar, live map tracking, and streamlined mobile booking across web and app surfaces",
      "Fleet, Driver & Compliance Operations: Super Admins needed structured onboarding workflows to review driver applications, approve/suspend accounts, inspect vehicle documents, and manage seat capacities",
      "Financial, Commission & Support Controls: Operating a two-sided mobility marketplace required configurable base/per-km fares, commission splits, promo codes, driver payouts, and PDF/Excel reporting",
    ],
    solution: [
      "Web Booking & Marketing Platform: Built a React 19 + Tailwind CSS + Framer Motion web application with Google Maps / OpenStreetMap live route booking, multi-stop support, and transparent 6-tier vehicle selection",
      "Mobile Passenger & Driver Experience: Engineered responsive mobile booking flows, Riden Cash wallet, SOS safety toolkit, and live radar driver-matching screens with real-time GPS & WebSocket ride transitions",
      "Admin Dispatch & Fleet Console: Architected a Vite 6 + React 19 + Tailwind CSS v4 Admin Portal with RBAC (ProtectedRoute), Booking Management, Driver Verification, Passenger CRM, and Fleet Vehicle Registry",
      "Backend, Infrastructure & Exports: Powered by Node.js / REST APIs, PostgreSQL relational ledger, Redis real-time pub/sub, Nginx reverse proxy & SSL termination, Recharts analytics, and one-click jsPDF / XLSX exports",
    ],
    results: [
      "Unified passenger web booking, mobile ride-matching experience, and Super Admin dispatch operations under one cohesive architecture",
      "Automated driver verification, vehicle tiering, and per-km / night / peak fare calculations across 6 ride categories and service zones",
      "Enabled instant financial and operational reporting with built-in PDF (jsPDF) and Excel (XLSX) exports alongside driver payout ledgers",
      "Streamlined two-sided marketplace operations with integrated Riden Cash wallet, promo codes, reviews, and support ticket workflows",
    ],
    technologies: [
      "React 19",
      "Vite 6",
      "Tailwind CSS v4",
      "React Router v7",
      "Framer Motion",
      "Google Maps & OpenStreetMap",
      "PostgreSQL",
      "Nginx",
      "Redis & WebSockets",
      "Node.js REST API",
      "Recharts",
      "jsPDF & XLSX",
      "Axios",
    ],
    features: [
      "Web Ride Booking Portal: Multi-stop pickup/dropoff, live map route telemetry & 6 vehicle tiers (Economy, Comfort, Sedan, Premium Sedan, SUV, Premium SUV)",
      "Mobile Passenger & Driver App: Live GPS driver radar, ETA tracking, ride state transitions, Riden Cash in-app wallet & SOS safety toolkit",
      "Booking & Dispatch Pipeline: Real-time Ongoing, Requested, Accepted, Arrived, Completed & Cancelled trip management with driver assignment",
      "Driver Onboarding & Verification: Approval/suspension queues, document review, driver profiles & live availability tracking",
      "Fleet & Vehicle Registry: Vehicle inspection status, license plates, seat capacities & category mapping across active fleets",
      "Dynamic Fare & Surge Engine: Day-by-day base fare, per-km rates, waiting charges, night surcharges & peak-hour pricing per service area",
      "Commission, Payouts & Promos: Configurable percentage/fixed platform commissions, instant driver payout requests & promotional discount codes",
      "Support, Reviews & CMS: Two-sided driver/passenger complaint tickets, ratings moderation, push notifications & CMS management",
      "RBAC & Operational Exports: Role-based module permissions, Recharts KPI analytics & one-click PDF (jsPDF) / Excel (XLSX) reports",
    ],
  },
  {
    id: 2,
    slug: "naturablissorganics",
    title: "Natura Bliss",
    description:
      "Omnichannel organic skincare & cold-pressed oils ecosystem—combining a high-converting PWA e-commerce storefront, nationwide COD checkout, and an integrated custom POS & inventory system.",
    image: "/Projects/naturabliss-studio-1.png",
    isFlatStudio: true,
    gallery: [
      {
        src: "/Projects/naturabliss-studio-1.png",
        angle: "01 / Ecosystem",
        label: "Multi-Device Hero Stage · Web, POS, Orders & Mobile PWA",
      },
      {
        src: "/Projects/naturabliss-studio-2.png",
        angle: "02 / Skin Care UX",
        label: "Gluta Brightening & Skin Care Product Experience",
      },
      {
        src: "/Projects/naturabliss-studio-3.png",
        angle: "03 / Admin & CMS",
        label: "Admin Orders Management & SEO-Friendly Blogs CMS",
      },
      {
        src: "/Projects/naturabliss-studio-4.png",
        angle: "04 / Full Platform",
        label: "Isometric Omnichannel System · Web, Admin, CMS & POS",
      },
      {
        src: "/Projects/naturabliss-studio-5.png",
        angle: "05 / POS & Stock",
        label: "Counter POS Billing & Real-Time SKU Inventory",
      },
      {
        src: "/Projects/naturabliss-studio-6.png",
        angle: "06 / Omnichannel",
        label: "Catalog, Inventory & Mobile PWA Sync",
      },
    ],
    liveLink: "https://naturabliss.pk",
    category: "E-Commerce · PWA & POS",
    client: "Natura Bliss",
    year: "2026",
    challenge: [
      "Storefront & Discovery: Manual order taking via WhatsApp and Instagram DMs caused fulfillment bottlenecks, while growing skincare and haircare lines needed fast concern-based discovery, pack/variant pricing, and mobile PWA speed",
      "Admin & SEO Operations: Managing COD order verification, packing/shipping statuses, coupons, and SEO-optimized educational articles required a unified Admin Console instead of fragmented spreadsheets",
      "In-Store POS & Offline Reliability: Counter billing needed instant USB barcode scanning and receipt printing that never stalls when internet drops, while still syncing stock and sales to remote cloud databases",
      "Inventory & Financial Control: Disconnected online orders and physical counter sales risked overselling, missed low-stock/expiry alerts, and lacked role-based staff permissions or daily cash-closing audits",
    ],
    solution: [
      "PWA Storefront & Technical SEO: Engineered a React 18 + Vite + Tailwind CSS storefront with GSAP/Framer Motion transitions, static prerendering, dynamic sitemap/llms.txt/ai-catalog.json, pack variant selectors, COD checkout, and WhatsApp order fallback",
      "Admin Console & SEO Blog CMS: Built a React 19 + Express 5 + MongoDB + Cloudinary Admin Portal featuring live Order Management (Pending Verification -> Delivered, advance receipt checks), Coupon & Banner controls, and a Gutenberg-style SEO Blog CMS with SERP preview and quality checklist",
      "Offline-First Desktop POS (Electron + SQLite): Architected a TypeScript + Electron 35 desktop POS backed by local SQLite (WAL mode) with keyboard-driven billing (F2 barcode scan, F4 hold cart, F9 sale & receipt print) and an asynchronous PostgreSQL/MongoDB sync queue",
      "Inventory, RBAC & Accounting Suite: Implemented SKU/barcode label generation (jsbarcode), stock ledgers, low-stock & expiry alerts, purchase orders, customer CRM, returns, expenses, daily cash closings, and automated SQLite VACUUM/JSON backups across Owner, Manager, Cashier, and Inventory roles",
    ],
    results: [
      "Unified 3 production surfaces—Customer PWA Storefront, Web Admin & SEO CMS, and Offline-First Electron POS—under one cohesive omnichannel architecture",
      "Eliminated manual DM order entry with structured COD verification, status pipelines, and direct WhatsApp order routing",
      "Guaranteed zero counter downtime at retail checkout via local SQLite WAL persistence with automatic cloud sync and local snapshot backups",
      "Empowered organic growth with a built-in SEO Blog CMS, static HTML prerendering, Clarity/Meta Pixel analytics, and AI-crawler feeds",
    ],
    technologies: [
      "React 18 & 19",
      "TypeScript",
      "Electron 35",
      "Node.js",
      "Express 5",
      "MongoDB",
      "SQLite (WAL)",
      "PostgreSQL Sync",
      "Tailwind CSS",
      "Cloudinary",
    ],
    features: [
      "PWA Storefront: Concern & category filtering, pack/variant pricing, COD checkout, WhatsApp ordering & static SEO prerendering",
      "Admin Order Management: Live status pipeline (Pending Verification, Order Placed, Packing, Shipped, Delivered) & receipt verification",
      "SEO Blog & Content CMS: Gutenberg-style block editor, slug/permalink builder, Google SERP preview & SEO quality checklist",
      "Desktop POS Terminal: Offline-first Electron billing with F2 USB barcode scanning, F4 cart hold & thermal receipt printing",
      "Real-Time Inventory & Barcode Labels: SKU stock ledger, low-stock & expiry alerts, reorder thresholds, purchase orders & jsbarcode labels",
      "RBAC, CRM & Cash Closing: Owner/Manager/Cashier/Inventory permissions, customer ledger, returns, expenses & automated SQLite backups",
    ],
    testimonial: {
      quote:
        "The new website has completely transformed how we sell our products. No more taking orders manually on Instagram  everything is automated and our customers love the seamless shopping experience.",
      author: "Muhammad Noman",
      position: "Founder, Natura Bliss",
      image: "/clients/noman.jpeg",
      rating: 5,
    },
  },


  // {
  //   id: 4,
  //   slug: "sz-naturals",
  //   title: "SZ Naturals",
  //   description:
  //     "An e-commerce platform for herbal hair care products featuring ancient Ayurvedic ingredients, brand storytelling, and customer reviews.",
  //   image: "/Projects/sznaturals.webp",
  //   liveLink: "https://sznaturals.com",
  //   category: "E-commerce",
  //   client: "SZ Naturals",
  //   year: "2026",
  //   challenge: [
  //     "Manual order handling through WhatsApp was chaotic and difficult to manage",
  //     "Outdated website design not reflecting ancient herbal wisdom brand identity",
  //     "Poor product presentation making it hard for customers to browse herbal oils and shampoos",
  //     "Needed to educate customers about Ayurvedic ingredients (Amla, Shikakai, Bhringraj) benefits",
  //   ],
  //   solution: [
  //     "Built custom e-commerce platform with automated ordering replacing manual WhatsApp orders",
  //     "Designed modern website reflecting ancient herbal wisdom with clean, natural aesthetic",
  //     "Created intuitive product categories with Recently Added and Customers Favorites sections",
  //     "Integrated educational content about herbal ingredients and their time-tested benefits",
  //   ],
  //   results: [
  //     "Launched automated e-commerce platform eliminating manual WhatsApp order handling",
  //     "Showcased 100% natural ingredients with clear chemical-free messaging",
  //     "Streamlined operations with custom admin panel for product and content management",
  //     "Built customer trust through authentic reviews and herbal heritage storytelling",
  //   ],
  //   technologies: ["React", "Node.js", "Express", "Tailwind CSS", "MongoDB"],
  //   features: [
  //     "Custom admin panel for product and order management",
  //     "Automated ordering system replacing manual WhatsApp order handling",
  //     "Product catalog with Recently Added and Customers Favorites sections",
  //     "Customer review system with WhatsApp integration for social proof",
  //     "Six pillars showcase (Pure Ingredients, Handmade with Care, Eco-Friendly)",
  //     "Mobile-responsive design for all devices",
  //     "Fast page loading with optimized product images",
  //     "SEO-optimized content structure for better search rankings",
  //     "Newsletter subscription for updates and offers",
  //   ],
  //   testimonial: {
  //     quote:
  //       "We were overwhelmed managing WhatsApp orders manually. Now customers order directly on the website and we save hours every day. The platform perfectly reflects our herbal heritage.",
  //     author: "Muhammad Sheraz",
  //     position: "Owner, SZ Naturals",
  //     image: "/clients/unknow.jpg",
  //     rating: 5,
  //   },
  {
    id: 3,
    slug: "pethorizon",
    title: "PetHorizon",
    description:
      "Launched cross-platform pet care & family coordination mobile app—featuring pet health profiles, 1-tap care logs, vaccine & feeding alarms, expense tracking, and a companion brand website.",
    image: "/Projects/pethorizon-studio-1.png",
    isFlatStudio: true,
    gallery: [
      {
        src: "/Projects/pethorizon-studio-1.png",
        angle: "01 / Ecosystem",
        label: "Multi-Device Hero Stage · Brand Website & Mobile App",
      },
      {
        src: "/Projects/pethorizon-studio-2.png",
        angle: "02 / Mobile + Web",
        label: "Daily Care Tracking & Family Coordination",
      },
      {
        src: "/Projects/pethorizon-studio-3.png",
        angle: "03 / Core App Flows",
        label: "Smart Pet Profiles, Family Sync & Expense Tracker",
      },
      {
        src: "/Projects/pethorizon-studio-4.png",
        angle: "04 / Full App Grid",
        label: "Isometric Mobile App & Brand Showcase",
      },
      {
        src: "/Projects/pethorizon-studio-5.png",
        angle: "05 / App Screens",
        label: "5-Screen Mobile Cascade · Home, Schedule & Family",
      },
      {
        src: "/Projects/pethorizon-studio-6.png",
        angle: "06 / UI System",
        label: "PetHorizon Mobile App UI Kit & Care Modules",
      },
    ],
    category: "Mobile App & Brand Website",
    client: "PetHorizon",
    year: "2026",
    challenge: [
      "Pet owners juggled fragmented notes, missed vaccine reminders, and uncoordinated feeding/walk schedules across family members",
      "No unified mobile platform combined daily care logging, medical alerts, pet expense tracking, and memory journals",
      "Needed a fast, intuitive iOS & Android mobile experience paired with a clean brand & App Store/Google Play showcase site",
      "Required role-based household sharing so multiple family members stay synced in real time",
    ],
    solution: [
      "Engineered a cross-platform mobile application with 1-tap Quick Actions (Food, Walk, Meds, Grooming) and live daily schedules",
      "Built multi-pet profiles tracking species, weight, breed insights, and automated vaccine/medication reminders",
      "Integrated household family-sharing permissions, pet expense analytics, and a stylized memory journal",
      "Built the companion React 19 + TypeScript + Tailwind CSS v4 brand website for App Store & Google Play distribution",
    ],
    results: [
      "Launched production mobile app for pet owners with unified health, schedule, family, and expense workflows",
      "Streamlined daily pet care into 1-tap Quick Actions and automated vaccine/feeding notifications",
      "Enabled real-time multi-member household coordination through shared pet profiles",
      "Delivered cohesive forest-emerald & amber brand experience across the mobile app and pethorizon.app",
    ],
    technologies: [
      "React Native",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Node.js",
      "PostgreSQL",
      "Vite",
    ],
    features: [
      "Multi-pet profiles with species, weight, age, and breed insights",
      "1-tap Quick Actions for Food, Walk, Meds, and Grooming logs",
      "Today's Schedule with Done/Skip reminders for vaccines & meals",
      "Household Family Sharing with synced activity feeds & task assignment",
      "Pet Expense Tracker for monthly food, vet, and care budgets",
      "Memory Journal for milestones and photos",
      "Companion brand website (pethorizon.app) for App Store & Google Play distribution",
    ],
    testimonial: {
      quote:
        "PetHorizon brings every feeding schedule, vaccine alert, and family update into one clean mobile experience—owners immediately understand how to use it in seconds.",
      author: "PetHorizon Team",
      position: "Product Team, PetHorizon",
      image: "/clients/unknow.jpg",
      rating: 5,
    },
  },
  {
    id: 4,
    slug: "pulseshift",
    title: "PulseShift",
    description:
      "Enterprise workforce & geofence attendance ERP (Web Portal + Mobile App)—combining GPS work-site boundaries, shift scheduling, leave & WFH approvals, real-time department compliance analytics, and mobile GPS check-in.",
    image: "/Projects/pulseshift-studio-1.png",
    isFlatStudio: true,
    gallery: [
      {
        src: "/Projects/pulseshift-studio-1.png",
        angle: "01 / Control Plane",
        label: "Multi-Device Hero Stage · Web Portal, Geofences & Mobile App",
      },
      {
        src: "/Projects/pulseshift-studio-2.png",
        angle: "02 / Telemetry",
        label: "Real-Time Attendance & Department Compliance Control",
      },
      {
        src: "/Projects/pulseshift-studio-3.png",
        angle: "03 / HR & Shifts",
        label: "Shift Scheduling, Leave Workflows & Push Alerts Broadcast",
      },
      {
        src: "/Projects/pulseshift-studio-4.png",
        angle: "04 / Full ERP",
        label: "Isometric Enterprise Workforce Platform Walkthrough",
      },
      {
        src: "/Projects/pulseshift-studio-5.png",
        angle: "05 / Mobile App",
        label: "5-Screen Employee App · GPS Check-In, Shifts & Leaves",
      },
      {
        src: "/Projects/pulseshift-studio-6.png",
        angle: "06 / Mobile UI Kit",
        label: "PulseShift Mobile App · Geofence & Attendance System",
      },
    ],
    category: "Enterprise HR & Geofence ERP · Web & Mobile",
    client: "PulseShift Enterprise",
    year: "2026",
    challenge: [
      "Multi-site organizations struggled with buddy-punching, unverified remote check-ins, and fragmented attendance spreadsheets",
      "HR teams lacked real-time visibility into department-level attendance compliance against target thresholds",
      "Managing rotating shifts, paid leave quotas, and out-of-bounds check-in alerts across field and office teams caused manual overhead",
      "Employees needed a fast iOS & Android mobile app to clock in inside GPS boundaries, view shifts, and submit leave/WFH requests",
    ],
    solution: [
      "Web Control Plane: Architected a Laravel 12 + Sanctum REST backend paired with a React 19, TypeScript, Redux Toolkit, and Tailwind CSS v4 Admin Portal",
      "Mobile Employee & Supervisor App: Built a cross-platform mobile experience with 1-tap GPS geofence check-in/out, live worked-hours telemetry, and shift schedules",
      "Geofencing & Compliance Engine: Engineered interactive Leaflet GPS work-site zones with meter-radius thresholds, out-of-bounds alerts, and department compliance scoring",
      "Operations, Leaves & Reporting: Integrated 1-click Leave/WFH approvals, grace-period & overtime policies, custom push alert broadcasts, audit logs, and PDF/HTML exports",
    ],
    results: [
      "Unified employee directory, GPS geofencing, shift scheduling, mobile check-in, and leave approvals in one cohesive platform",
      "Eliminated manual attendance reconciliation with automated department compliance scoring and live GPS-verified check-in streams",
      "Empowered HR leads to manage multi-site boundaries, grace limits, and targeted push notifications from one console",
      "Delivered a Sky-Blue enterprise experience synchronized seamlessly across desktop web portals and employee mobile apps",
    ],
    technologies: [
      "React 19",
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS v4",
      "Laravel 12",
      "Sanctum Auth",
      "Leaflet Maps",
      "PostgreSQL / SQLite",
    ],
    features: [
      "Web Control Panel: Real-time KPI cards (Registered, On Duty, Absent, Late, Active Sites), department status breakdown & 80% compliance bars",
      "Web GPS Work Sites (Geofencing): Interactive Leaflet map zones with custom lat/lng coordinates, meter-radius limits & employee site assignment",
      "Web Employee Directory & Performance: Paginated staff CRM, employee codes, shift mapping, department filters & performance history modals",
      "Web Shift & Rotation Management: Multi-shift schedules, working days, validity ranges, grace periods & overtime policy controls",
      "Web Leave, Push Alerts & Audit Suite: 1-click Leave/WFH approvals, monthly paid leave quotas, targeted push broadcasts, audit logs & PDF/HTML exports",
      "Mobile GPS Geofence Check-In: Live radius map overlay showing verified office/site boundary, GPS accuracy & 1-tap Clock In / Clock Out",
      "Mobile Shift & Attendance Logs: Employee shift rotation calendar, daily check-in/out history, worked hours & compliance streak tracking",
      "Mobile Leave, WFH & Alerts: Submit Annual/Medical/WFH requests, check paid leave balance, receive geofence/policy push alerts & download timesheets",
    ],
    testimonial: {
      quote:
        "PulseShift gave our HR and operations leads instant visibility across every office and field site. Compliance tracking and leave approvals now take minutes instead of hours.",
      author: "PulseShift Ops Team",
      position: "Head of People Operations",
      image: "/clients/unknow.jpg",
      rating: 5,
    },
  },
];

// Helper functions
export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjects() {
  return projects;
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug);
}

export function getRelatedProjects(currentSlug, limit = 3) {
  return projects
    .filter((project) => project.slug !== currentSlug)
    .slice(0, limit);
}
