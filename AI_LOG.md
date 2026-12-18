# PasadaBook AI Log


## Entry 1: 2026-12-14 (Planning)
- Member: Gerald Maynocao
- Tool: Claude
- Prompt: "what happens when some pay for boundary while others own their unit?"
- What the AI gave: A daily flow (start day, add fares and expenses, end day), the pages (Today, History, Summary, Settings), how each part maps to the six topics, and one renter/owner setting with one computeNet function. Installments were left out.
- What we checked or changed: We kept the renter/owner setting and left out installments. [add if you talked to a real driver about how they pay a boundary]


## Entry 2: 2026-12-14 (Setup help)
- Member: Ariel Cristian Romano
- Tool: Claude
- Prompt: "what database is used here?", "how?" (installing Node.js), "how does ai_log works?", "does it not automatically does the input works?"
- What the AI gave: An explanation of SQLite and its three tables, steps to install Node.js 22.13 or newer and run `npm install` and `npm start`, and how to write AI_LOG entries by hand.
- What we checked or changed: [add what you ran, and any error you had to fix]

## Entry 3: 2026-12-14 (Planning and branding)
- Member: Eric Milan Tucoyo
- Tool: Copilot SDK in VS Code
- Prompt: Update the PasadaBook branding using the supplied logo and refine its placement and appearance.
- What the AI gave: Logo integration and visual refinements for the app header and branding.
- What we checked or changed: Reviewed the logo in the interface and adjusted its size, placement, and background treatment based on feedback.

## Entry 4: [date not recorded] (Today screen and entry controls)
- Member: Mark Dave Tamala
- Tool: Copilot SDK in VS Code
- Prompt: Improve the Today screen, fare and expense entry controls, and how recent entries are displayed.
- What the AI gave: A more compact daily dashboard with clearer fare/expense controls and recent-entry feedback.
- What we checked or changed: Iterated on the layout, entry actions, undo behavior, amount alignment, and row dividers.

## Entry 5: [date not recorded] (History and full entries)
- Member: Mark Dave Tamala
- Tool: Copilot SDK in VS Code
- Prompt: Show only the latest five entries on Today and provide a separate view for all entries.
- What the AI gave: A Recent entries section and a dedicated entries route with filters and navigation back.
- What we checked or changed: Checked the route and filter behavior and adjusted the back link and placement of end/delete-day actions.

## Entry 6: [date not recorded] (Summary charts)
- Member: Gerald Maynocao
- Tool: Copilot SDK in VS Code
- Prompt: Add weekly and monthly line graphs to Summary and make the axis labels clear.
- What the AI gave: Weekly daily values and monthly weekly aggregates, with money labels on the Y-axis.
- What we checked or changed: Adjusted chart point and X-axis label alignment, including the weekday labels.

## Entry 7: [date not recorded] (Editable username)
- Member: Eric Milan Tucoyo
- Tool: Copilot SDK in VS Code
- Prompt: Let the user change their name in Settings, persist it, and show the updated name on Today.
- What the AI gave: A username settings field, server-side persistence and validation, and UI state updates.
- What we checked or changed: Added API coverage for successful updates and invalid or duplicate usernames; restarted the stale server after approval so it would load the updated backend code.

## Entry 8: 2026-12-18 (Preserving form input)
- Member: Ariel Cristian Romano
- Tool: Copilot SDK in VS Code
- Prompt: Keep typed form values from disappearing when the screen redraws.
- What the AI gave: Targeted DOM updates for History results and Settings save feedback.
- What we checked or changed: Kept the History filter and Settings form mounted during those updates; syntax checks and all eight project tests passed.

## Entry 9: 2026-12-18 (Green visual theme)
- Member: Mark Dave Tamala
- Tool: Copilot SDK in VS Code
- Prompt: Change the app color scheme to green shades.
- What the AI gave: A green-focused palette for interface accents and components.
- What we checked or changed: Applied the palette across the relevant styling and retained red for errors and destructive actions.

## Entry 10: 2026-12-18 (Logo and mobile navigation)
- Member: Gerald Maynocao
- Tool: Copilot SDK in VS Code
- Prompt: Use the supplied green PasadaBook artwork, show its icon in the burger menu, and remove the burger menu on mobile.
- What the AI gave: Separate logo assets for the header and sidebar, with mobile navigation using the bottom bar.
- What we checked or changed: Replaced the sidebar icon asset and hid the burger/sidebar controls below the mobile breakpoint.

## Entry 11: 2026-12-18 (Login form)
- Member: Gerald Maynocao
- Tool: Copilot SDK in VS Code
- Prompt: Remove the pre-typed username and password from the login interface.
- What the AI gave: Blank username and password fields without sample placeholder text.
- What we checked or changed: Removed both placeholders and ran JavaScript syntax and diff checks.


