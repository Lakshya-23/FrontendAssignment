# Assignment Dashboard

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/Lakshya-23/FrontendAssignment.git
cd hintro-frontend

# Install dependencies
npm install
```

### Running Locally

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app will redirect to the Login page.

### Building for Production

```bash
npm run build
npm start
```

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2.6 | React framework (App Router) |
| [React](https://react.dev/) | 19.2.4 | UI library |
| [TypeScript](https://typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first CSS |
| [Lucide React](https://lucide.dev/) | 1.14.0 | Icon library |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css                         # Design tokens (CSS variables) + Tailwind theme
│   ├── layout.tsx                          
│   ├── page.tsx                            # Root → redirects to /login
│   ├── login/
│   │   └── page.tsx                        # Login screen
│   └── dashboard/
│       ├── layout.tsx                      
│       ├── page.tsx                        # Main dashboard content
│       └── feedback-history/
│           └── page.tsx                    # Feedback history page
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx                     
│   │   ├── TopBar.tsx                      
│   │   ├── AppShell.tsx                    
│   │   └── DashboardClientLayout.tsx       
│   ├── dashboard/
│   │   ├── StatCard.tsx                    # Stat card (4 variants with colored icons)
│   │   ├── RecentCallItem.tsx              # Call row with avatar, title, time, kebab
│   │   ├── EmptyCallsState.tsx             
│   │   └── HowItWorks.tsx                  # 3-step onboarding cards (desktop empty state)
│   ├── feedback/
│   │   ├── FeedbackModal.tsx               # Star rating → conditional textarea → submit
│   │   ├── AcknowledgementModal.tsx         
│   │   ├── FeedbackHistoryTable.tsx         
│   │   └── FeedbackHistoryCard.tsx          
│   └── shared/
│       ├── LogoutModal.tsx                 
│       ├── StarRating.tsx                 
│       └── UserSwitcher.tsx                # u1/u2 toggle for testing
├── context/
│   └── UserContext.tsx                     # Global state: userId, API data, loading
└── lib/
    ├── api.ts                              # Typed API client with x-user-id header
    ├── types.ts                            
    ├── formatters.ts                       # Duration, date, time display formatting
    └── feedback-store.ts                   # localStorage CRUD for feedback entries
```

---

## 🔗 API Integration

All data is fetched from the **Hintro Mock API** .

| Endpoint | Purpose |
|---|---|
| `GET /api/auth/profile` | User profile (name, email) |
| `GET /api/auth/dashboard` | Subscription, usage stats |
| `GET /api/call-sessions/stats` | Total sessions, avg duration, AI interactions, last session |
| `GET /api/call-sessions?limit=10` | Recent call sessions list |


All requests include the `x-user-id` header (`u1` or `u2`), which is configurable via the **User Switcher** pill in the bottom-left corner.

---

## 👤 User States

The app fully supports both user states as required:

| State | Description | Dashboard Behavior |
|---|---|---|
| **u1** | Empty / new user | Stats show `0`/`-`, "No Recent Calls" empty state, "How it works" section visible |
| **u2** | Active user with data | Stats populated, call list grouped by date, How it works hidden |

Switch between states using the **u1 / u2 toggle** fixed to the bottom-left of the viewport. Switching triggers an automatic re-fetch of all API data.

---

## 📱 Responsive Design

Every screen is fully responsive with distinct desktop and mobile layouts:

| Feature | Desktop | Mobile |
|---|---|---|
| Sidebar | Fixed left panel (216px) | Slide-in drawer (~75% width) from left |
| Stat Cards | 4 in a row | 2×2 grid |
| Recent Calls heading | Centered | Left-aligned |
| TopBar title | Left-aligned | Centered between ☰ and avatar |
| Feedback History | Table with column headers | Stacked cards with star icons |
| Empty state button | "Start a Call" | "Start Call" |
| How it Works | 3-step cards visible | Hidden |

---

## 💬 Feedback Flow

The feedback system is fully functional and persists data in **localStorage**:

1. Click **"Feedback"** in the sidebar → Feedback Modal opens
2. Select a star rating (1–5):
   - **1–3 (negative):** Textarea appears with *"What frustrated you or felt confusing?"*
   - **4–5 (positive):** Textarea appears with *"What did you like the most?"*
3. **Submit** button only activates when textarea has content (for both positive and negative)
4. On submit → data saved to `localStorage` → Acknowledgement Modal appears
5. Feedback History page reads from `localStorage` and displays entries
6. Feedbacks for u1 and u2 are managed seperately using localStorage

**localStorage key:** `hintro_feedback`

```json
{
  "id": "fb_1715..._abc1234",
  "title": "Feedback #1",
  "rating": 4,
  "comment": "Great experience with AI suggestions",
  "type": "positive",
  "timestamp": "2026-05-12T16:30:00.000Z"
}
```

---

## 🎨 Design System

All colors are sourced from the provided figma file and mapped to CSS custom properties in `globals.css`. **No colors are hardcoded** every visual value references a design token.

| Token Category | CSS Variable Example | Usage |
|---|---|---|
| Background | `--hintro-bg-primary` | Page/card backgrounds |
| Text | `--hintro-text-secondary` | Body text |
| Border | `--hintro-border-primary` | Dividers, input borders |
| Button | `--hintro-btn-primary-bg` | Active sidebar, primary actions |
| Foreground | `--hintro-fg-quinary` | Muted labels, icons |
| Radius | `--radius-md` (8px) | Card/input corner radius |
| Spacing | `--spacing-xl` (16px) | Standard padding |

---

## 📐 Display Formatting

| Data | Raw API Value | Displayed As | Formula |
|---|---|---|---|
| Average Duration | `2211` (seconds) | `36m 51sec` | `Math.floor(s/60)m + (s%60)sec` |
| Last Session | ISO date | `2 days ago` | Relative: Today / Yesterday / N days ago |
| Call Time | ISO datetime | `11:00 am` | 12-hour lowercase format |
| Call Date Header | ISO datetime | `April 29th` | Month + day with ordinal suffix |
| AI Used | `147` | `147 times` | Append " times" |
| Feedback Date | ISO | `10th May 2026` | Ordinal day + Month + Year |
| Feedback Time | ISO | `5:00 pm` | 12-hour lowercase format |

---

## 📝 Assumptions

1. **No real authentication** — the Login page navigates directly to `/dashboard` without validation. This is a mock dashboard with no backend auth.
2. **Feedback is client-side only** — feedback entries are stored in `localStorage` and not sent to any API endpoint, as no feedback endpoint was provided.
3. **Sidebar "locked" items** (Call Insights, Knowledge Base, Prompts, Boxy Controls) are rendered as non-clickable with a lock icon indicator, since no routes exist for them.
4. **"Download Desktop App"** and **"Watch Tutorial"** buttons are non-functional (no target URLs provided).
5. **User Switcher** is a development/testing tool positioned outside the main layout.

---

## Screens Implemented

| Screen | Route | Status |
|---|---|---|
| Login | `/login` |
| Dashboard (empty — u1) | `/dashboard` |
| Dashboard (filled — u2) | `/dashboard` | 
| Feedback History (empty) | `/dashboard/feedback-history` |
| Feedback History (filled) | `/dashboard/feedback-history` |
| Feedback Modal (initial / negative / positive) | Overlay |
| Acknowledgement Modal | Overlay |
| Logout Modal | Overlay |
| Mobile Navigation Drawer | Overlay |
| Avatar Dropdown Menu | Dropdown | 
