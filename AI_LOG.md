# AI Log

Project: PasadaBook (daily earnings logbook for tricycle drivers)
Group: 4 members (M1 to M4)
AI tool used: Claude (Anthropic). Gemini.

How to read this log: each entry says who asked, what was asked, what the AI gave, and what we checked or changed.

---

## Entry 1: 2026-12-14 (Planning)
- Member: [name of the groupmate who chatted with Claude]
- Tool: Claude
- Prompt: "suggest unique and can also not unique, complete web system for a real local problem. the ones that can cover these topics" (the six course topics, Weeks 2 to 8, plus database and login)
- What the AI gave: A table of less common local ideas for Davao (BoardingBill, BahaWatch, TubigAlert, HarvestLink, PilaLess), four common ideas, and a recommended pick (BoardingBill).
- What we checked or changed: We did not use the recommended pick. [add what you checked, e.g. which ideas we compared]

## Entry 2: 2026-12-14 (Planning)
- Member: [name]
- Tool: Claude
- Prompt: "okay now expand from davao"
- What the AI gave: Fifteen ideas from across the Philippines in four groups (disaster and environment, livelihood, health and education, transport and housing), with three strongest picks.
- What we checked or changed: PasadaBook (a logbook for tricycle drivers) came from this list. [add why the group chose it]

## Entry 3: 2026-12-14 (Planning)
- Member: [name]
- Tool: Claude
- Prompt: "how would be the pasadabook work?" and then "what happens when some pay for boundary while others own their unit?"
- What the AI gave: A daily flow (start day, add fares and expenses, end day), the pages (Today, History, Summary, Settings), how each part maps to the six topics, and one renter/owner setting with one computeNet function. Installments were left out.
- What we checked or changed: We kept the renter/owner setting and left out installments. [add if you talked to a real driver about how they pay a boundary]

## Entry 4: 2026-12-14 (Planning)
- Member: [name]
- Tool: Claude
- Prompt: "okay i will choose the pasadabook one. help me build it. but you need to follow my instructions. so are 4 member group..." (the project instructions) and "make a plan on what to commit of each member every day until thursday."
- What the AI gave: A commit plan with 2 commits a day for each member (6 each), the order of tasks, tag instructions and AI log rules.
- What we checked or changed: [add what you changed, if anything]. The plan was later replaced by the numbered commit packs in Entries 6 and 7.

