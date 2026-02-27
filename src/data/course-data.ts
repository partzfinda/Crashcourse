export interface ChecklistItem {
  id: string;
  text: string;
  type: "item" | "table-row" | "term" | "resource" | "code" | "command";
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CodeBlock {
  language: string;
  code: string;
  annotation?: string;
}

export interface ResourceCard {
  id: string;
  title: string;
  url: string;
  platform: string;
  duration: string;
  thumbnail?: string;
}

export interface ContentSection {
  id: string;
  title: string;
  description?: string;
  items: ChecklistItem[];
  table?: TableData;
  codeBlock?: CodeBlock;
  resources?: ResourceCard[];
  subsections?: ContentSection[];
}

export interface DayModule {
  day: number;
  title: string;
  subtitle: string;
  icon: string;
  sections: ContentSection[];
}

export const courseData: DayModule[] = [
  {
    day: 1,
    title: "Understand YOUR Platform's Architecture",
    subtitle: "Learn what S.pareLink is built with and how it all connects",
    icon: "🏗️",
    sections: [
      {
        id: "d1-mindset",
        title: "The Mindset Shift",
        description:
          "A CTO doesn't need to write code. A CTO needs to understand, decide, and lead.",
        items: [
          {
            id: "d1-m1",
            text: "Understand what the code does (architecture)",
            type: "item",
          },
          {
            id: "d1-m2",
            text: "Know what's possible (technology choices)",
            type: "item",
          },
          {
            id: "d1-m3",
            text: "Make decisions on build vs. buy, priorities, and trade-offs",
            type: "item",
          },
          {
            id: "d1-m4",
            text: "Communicate with developers in their language",
            type: "item",
          },
          {
            id: "d1-m5",
            text: "Evaluate if work is done correctly and on time",
            type: "item",
          },
        ],
      },
      {
        id: "d1-stack",
        title: "What S.pareLink is Built With",
        description: "The technology stack powering your platform",
        table: {
          headers: ["Layer", "Technology", "What It Does", "Analogy"],
          rows: [
            [
              "Frontend (Mobile)",
              "Flutter + Dart",
              "The apps users see and touch",
              "The shopfront",
            ],
            [
              "Frontend (Web)",
              "Next.js + React + TypeScript",
              "Shop dashboard website",
              "The office computer",
            ],
            [
              "Backend",
              "Supabase (PostgreSQL + Auth + Storage)",
              "Stores all data, handles login, stores photos",
              "The warehouse + security guard",
            ],
            [
              "Real-time",
              "Supabase Realtime",
              "Live updates (new quotes, messages)",
              "WhatsApp-style instant delivery",
            ],
            [
              "Hosting",
              "Vercel (web), App Store/Play Store (mobile)",
              "Where the apps live on the internet",
              "The building's address",
            ],
          ],
        },
        items: [
          {
            id: "d1-s1",
            text: "Frontend (Mobile): Flutter + Dart — The shopfront",
            type: "table-row",
          },
          {
            id: "d1-s2",
            text: "Frontend (Web): Next.js + React + TypeScript — The office computer",
            type: "table-row",
          },
          {
            id: "d1-s3",
            text: "Backend: Supabase (PostgreSQL + Auth + Storage) — The warehouse",
            type: "table-row",
          },
          {
            id: "d1-s4",
            text: "Real-time: Supabase Realtime — WhatsApp-style delivery",
            type: "table-row",
          },
          {
            id: "d1-s5",
            text: "Hosting: Vercel, App Store, Play Store — The building's address",
            type: "table-row",
          },
        ],
      },
      {
        id: "d1-terms",
        title: "Key Terms You Must Know",
        description: "Essential vocabulary for every CTO conversation",
        items: [
          {
            id: "d1-t1",
            text: "API — A menu that lets different apps order data from the database",
            type: "term",
          },
          {
            id: "d1-t2",
            text: "Database — A giant spreadsheet that stores everything",
            type: "term",
          },
          {
            id: "d1-t3",
            text: "Authentication (Auth) — The login/signup system",
            type: "term",
          },
          {
            id: "d1-t4",
            text: "RPC (Remote Procedure Call) — A custom function on the server",
            type: "term",
          },
          {
            id: "d1-t5",
            text: "Route / Routing — Which screen shows when you tap a button",
            type: "term",
          },
          {
            id: "d1-t6",
            text: "State Management — How the app remembers things while you use it",
            type: "term",
          },
          {
            id: "d1-t7",
            text: "Repository / Repo — The folder where ALL the code lives",
            type: "term",
          },
          {
            id: "d1-t8",
            text: "Commit — A saved snapshot of code changes",
            type: "term",
          },
          {
            id: "d1-t9",
            text: "Push — Uploading your commits to GitHub",
            type: "term",
          },
          {
            id: "d1-t10",
            text: "Branch — A copy of code to experiment without breaking main",
            type: "term",
          },
          {
            id: "d1-t11",
            text: "Deploy — Publishing the app so real users can use it",
            type: "term",
          },
          {
            id: "d1-t12",
            text: "Widget — A building block of the UI (Flutter term)",
            type: "term",
          },
        ],
      },
      {
        id: "d1-structure",
        title: "Your Platform's Three Apps",
        description: "Understanding the codebase structure",
        codeBlock: {
          language: "text",
          code: `sparelink-flutter/
├── client_app_flutter/     ← Client mobile app (Flutter)
│   ├── lib/
│   │   ├── core/           ← Theme, router, constants
│   │   ├── features/       ← Each screen grouped by feature
│   │   │   ├── vehicles/   ← Add/view vehicles
│   │   │   ├── parts/      ← Find and request parts
│   │   │   ├── find/       ← Find mechanic/shop hub
│   │   │   └── ...
│   │   └── shared/         ← Reusable widgets, models
│   └── pubspec.yaml        ← Dependencies list
│
├── lib/                    ← Mechanic app (Flutter)
│   ├── features/
│   │   ├── workshop/       ← Vehicle intake, job management
│   │   ├── requests/       ← Part requesting wizard
│   │   ├── chat/           ← Messaging with shops
│   │   └── ...
│   └── shared/             ← Shared models, services
│
├── shop-dashboard/         ← Shop owner web dashboard (Next.js)
│   ├── src/app/            ← Pages and components
│   └── package.json        ← Dependencies list
│
└── client_app/             ← Client web dashboard (Next.js)`,
          annotation:
            "This is the folder structure of the S.pareLink codebase — three apps in one repository",
        },
        items: [
          {
            id: "d1-str1",
            text: "Understand: client_app_flutter/ is the Client mobile app",
            type: "item",
          },
          {
            id: "d1-str2",
            text: "Understand: lib/ is the Mechanic app",
            type: "item",
          },
          {
            id: "d1-str3",
            text: "Understand: shop-dashboard/ is the Shop owner web dashboard",
            type: "item",
          },
          {
            id: "d1-str4",
            text: "Understand: client_app/ is the Client web dashboard",
            type: "item",
          },
        ],
      },
      {
        id: "d1-tables",
        title: "Database Tables You Should Know",
        description: "The core data structure powering S.pareLink",
        table: {
          headers: ["Table", "What It Stores"],
          rows: [
            ["profiles", "User accounts (name, phone, suburb, role)"],
            ["client_vehicles", "Cars owned by clients"],
            ["shops", "Registered spare parts shops"],
            [
              "part_requests",
              'A mechanic/client asking "I need this part"',
            ],
            ["request_items", "Individual parts within a request"],
            ["request_chats", "Chat rooms between requesters and shops"],
            ["chat_messages", "Individual messages in those chats"],
            ["notifications", "Push notification records"],
            ["orders", "Confirmed purchases (after quote accepted)"],
            ["quotes", "Price offers from shops"],
          ],
        },
        items: [
          {
            id: "d1-db1",
            text: "profiles — User accounts",
            type: "table-row",
          },
          {
            id: "d1-db2",
            text: "client_vehicles — Cars owned by clients",
            type: "table-row",
          },
          { id: "d1-db3", text: "shops — Registered spare parts shops", type: "table-row" },
          {
            id: "d1-db4",
            text: "part_requests — Part requests from mechanics/clients",
            type: "table-row",
          },
          {
            id: "d1-db5",
            text: "request_items — Individual parts in a request",
            type: "table-row",
          },
          {
            id: "d1-db6",
            text: "request_chats — Chat rooms between requesters and shops",
            type: "table-row",
          },
          {
            id: "d1-db7",
            text: "chat_messages — Individual chat messages",
            type: "table-row",
          },
          {
            id: "d1-db8",
            text: "notifications — Push notification records",
            type: "table-row",
          },
          {
            id: "d1-db9",
            text: "orders — Confirmed purchases",
            type: "table-row",
          },
          {
            id: "d1-db10",
            text: "quotes — Price offers from shops",
            type: "table-row",
          },
        ],
      },
    ],
  },
  {
    day: 2,
    title: "Learn the Language of Mobile Apps",
    subtitle: "Flutter & Dart fundamentals — the 20% that covers 80%",
    icon: "📱",
    sections: [
      {
        id: "d2-flutter",
        title: "Flutter / Dart — The 20% That Covers 80%",
        description:
          "You don't need to write Dart, but you need to read it at a basic level",
        codeBlock: {
          language: "dart",
          code: `// This is a "widget" — a piece of UI
class AddVehicleScreen extends StatefulWidget {
  // "State" = data that changes (form inputs, loading spinners)
}

// This builds the actual screen
Widget build(BuildContext context) {
  return Scaffold(           // = a page template
    appBar: AppBar(...),     // = the top bar
    body: Column(            // = stack things vertically
      children: [
        TextField(...),      // = a text input
        ElevatedButton(...), // = a button
      ],
    ),
  );
}`,
          annotation:
            "A Flutter widget is a building block of the UI — every screen is built from composing widgets together",
        },
        items: [
          {
            id: "d2-f1",
            text: "StatelessWidget — doesn't change (a logo, a label)",
            type: "term",
          },
          {
            id: "d2-f2",
            text: 'StatefulWidget — changes based on user interaction (a form, a list)',
            type: "term",
          },
          {
            id: "d2-f3",
            text: 'setState() — "Hey Flutter, something changed, redraw the screen"',
            type: "term",
          },
          {
            id: "d2-f4",
            text: 'async/await — "Do this, but wait for the result"',
            type: "term",
          },
          {
            id: "d2-f5",
            text: "Scaffold — A page template widget",
            type: "term",
          },
          {
            id: "d2-f6",
            text: "Column/Row — Stack things vertically/horizontally",
            type: "term",
          },
        ],
      },
      {
        id: "d2-meetings",
        title: "What to Say in Meetings",
        description: "Speak like a CTO, not a confused founder",
        items: [
          {
            id: "d2-mt1",
            text: 'Instead of "Make the thing work" → say "The AddVehicleScreen needs to call VehicleService.addVehicle() and navigate to /vehicles on success"',
            type: "item",
          },
          {
            id: "d2-mt2",
            text: 'Instead of "The app is slow" → say "Are we making too many database calls on this screen? Can we batch the queries?"',
            type: "item",
          },
          {
            id: "d2-mt3",
            text: 'Instead of "Add a dropdown" → say "Use the showDropdownModal widget we already have in shared/widgets/"',
            type: "item",
          },
        ],
      },
    ],
  },
  {
    day: 3,
    title: "Understand the Backend (Supabase)",
    subtitle: "Your entire backend in one place — database, auth, storage, real-time",
    icon: "🗄️",
    sections: [
      {
        id: "d3-supabase",
        title: "Supabase = Your Entire Backend in One Place",
        description: "Understanding every service Supabase provides for S.pareLink",
        table: {
          headers: ["Supabase Feature", "What It Does", "How We Use It"],
          rows: [
            [
              "Database (PostgreSQL)",
              "Stores all data in tables",
              "profiles, part_requests, shops, etc.",
            ],
            [
              "Auth",
              "Login/signup with email, phone, social",
              "OTP email verification",
            ],
            [
              "Storage",
              "File uploads (photos)",
              "Vehicle photos, profile pictures",
            ],
            [
              "Realtime",
              "Live data updates",
              "Chat messages, new quote notifications",
            ],
            [
              "Edge Functions",
              "Custom server-side code",
              "Complex business logic",
            ],
            [
              "RPC Functions",
              "Stored database procedures",
              "get_matched_shops(), submit_client_intake()",
            ],
            [
              "Row Level Security (RLS)",
              "Data access rules",
              '"Users can only see their own vehicles"',
            ],
          ],
        },
        items: [
          {
            id: "d3-s1",
            text: "Database (PostgreSQL) — Stores all data in tables",
            type: "table-row",
          },
          {
            id: "d3-s2",
            text: "Auth — Login/signup with email, phone, social",
            type: "table-row",
          },
          {
            id: "d3-s3",
            text: "Storage — File uploads (vehicle photos, profile pictures)",
            type: "table-row",
          },
          {
            id: "d3-s4",
            text: "Realtime — Live data updates for chat and notifications",
            type: "table-row",
          },
          {
            id: "d3-s5",
            text: "Edge Functions — Custom server-side code",
            type: "table-row",
          },
          {
            id: "d3-s6",
            text: "RPC Functions — Stored database procedures",
            type: "table-row",
          },
          {
            id: "d3-s7",
            text: "Row Level Security (RLS) — Data access rules",
            type: "table-row",
          },
        ],
      },
      {
        id: "d3-questions",
        title: "Key CTO Questions to Ask About Backend",
        description: "The questions that show you know what matters",
        items: [
          {
            id: "d3-q1",
            text: '"Do we have RLS policies on all tables?" (Security)',
            type: "item",
          },
          {
            id: "d3-q2",
            text: '"Are we indexing the columns we query frequently?" (Speed)',
            type: "item",
          },
          {
            id: "d3-q3",
            text: '"What happens if Supabase goes down?" (Reliability)',
            type: "item",
          },
          {
            id: "d3-q4",
            text: "\"How much are we paying per month and what's our usage?\" (Cost)",
            type: "item",
          },
          {
            id: "d3-q5",
            text: '"Are we storing sensitive data encrypted?" (Compliance)',
            type: "item",
          },
        ],
      },
    ],
  },
  {
    day: 4,
    title: "Learn Web Tech Basics (Shop Dashboard)",
    subtitle: "Next.js, React, TypeScript — what matters for the web",
    icon: "🌐",
    sections: [
      {
        id: "d4-web",
        title: "Next.js / React / TypeScript — What Matters",
        description: "The web technology stack explained simply",
        items: [
          {
            id: "d4-w1",
            text: "React — Library for building web interfaces using components (like Flutter widgets)",
            type: "term",
          },
          {
            id: "d4-w2",
            text: "Next.js — Framework on TOP of React that adds routing, server rendering, SEO",
            type: "term",
          },
          {
            id: "d4-w3",
            text: "TypeScript — JavaScript with type safety (catches errors before they happen)",
            type: "term",
          },
          {
            id: "d4-w4",
            text: "Component — A reusable piece of UI (a button, a table, a form)",
            type: "term",
          },
          {
            id: "d4-w5",
            text: "Props — Data you pass INTO a component (like function arguments)",
            type: "term",
          },
          {
            id: "d4-w6",
            text: "Hook — A way to add behavior to components (useState, useEffect)",
            type: "term",
          },
        ],
      },
      {
        id: "d4-component",
        title: "What a Component Looks Like",
        description: "React components are the web equivalent of Flutter widgets",
        codeBlock: {
          language: "tsx",
          code: `// This is a React component (the web equivalent of a Flutter widget)
export function ShopCard({ name, suburb, rating }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{suburb}</p>
      <span>⭐ {rating}</span>
    </div>
  );
}`,
          annotation:
            "A React component receives props (data) and returns JSX (HTML-like syntax) to define the UI",
        },
        items: [
          {
            id: "d4-c1",
            text: "Understand: Components receive props and return JSX",
            type: "item",
          },
          {
            id: "d4-c2",
            text: "Understand: JSX looks like HTML but lives inside JavaScript",
            type: "item",
          },
          {
            id: "d4-c3",
            text: "Understand: className is used instead of class for CSS",
            type: "item",
          },
          {
            id: "d4-c4",
            text: "Understand: Curly braces {} insert JavaScript expressions into JSX",
            type: "item",
          },
        ],
      },
    ],
  },
  {
    day: 5,
    title: "DevOps, Deployment & Testing",
    subtitle: "How code gets to users and how to ensure quality",
    icon: "🚀",
    sections: [
      {
        id: "d5-deploy",
        title: "How Code Gets to Users",
        description: "The deployment pipeline from developer to end user",
        codeBlock: {
          language: "text",
          code: `Developer writes code
    ↓
Commits to GitHub (git push)
    ↓
Vercel auto-deploys web apps (shop-dashboard, client_app)
    ↓
Flutter apps: build APK/IPA → upload to Play Store / App Store
    ↓
Users get update`,
          annotation:
            "This is the deployment pipeline — code flows from developer to user through automated systems",
        },
        items: [
          {
            id: "d5-d1",
            text: "Understand the flow: Code → GitHub → Vercel/App Stores → Users",
            type: "item",
          },
          {
            id: "d5-d2",
            text: "Vercel auto-deploys web apps on every push to main branch",
            type: "item",
          },
          {
            id: "d5-d3",
            text: "Flutter apps need manual build and submission to stores",
            type: "item",
          },
        ],
      },
      {
        id: "d5-commands",
        title: "Key Commands You Should Recognize",
        description: "You don't need to run these — just know what they mean",
        table: {
          headers: ["Command", "What It Does"],
          rows: [
            ["flutter run", "Runs the app on a device/emulator"],
            ["flutter build apk", "Creates the Android install file"],
            [
              "flutter analyze",
              "Checks code for errors (like spell-check for code)",
            ],
            ["git status", "Shows what files have changed"],
            ["git log", "Shows recent commits (change history)"],
            ["npm run dev", "Runs the web dashboard locally"],
            ["npm run build", "Creates production-ready web files"],
          ],
        },
        items: [
          {
            id: "d5-c1",
            text: "flutter run — Runs the app on a device/emulator",
            type: "command",
          },
          {
            id: "d5-c2",
            text: "flutter build apk — Creates the Android install file",
            type: "command",
          },
          {
            id: "d5-c3",
            text: "flutter analyze — Checks code for errors",
            type: "command",
          },
          {
            id: "d5-c4",
            text: "git status — Shows what files have changed",
            type: "command",
          },
          {
            id: "d5-c5",
            text: "git log — Shows recent commits",
            type: "command",
          },
          {
            id: "d5-c6",
            text: "npm run dev — Runs the web dashboard locally",
            type: "command",
          },
          {
            id: "d5-c7",
            text: "npm run build — Creates production-ready web files",
            type: "command",
          },
        ],
      },
      {
        id: "d5-testing",
        title: 'What "Testing" Means',
        description: "The four types of testing and their priorities",
        table: {
          headers: ["Type", "What It Tests", "Priority"],
          rows: [
            ["Manual Testing", "Click through the app yourself", "Do this daily"],
            ["Unit Tests", "Individual functions work correctly", "Important"],
            [
              "Integration Tests",
              "Multiple parts work together",
              "Very important",
            ],
            [
              "E2E Tests",
              "Full user flows (login → request → quote)",
              "Critical",
            ],
          ],
        },
        items: [
          {
            id: "d5-t1",
            text: "Manual Testing — Click through the app yourself daily",
            type: "item",
          },
          {
            id: "d5-t2",
            text: "Unit Tests — Individual functions work correctly",
            type: "item",
          },
          {
            id: "d5-t3",
            text: "Integration Tests — Multiple parts work together",
            type: "item",
          },
          {
            id: "d5-t4",
            text: "E2E Tests — Full user flows (login → request → quote)",
            type: "item",
          },
        ],
      },
    ],
  },
  {
    day: 6,
    title: "Product & Technical Decision-Making",
    subtitle: "Build vs. buy, evaluating developer work, and managing tech debt",
    icon: "⚖️",
    sections: [
      {
        id: "d6-buildvsbuy",
        title: "Build vs. Buy Framework",
        description: "Knowing when to build in-house vs. use existing solutions",
        table: {
          headers: ["Need", "Build", "Buy/Use"],
          rows: [
            [
              "Payment processing",
              "❌ Never build your own",
              "✅ Yoco, Payfast, Ozow",
            ],
            [
              "Push notifications",
              "❌",
              "✅ Firebase Cloud Messaging, OneSignal",
            ],
            ["Maps & location", "❌", "✅ Google Maps API"],
            ["Chat/messaging", "✅ Already built on Supabase", "—"],
            ["Auth/login", "❌", "✅ Supabase Auth (already using)"],
            ["Delivery tracking", "✅ Build (core differentiator)", "—"],
            [
              "Analytics",
              "❌",
              "✅ Mixpanel, PostHog, or built-in Supabase",
            ],
            [
              "Email/SMS",
              "❌",
              "✅ SendGrid, Twilio, or BulkSMS.co.za",
            ],
          ],
        },
        items: [
          {
            id: "d6-bb1",
            text: "Payment processing — NEVER build your own. Use Yoco, Payfast, or Ozow",
            type: "item",
          },
          {
            id: "d6-bb2",
            text: "Push notifications — Use Firebase Cloud Messaging or OneSignal",
            type: "item",
          },
          { id: "d6-bb3", text: "Maps & location — Use Google Maps API", type: "item" },
          {
            id: "d6-bb4",
            text: "Chat/messaging — Already built on Supabase ✅",
            type: "item",
          },
          {
            id: "d6-bb5",
            text: "Auth/login — Already using Supabase Auth ✅",
            type: "item",
          },
          {
            id: "d6-bb6",
            text: "Delivery tracking — Build this (core differentiator)",
            type: "item",
          },
          {
            id: "d6-bb7",
            text: "Analytics — Use Mixpanel, PostHog, or Supabase built-in",
            type: "item",
          },
          {
            id: "d6-bb8",
            text: "Email/SMS — Use SendGrid, Twilio, or BulkSMS.co.za",
            type: "item",
          },
        ],
      },
      {
        id: "d6-evaluate",
        title: "How to Evaluate Developer Work",
        description: "Ask these questions in every code review or standup",
        items: [
          {
            id: "d6-e1",
            text: '"Does it handle errors?" — What happens when the internet is off?',
            type: "item",
          },
          {
            id: "d6-e2",
            text: '"Is it reusable?" — Did they copy-paste, or create a shared component?',
            type: "item",
          },
          {
            id: "d6-e3",
            text: '"Does it match the design?" — Compare UI to reference screenshots',
            type: "item",
          },
          {
            id: "d6-e4",
            text: '"How long does it take to load?" — Anything over 2 seconds is too slow',
            type: "item",
          },
          {
            id: "d6-e5",
            text: '"Did they test it?" — On both mobile and desktop? On slow connections?',
            type: "item",
          },
        ],
      },
      {
        id: "d6-techdebt",
        title: "Technical Debt — The Concept That Will Save You",
        description:
          "Technical debt = shortcuts taken now that will cost more later",
        items: [
          {
            id: "d6-td1",
            text: "Understand: No payment integration → revenue is blocked",
            type: "item",
          },
          {
            id: "d6-td2",
            text: "Understand: No automated tests → every change risks breaking something",
            type: "item",
          },
          {
            id: "d6-td3",
            text: "Understand: Duplicated code → changes need to happen in multiple places",
            type: "item",
          },
          {
            id: "d6-td4",
            text: "As CTO, balance shipping fast vs. accumulating too much debt",
            type: "item",
          },
        ],
      },
    ],
  },
  {
    day: 7,
    title: "Leadership & Communication",
    subtitle: "Running a technical team, tools, and the CTO vocabulary cheat sheet",
    icon: "👑",
    sections: [
      {
        id: "d7-team",
        title: "Running a Technical Team",
        description: "How to structure your development workflow",
        items: [
          {
            id: "d7-t1",
            text: "Daily Standup (15 min max): Yesterday, Today, Blockers",
            type: "item",
          },
          {
            id: "d7-t2",
            text: "Sprint Planning (every 2 weeks): Review → Prioritize → Assign",
            type: "item",
          },
          {
            id: "d7-t3",
            text: "Write acceptance criteria with specific, testable requirements",
            type: "item",
          },
          {
            id: "d7-t4",
            text: 'Example: "Part request form must: select Year/Make/Model, add parts, submit to Supabase, show success"',
            type: "item",
          },
        ],
      },
      {
        id: "d7-tools",
        title: "Tools a CTO Should Use",
        description: "Your essential toolkit for managing the technical side",
        table: {
          headers: ["Tool", "Purpose", "Free?"],
          rows: [
            ["GitHub", "Code hosting, issue tracking", "✅"],
            ["Linear or Notion", "Task/project management", "Free tier"],
            ["Figma", "UI design and prototyping", "Free tier"],
            [
              "Supabase Dashboard",
              "Monitor database, auth, storage",
              "Free tier",
            ],
            ["Vercel Dashboard", "Monitor web deployments", "Free tier"],
            ["PostHog", "User analytics", "Free tier"],
          ],
        },
        items: [
          {
            id: "d7-tl1",
            text: "GitHub — Code hosting and issue tracking",
            type: "item",
          },
          {
            id: "d7-tl2",
            text: "Linear or Notion — Task/project management",
            type: "item",
          },
          {
            id: "d7-tl3",
            text: "Figma — UI design and prototyping",
            type: "item",
          },
          {
            id: "d7-tl4",
            text: "Supabase Dashboard — Monitor database, auth, storage",
            type: "item",
          },
          {
            id: "d7-tl5",
            text: "Vercel Dashboard — Monitor web deployments",
            type: "item",
          },
          { id: "d7-tl6", text: "PostHog — User analytics", type: "item" },
        ],
      },
      {
        id: "d7-vocab",
        title: "The CTO Vocabulary Cheat Sheet",
        description: "When someone says X, they mean Y",
        items: [
          {
            id: "d7-v1",
            text: '"We need to refactor" → The code works but is messy, needs cleanup',
            type: "term",
          },
          {
            id: "d7-v2",
            text: '"It\'s a breaking change" → Old versions of the app will stop working',
            type: "term",
          },
          {
            id: "d7-v3",
            text: '"We need to migrate" → Moving data or code from one system to another',
            type: "term",
          },
          {
            id: "d7-v4",
            text: "\"The build is failing\" → The code has errors and can't compile",
            type: "term",
          },
          {
            id: "d7-v5",
            text: '"There\'s a merge conflict" → Two people edited the same code differently',
            type: "term",
          },
          {
            id: "d7-v6",
            text: "\"We're rate-limited\" → Hit the maximum API calls allowed",
            type: "term",
          },
          {
            id: "d7-v7",
            text: '"It needs pagination" → The list is too long to load all at once',
            type: "term",
          },
          {
            id: "d7-v8",
            text: '"We should use a cache" → Store frequently-used data locally for speed',
            type: "term",
          },
          {
            id: "d7-v9",
            text: "\"The endpoint is down\" → The server URL isn't responding",
            type: "term",
          },
          {
            id: "d7-v10",
            text: '"It\'s a race condition" → Two things happen at the same time and conflict',
            type: "term",
          },
        ],
      },
      {
        id: "d7-resources",
        title: "Recommended Learning Resources",
        description: "Free resources to deepen your understanding",
        resources: [
          {
            id: "d7-r1",
            title: "Flutter Basics",
            url: "https://flutter.dev/learn",
            platform: "Flutter.dev",
            duration: "2 hours",
          },
          {
            id: "d7-r2",
            title: "Supabase in 100 Seconds",
            url: "https://www.youtube.com/watch?v=zBZgdTb-dns",
            platform: "YouTube",
            duration: "10 min",
          },
          {
            id: "d7-r3",
            title: "Git Explained in 100 Seconds",
            url: "https://www.youtube.com/watch?v=hwP7WQkmECE",
            platform: "YouTube",
            duration: "10 min",
          },
          {
            id: "d7-r4",
            title: "React Basics",
            url: "https://react.dev/learn",
            platform: "React.dev",
            duration: "2 hours",
          },
          {
            id: "d7-r5",
            title: "APIs Explained",
            url: "https://www.youtube.com/watch?v=s7wmiS2mSXY",
            platform: "YouTube",
            duration: "5 min",
          },
          {
            id: "d7-r6",
            title: "SQL Basics",
            url: "https://sqlbolt.com/",
            platform: "SQLBolt",
            duration: "3 hours",
          },
        ],
        items: [
          {
            id: "d7-res1",
            text: "Flutter Basics — flutter.dev/learn (2 hours)",
            type: "resource",
          },
          {
            id: "d7-res2",
            text: "Supabase in 100 Seconds — Fireship YouTube (10 min)",
            type: "resource",
          },
          {
            id: "d7-res3",
            text: "Git Explained in 100 Seconds — Fireship YouTube (10 min)",
            type: "resource",
          },
          {
            id: "d7-res4",
            text: "React Basics — react.dev/learn (2 hours)",
            type: "resource",
          },
          {
            id: "d7-res5",
            text: "APIs Explained — MuleSoft YouTube (5 min)",
            type: "resource",
          },
          {
            id: "d7-res6",
            text: "SQL Basics — sqlbolt.com (3 hours)",
            type: "resource",
          },
        ],
      },
      {
        id: "d7-checklist",
        title: "The CTO's Daily Checklist",
        description: "Your daily routine as a technical leader",
        items: [
          {
            id: "d7-dc1",
            text: "Check GitHub for new commits — what changed?",
            type: "item",
          },
          {
            id: "d7-dc2",
            text: "Check Supabase dashboard — any errors? Usage normal?",
            type: "item",
          },
          {
            id: "d7-dc3",
            text: "Check Vercel — are web apps deployed and healthy?",
            type: "item",
          },
          {
            id: "d7-dc4",
            text: "15-min standup with developers",
            type: "item",
          },
          {
            id: "d7-dc5",
            text: "Test one user flow on the app yourself",
            type: "item",
          },
          {
            id: "d7-dc6",
            text: "Review one pull request or feature",
            type: "item",
          },
          {
            id: "d7-dc7",
            text: "Update task board (Linear/Notion)",
            type: "item",
          },
          {
            id: "d7-dc8",
            text: "Think about what to build NEXT, not just what's broken NOW",
            type: "item",
          },
        ],
      },
    ],
  },
];

// Helper to get total items count
export function getTotalItemsCount(): number {
  return courseData.reduce(
    (total, day) =>
      total +
      day.sections.reduce(
        (sTotal, section) => sTotal + section.items.length,
        0
      ),
    0
  );
}

// Helper to get items count for a specific day
export function getDayItemsCount(dayIndex: number): number {
  return courseData[dayIndex].sections.reduce(
    (total, section) => total + section.items.length,
    0
  );
}

// Get all item IDs for a specific day
export function getDayItemIds(dayIndex: number): string[] {
  return courseData[dayIndex].sections.flatMap((section) =>
    section.items.map((item) => item.id)
  );
}