## Entry 5: 2026-12-14 (Activities 1 to 6)
- Member: [name]
- Tool: Claude
- Prompt: "can you build the whole system now so that i can test it in my own computer?"
- What the AI gave: The finished app as pasadabook.zip: HTML/CSS/vanilla JS front end, pure functions with Intl formatting, MVC, Express REST API, SQLite database (node:sqlite), register/login with bcryptjs and express-session, and 8 automated tests. Claude ran the tests and clicked through the main screens in a headless browser before sending it.
- What we checked or changed: [add what you tested on your own computer, e.g. registered a renter and an owner, added fares and expenses, tried a blank amount, checked that a second account cannot see the first account's records]

## Entry 6: 2026-12-14 (Activities 1 and 2)
- Member: M1, M2, M3, M4 (one commit each, twice)
- Tool: Claude
- Prompt: "i want to do this today. tell me what files or code me and my teammates should commit or do"
- What the AI gave: Eight commit packs (folders 1 to 8) for Activities 1 and 2, using sample data. Claude checked that each stage loads without errors.
  - M1: `chore: set up page shell, README and AI_LOG` and `feat: add computeNet for renter and owner`
  - M2: `style: add mobile-first layout and big buttons` and `feat: add expense form and input validation`
  - M3: `feat: add Today screen with quick fare buttons` and `feat: format pesos and dates with Intl`
  - M4: `feat: add History and Summary screens with sample data` and `feat: add weekly summary and goal progress`
- What we checked or changed: [each member: what you read, tried or changed in your own files]

## Entry 7: 2026-12-14 (Activities 3 to 6)
- Member: M1, M2, M3, M4 (four commits each)
- Tool: Claude
- Prompt: "now continue to activity 3 and 4, 5 and 6"
- What the AI gave: Sixteen more commit packs (folders 9 to 24) ending at the finished app. Claude tested every stage and compared the last one with the finished app.
  - Activity 3 (MVC): M1 `refactor: add local storage model`, M2 `refactor: move Today screen into a view`, M3 `refactor: add History, Summary and Settings views`, M4 `refactor: connect models and views with controllers`
  - Activity 4 (review and clean-up): M1 `test: add tests for calculations`, M2 `refactor: validate settings and handle damaged data`, M3 `fix: handle empty and error states`, M4 `docs: update README`
  - Activity 5 (Express REST API): M1 `feat: set up Express server and day routes`, M2 `feat: add fare and expense routes`, M3 `feat: add summary route and API error handling`, M4 `feat: connect front end to API with fetch`
  - Activity 6 (database and login): M1 `feat: add SQLite schema`, M4 `feat: replace temporary data with SQLite queries`, M2 `feat: add register and login with bcrypt and sessions`, M3 `feat: add login page and renter/owner setting`
- What we checked or changed: [each member: what you read, tried or changed. For Activity 4, note what your teammate's review found.]

## Entry 8: 2026-12-14 (Setup help)
- Member: [name]
- Tool: Claude
- Prompt: "what database is used here?", "how?" (installing Node.js), "how does ai_log works?", "does it not automatically does the input works?"
- What the AI gave: An explanation of SQLite and its three tables, steps to install Node.js 22.13 or newer and run `npm install` and `npm start`, and how to write AI_LOG entries by hand.
- What we checked or changed: [add what you ran, and any error you had to fix]

## Entry 9: 2026-12-18 (Documentation)
- Member: [name]
- Tool: Claude
- Prompt: "fill this" (the ITPFE 1 Project Documentation template), then follow-ups about the logo image, the login password validation, and how to take the screenshot for Figure 5.
- What the AI gave: A filled-in documentation draft (sections 1 to 13) with code from each activity and screenshots of each stage. Items the app does not meet are marked "No" or "Partly" in the checklists.
- What we checked or changed: We added our logo image and the password check on the login form. [add other edits, and that the group rewrote the explanations in its own words]

---

## UI redesign prompts

The prompts below were written by the group. The order is our best guess; fix the order and dates to match what really happened.

## Entry 10: [date] (Green-and-white responsive theme)
- Member: [name]
- Tool: [tool]
- Prompt:

````text
Refactor the PasadaBook UI (currently at localhost:3000/#today) so it keeps all existing functionality while adopting a truly responsive, adaptive layout that maximizes laptop/desktop screens, stays thumb-friendly on mobile phones, and switches the entire UI theme to a clean green-and-white palette.

Visual & Structural Target (based on the desktop mockup, re-themed to green & white):

* Color system & branding: Preserve the PasadaBook tricycle icon and Philippine Peso (₱) formatting, but replace all purple/lavender colors with a crisp green-and-white theme:


  - Primary green: deep/forest green (e.g., #15803D or #166534) for the sidebar, primary CTA buttons (Add Fare, Add Expense, End Day), active nav states, and progress bars.
  - Accent/soft green tints: light mint/emerald tints (e.g., #DCFCE7, #ECFDF5, #F0FDF4) for quick-amount fare chips, active category pills, subtle card highlights, and hover states.
  - Surfaces & borders: pure white (#FFFFFF) cards on a very light neutral/off-white canvas (#F8FAFC or #F4F7F5) with subtle green-tinted or soft gray borders (#E2E8F0) and accessible dark slate/charcoal text (#0F172A / #334155) for strong contrast.
  - Keep destructive actions (like Delete Day) clearly distinguishable with muted red/rose accents.

* Desktop / Laptop (>= 1024px):


  - Fixed left sidebar (240–260px) in deep green with white text, PasadaBook logo, navigation items (Today (Dashboard), History & Logs, Summary & Reports, Goals & Achievements, Settings), and a bottom operator profile card ("Mark — Tricycle Operator • Active Shift").
  - Top header bar (white with subtle bottom border) featuring greeting ("Good afternoon, Mark!"), full date, status pill ("On Duty" in soft green), Quick Stats toggle, notifications, and profile menu.
  - Multi-column bento/dashboard grid for Today (#today):
    - Top row: Take-Home Earnings hero card | Fares / Expenses / Net Savings summary strip | Daily Goal progress card.
    - Middle row: Left column for Add Fare (₱15, ₱20, ₱30, ₱50, ₱100, ₱150 + custom amount + Add Fare) and Add Expense (Fuel, Food, Repair, Boundary, Other + amount + optional note + Add Expense); center column for Recent Entries table/card (Time, Type, Category/Route, Amount, Action + "View all") and day actions (End Day, Delete Day); right column for Today's Analytics (Hourly Earnings Trend, Fuel vs Food bar, Weekly/Monthly Target) and Quick Tools (Trip calculator, Boundary Tracker, Recent Summary Stats).

* Tablet (768px–1023px): Collapsible sidebar/drawer + 2-column card grid.
* Mobile (< 768px): Hide desktop sidebar and right analytics rail, show compact header + date picker, stack earnings/goal/entry cards cleanly, and keep the bottom navigation bar (Today, History, Summary, Settings) styled in white with green active indicators.



Implementation Requirements:

* Centralize the new green-and-white palette using CSS variables / theme tokens so no old purple/lavender hex values remain anywhere (including hover/focus states, progress bars, icons, and badges).
* Use CSS Grid / Flexbox with explicit responsive breakpoints and fluid container widths (remove narrow centered max-width wrappers on desktop).
* Preserve all existing state, hash routing (#today, etc.), calculations, and CRUD handlers without breaking data persistence.
* Ensure tables and cards don't overflow horizontally; use responsive wrapping and accessible focus/tap targets.
* After editing, summarize the layout and theme files changed and note any responsive edge cases to verify in DevTools at 1440x900, 1280x720, and 390x844.
````

- What the AI gave: [describe what it produced and which files changed]
- What we checked or changed: [e.g. checked at 1440x900, 1280x720 and 390x844; what we had to fix]

## Entry 11: [date] (Fix the desktop layout)
- Member: [name]
- Tool: [tool]
- Prompt:

````text
Look at the current desktop layout issues and fix them directly in the CSS/components:

1. Remove the centered narrow wrapper & dead space:


   - The main content area next to the fixed left sidebar (240px) has a huge empty gap on the left and is pushed to the right, clipping the "Today's Analytics" card off-screen.
   - Remove any leftover `max-width`, `margin: 0 auto`, or fixed mobile width on the main layout wrapper, header, and dashboard container on desktop (`>= 1024px`). Make the main content area use `flex: 1; min-width: 0; width: 100%; padding: 24px;` inside a full-width flex/grid shell so it spans edge-to-edge next to the sidebar with zero horizontal overflow.

2. Fix the desktop sidebar navigation:


   - Move the navigation links (Today (Dashboard), History & Logs, Summary & Reports, Goals & Achievements, Settings) cleanly inside the green left sidebar directly under the PasadaBook logo.
   - Remove the floating/oversized green box around "Today (Dashboard)" at the bottom, and keep the operator profile card ("Mark — Tricycle Operator • Active Shift") anchored neatly at the bottom of the sidebar.
   - Ensure the bottom navigation bar is strictly hidden on desktop (`display: none` at `>= 1024px`) and only shown on mobile.

3. Fix the top header & greeting overlap:


   - Make the top header span 100% of the main content width as a single horizontal row (`display: flex; justify-content: space-between; align-items: center;`).
   - Put "Good afternoon, Mark!" and the date on the left (no wrapping/overlapping with the date picker), and put the "On Duty" pill + profile avatar on the right.

4. Fix the dashboard grid so nothing clips:


   - Make the 3-column row (Add Fare / Add Expense | Recent Entries + End Day/Delete Day | Today's Analytics) use `grid-template-columns: repeat(3, minmax(0, 1fr))` or `minmax(280px, 1.1fr) minmax(280px, 1.2fr) minmax(240px, 1fr)` with `gap: 20px` and `box-sizing: border-box` so all three columns fit cleanly inside the viewport without horizontal scrolling.
````

- What the AI gave: [describe the fix]
- What we checked or changed: [e.g. whether the sidebar, header and 3-column grid fit with no horizontal scroll]

## Entry 12: [date] (Today dashboard layout)
- Member: [name]
- Tool: [tool]
- Prompt:

````text
Refactor the PasadaBook dashboard UI (at localhost:3000/#today) to match the enhanced desktop layout while keeping all existing functionality, data persistence, and mobile responsiveness.

Visual & Structural Target (based on the enhanced mockup):

* Theme & palette: Green-and-white only (deep forest green sidebar and primary buttons, soft mint/emerald accents, crisp white cards on a subtle off-white canvas, muted red/rose only for destructive actions like Delete Day).
* Strictly NO hover states: Do not add :hover color changes, elevation/translate transforms, or hover transitions on buttons, links, cards, inputs, or nav items (keep clear focus-visible outlines for accessibility).
* Desktop / Laptop (>= 1024px):


  - Fixed left sidebar (~240px) in deep green with PasadaBook tricycle logo, navigation items (Today (Dashboard), History & Logs, Summary & Reports, Settings), and a bottom operator profile card ("mark — Tricycle Operator • Active Shift").
  - Clean top header row spanning the full main column width: left side shows "Good afternoon, Mark!" and "Friday, Dec 18, 2026"; right side shows the "On Duty" status pill, date picker (12/18/2026), notification bell, and profile avatar.
  - Top KPI row (4 equal cards): Take-Home Earnings (₱0.00 + Trend badge), Fares Logged (₱0.00 / 0 trips today), Total Expenses (₱0.00 / 0 expenses today), and Daily Goal Progress (0% of ₱500.00 with circular ring).
  - Main 3-column bento grid:
    - Left column: Add Fare card (₱15, ₱20, ₱30, ₱50, ₱100, ₱150 chips, custom amount input, + Add Fare button) stacked above Add Expense card (Fuel, Food, Repair, Boundary, Other pills, amount input, optional description, + Add Expense button).
    - Center column: Recent Entries card (Time, Type, Category/Route, Amount, Action headers, empty state with tricycle/book illustration, View all (0) link) above End Day (solid green) and Delete Day (outlined red) buttons.
    - Right column: Today's Analytics card (Fares Logged, Fuel vs Food bar, Daily Target Progress, Shift Active Hours) above Quick Tools & Reference card (Trip Calculator, Boundary Tracker, 32°C • Mostly Sunny status).

* Tablet (768px–1023px): Collapsible sidebar drawer and 2-column responsive card grid.
* Mobile (< 768px): Hide desktop sidebar and right analytics rail, keep compact header + date picker, stack cards cleanly, and show the bottom navigation bar.



Implementation Requirements:

* Use CSS Grid / Flexbox with minmax(0, 1fr) tracks and zero narrow centered wrappers on desktop so nothing clips or overflows horizontally.
* Preserve all hash routing (#today, etc.), calculations, CRUD actions, and ₱ formatting.
* Verify in DevTools at 1440x900, 1280x720, and 390x844 with zero horizontal scroll.
````

- What the AI gave: [describe what it produced]
- What we checked or changed: [e.g. which parts are real (fares, expenses, goal progress) and which are only display (trend badge, notification bell, weather, Trip Calculator)]

## Entry 13: [date] (History & Logs layout)
- Member: [name]
- Tool: [tool]
- Prompt:

````text
Refactor the PasadaBook History & Logs view (at localhost:3000/#history) to match the enhanced desktop layout while keeping all existing filtering, data persistence, green-and-white palette, zero-hover rule, and mobile responsiveness.

Visual & Structural Target (based on the enhanced History mockup):

* Theme & palette: Green-and-white only (deep forest green sidebar and Apply Filter CTA, soft mint/emerald accents, crisp white cards on a subtle off-white canvas).
* Strictly NO hover states: Do not add :hover color changes, elevation/translate transforms, or hover transitions on buttons, links, cards, inputs, pills, table rows, or nav items (keep clear focus-visible outlines for accessibility).
* Desktop / Laptop (>= 1024px):


  - Keep the persistent ~240px deep green left sidebar (PasadaBook logo, Today (Dashboard), History & Logs active, Summary & Reports, Settings, and bottom operator profile card for "mark — Tricycle Operator • Active Shift") and the single-row top bar ("On Duty" pill + profile avatar).
  - Page title row: "History" on the left.
  - Top KPI strip (4 equal white cards): Total Fares (₱50.00 / 1 fare logged), Total Expenses (₱0.00 / 0 expenses logged), Net Take-Home (₱50.00 in green), and Recorded Days (1 Active Day).
  - Filter by Date card: Range pills (This Week, This Month, Custom Date), From and To date inputs side-by-side, and a full-width green "Apply Filter" button.
  - Detailed Shift & Transaction History card/table: Columns for Date, Total Fares, Total Expenses, Net Earnings, Goal Progress, Status badge (Open / Completed), and Actions (Open button), plus footer count and pagination controls (< Previous 1 Next >).

* Tablet (768px–1023px): Collapsible sidebar drawer, 2x2 KPI grid, stacked/wrapped date filters, and horizontally scrollable or stacked history rows.
* Mobile (< 768px): Hide desktop sidebar, stack KPI cards and filter inputs cleanly, keep history entries readable without clipping, and show the bottom navigation bar.



Implementation Requirements:

* Use CSS Grid / Flexbox with minmax(0, 1fr) tracks and zero narrow centered wrappers on desktop so the page fills the main column cleanly with zero horizontal overflow.
* Preserve existing filter logic, date ranges, hash routing (#history), and Philippine Peso (₱) formatting.
* Verify in DevTools at 1440x900, 1280x720, and 390x844.
````

- What the AI gave: [describe what it produced]
- What we checked or changed: [e.g. the date filter still works, the Open button opens the right day, nothing overflows at 390x844]

## Entry 14: [date] (Settings layout)
- Member: [name]
- Tool: [tool]
- Prompt:

````text
Refactor the PasadaBook Settings view (at localhost:3000/#settings) to match the enhanced desktop layout while keeping all existing functionality, data persistence, green-and-white palette, zero-hover rule, and mobile responsiveness.

Visual & Structural Target (based on the enhanced Settings mockup):

* Theme & palette: Green-and-white only (deep forest green sidebar and Save settings CTA, soft mint/emerald accents, crisp white cards on a subtle off-white canvas).
* Strictly NO hover states: Do not add :hover color changes, elevation/translate transforms, or hover transitions on buttons, links, cards, inputs, selects, or nav items (keep clear focus-visible outlines for accessibility).
* Desktop / Laptop (>= 1024px):


  - Keep the persistent ~240px deep green left sidebar (PasadaBook logo, Today (Dashboard), History & Logs, Summary & Reports, Settings active, and bottom operator profile card for "mark — Tricycle Operator • Active Shift") and the single-row top bar ("On Duty" pill + profile avatar).
  - Page title row: "Settings" with subtitle "Settings for mark".
  - 2-column responsive layout (main form column + right Configuration Overview column):
    - Left column:
      - Driver Profile card: Username input ("mark") with helper caption.
      - Unit & Vehicle Settings card: "How do you have your unit?" select ("I own my unit") with helper caption.
      - Earnings & Goals card: "Daily take-home goal (0 for none)" input ("500") with ₱ prefix and helper caption.
      - Action row below: solid green "Save settings" button on the left and subtle "Last updated: Today" text on the right.
    - Right column:
      - Configuration Overview card: avatar + "mark" + "Tricycle Operator", key-value summary rows (Display Name: mark, Unit Ownership: Owned Unit, Daily Goal: ₱500.00, Status: Active • On Duty), and a brief footer note that changes apply to daily tracking and goals.

* Tablet (768px–1023px): Collapsible sidebar drawer with stacked or 2-column card layout.
* Mobile (< 768px): Hide desktop sidebar, stack settings cards and the Save settings button cleanly, and show the bottom navigation bar.



Implementation Constraints:

* Do NOT add any extra settings fields, toggles, or account forms that do not exist in the current app.
* Use CSS Grid / Flexbox with minmax(0, 1fr) tracks and zero narrow centered wrappers on desktop so nothing clips or overflows horizontally.
* Preserve hash routing (#settings), form state, validation, and save handlers.
* Verify in DevTools at 1440x900, 1280x720, and 390x844[cite: 12, 13].
````

- What the AI gave: [describe what it produced]
- What we checked or changed: [e.g. Save settings still saves, validation still works, the username shown is only a label]

---

## Group checklist before submitting
- At least 8 entries: this log has 14. Delete none; just fill in the blanks.
- Each member fills in at least their own entries and commits `AI_LOG.md` from their own GitHub account.
- Replace every [bracket] with the real answer or delete the line if it is not true.
- Entries must match the commits and the Section 10 table of the project documentation.
