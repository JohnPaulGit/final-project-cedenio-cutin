# AI Log

<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: 27/11/2026

- **User story:** None (Homepage): structure of index.html
- **What I asked:** A plan and code for the homepage structure: header, nav, hero, categories, and About Us.
- **What the AI suggested:** Claude gave a 5-step plan: a `<header>` with the site name and a `<nav>` (Rent, Lend, About Us), and a `<main>` with a hero section, a category list, and an About Us section.
- **What I changed or rejected, and why:** I used the nav links and text as given. My first version had the hero, categories, and About Us sections inside `<header>`, and `<header>` inside `<main>`. After Claude's review, I moved the sections into `<main>`, so `<header>` and `<main>` are separate blocks. Rent and Lend both open app.html until US8.
- **How I tested it:** I opened index.html in a browser and checked that the page displays correctly and that the nav links work.
- **What I learned:** `<header>` holds the site name and nav, and `<main>` holds the page content.

## Entry 2: 29/11/2026

- **User story:** US1: Filter farming tools by category
- **What I asked:** A step-by-step plan for US1, then code in small pieces for app.html, styles.css, and script.js. I asked for a different version when I could not explain the first JavaScript.
- **What the AI suggested:** Claude: a `tools` array, category buttons, and a filter using `filter`, `forEach`, and `addEventListener`, then a `for` loop with helper functions. Gemini: one `selectCategory` function with a `for...of` loop and an `if`, and CSS with a one-column grid (3 columns from 600px).
- **What I changed or rejected, and why:** I rejected the `filter`/`forEach`/`addEventListener` version because I could not explain how callbacks work. I used Gemini's single function, which removed the helper functions and the separate no-results line. The first plan named the page `catalog.html`, but my App page is `app.html`, so I used `app.html`. I made `images/placeholder.svg` because I have no tool photos, and I kept the tools and rates as given.
- **How I tested it:** AC1.1, AC1.2, and AC1.3 passed. I clicked Water Pumps and Sprayers and checked the 360px width in browser via inspect.
- **What I learned:** A `for...of` loop with an `if` does the same job as `filter` and `forEach`, and I can explain each line.

## Entry 3: 30/11/2026

- **User story:** US2: Search farming tools by keyword
- **What I asked:** A plan and code to add keyword search to app.html, styles.css, and script.js. I compared Claude's and Gemini's versions.
- **What the AI suggested:** A label and search box with `oninput` in app.html, one `showTools()` function in script.js that checks category and keyword together, and a search box style with a 400px maximum width in styles.css.
- **What I changed or rejected, and why:** I chose Gemini's shorter `showTools()`, which reads the search box directly, instead of Claude's `searchKeyword` variable and `searchTools()` function. I skipped the active-button highlight because no AC requires it. I kept the 400px maximum width so the box does not stretch across a laptop screen.
- **How I tested it:** AC2.1 passed: "Tiller" showed only the 3 tillers. AC2.2 passed: "xyz" showed zero cards and "No equipment found". AC2.3 passed: clearing the box under Water Pumps brought back the 3 pumps. AC1.3 still passed at 360px.
- **What I learned:** `&&` lets one loop check the category and the keyword together, and an empty search box matches every tool name.

## Entry 4: 02/12/2026

- **User story:** US3: Filter farming tools by maximum daily rental rate
- **What I asked:** A plan and code for a maximum daily rate filter that rejects 0 and negative numbers, in app.html, script.js, and styles.css. I compared Claude's and Gemini's plans.
- **What the AI suggested:** Claude: a number box with a hidden error line in app.html, and an empty box meaning no limit. Gemini: the budget check inside `showTools()` and the red error styles in script.js and styles.css.
- **What I changed or rejected, and why:** I proposed two boxes (minimum and maximum), then kept one maximum box, because US3 and AC3.1 to AC3.3 say "maximum" and a minimum of ₱0 is already covered. I kept all filtering in the single `showTools()` loop instead of adding functions, and skipped the HTML `min` attribute so JavaScript shows the error. Claude's review found that `.error-text` was unused because the error line had no class, so I added `class="error-text"` to it.
- **How I tested it:** AC3.1 passed: 500 showed the 4 tools at ₱500 or below. AC3.2 passed: 100 showed zero cards and "No equipment found". AC3.3 passed: 0 and -50 showed the error text and red border and did not filter. AC1.3 still passed at 360px.
- **What I learned:** Reading the box value as text lets me tell an empty box from 0, and `classList.toggle` adds and removes the error style.

## Entry 5: 04/12/2026

- **User story:** US4: Click thumbnail images to update the main equipment photo
- **What I asked:** A plan and code for a detail page where clicking a thumbnail changes the main photo, then a review and fix when clicking thumbnails did not update the photo. I compared Claude's plan with Gemini's.
- **What the AI suggested:** Claude: extra placeholder photos, a `photos` list per tool, and card links to `detail.html?id=...`. Gemini: the detail page, the thumbnail buttons, and the thumbnail CSS.
- **What I changed or rejected, and why:** I replaced `image` with `photos` so each tool's photos live in one place, and kept one `script.js` with `if` guards so `detail.html` does not error on catalog code. I used a plain `for...of` loop instead of `.find()` because I cannot explain callbacks yet. A wrong id showed the Rotary Tiller with no warning, so I made it show "Tool not found". I added `role="group"`, `aria-label`, and `aria-pressed` so screen readers know which thumbnail is selected.
- **How I tested it:** I checked each result against the acceptance criteria of US4. AC4.1 passed: clicking a thumbnail changed the main photo. AC4.2 passed: the clicked thumbnail had the active border. AC4.3 passed: the Diesel Generator showed one photo and no thumbnails.
- **What I learned:** `URLSearchParams` reads the tool id from the address, and `Number()` makes it match `tool.id`.

## Entry 6: 04/12/2026

- **User story:** US5: View a tool's condition description
- **What I asked:** A plan and code to show each tool's category, daily rate, condition notes, and a back link on `detail.html`.
- **What the AI suggested:** Add a `condition` field to each tool in `script.js`, add a `#tool-info` block and `.back-link` in `detail.html`, show `"No condition notes provided"` when `condition` is blank, and style the block in `styles.css`.
- **What I changed or rejected, and why:** Removed an extra nested `<main>` tag in `detail.html` after review. Filled `condition` on Tool 1 and left `condition: ""` on Tools 2–9 to test the empty-notes fallback. Kept the JS and CSS as given after checking that `#tool-info` hides when a tool ID is invalid.
- **How I tested it:** AC5.1 passed: Tool 1 showed name, category, rate (`₱700 / day`), and condition text. AC5.2 passed: tools with `condition: ""` showed `"No condition notes provided"`. AC5.3 passed: clicking `← Back to Catalog` returned to `app.html`.
- **What I learned:** `.trim()` removes blank spaces before checking if text is empty, and hiding `#tool-info` hides all detail sections at once on an invalid ID.

## Entry 7: 04/12/2026

- **User story:** US6: View a tool's pickup location card with a map pin
- **What I asked:** Step-by-step code to add a pickup location card with a map pin to `detail.html`, `script.js`, and `styles.css`.
- **What the AI suggested:** A `pickupLocations` coordinate object and `municipality`/`streetAddress` fields in `script.js`, a `.pickup-card` section with an OpenStreetMap `<iframe>` inside `#tool-info` in `detail.html`, JS to build the embed URL and omit blank street addresses, and mobile CSS in `styles.css`.
- **What I changed or rejected, and why:** Set all 9 tools to `"Manolo Fortich, Bukidnon"` instead of mixing four municipalities, and cleared `streetAddress` to test AC6.2. Updated AC6.1 wording in `acceptance-criteria.md`. Kept the `<iframe>` and CSS as given after checking that `.pickup-card` hides inside `#tool-info` on invalid IDs.
- **How I tested it:** AC6.1 passed: each tool displayed the map with a pin at Manolo Fortich. AC6.2 passed: with `streetAddress` empty, `#tool-pickup` showed only `Manolo Fortich, Bukidnon` with no stray comma or error. AC6.3 passed: at 360px width in Inspect, the map and text fit without clipping. Also tested `detail.html?id=999`, which showed `"Tool not found"` and hid the card.
- **What I learned:** OpenStreetMap's embed URL uses `lng,lat` for `bbox` and `lat,lng` for `marker`, and `width: 100%` keeps an `<iframe>` inside a 360px screen.

## Entry 8: 07/12/2026

- **User story:** US7, US8, US9: Equipment Rental (submit a rental inquiry, list an idle tool, view submitted inquiries)
- **What I asked:** A plan to move the inquiry form onto a tool's detail page with a fixed (non-editable) tool name, add a separate `lend.html` page for listing a tool with photo uploads and a pickup municipality, and show submitted inquiries on that same page. I also asked to keep the feature under one heading and shorten US7 and US8's wording.
- **What the AI suggested:** Gemini first suggested moving the inquiry form to a tool's detail page with a pre-filled name and splitting tool listing onto its own page. Claude then built shared `loadList`/`saveList` functions so tools and inquiries persist in `localStorage` across `app.html`, `detail.html`, and `lend.html`; moved `currentTool` to the top of `script.js` so `submitInquiry()` could read it too; used `<select>` dropdowns for category and pickup municipality instead of typed text, so they always match the catalog buttons and `pickupLocations` exactly; and used `FileReader` with a counter to read several uploaded photos before saving a new listing.
- **What I changed or rejected, and why:** I rejected adding a user login and an online payment method, since the project has no backend to support either and nothing in the brief asks for them; the same browser already acts as both borrower and lender through `localStorage`, which does the job a login would have done. I kept the feature under one "Equipment Rental" heading instead of splitting it, since every other project in class uses three features. I shortened US7 and US8 to drop their field lists, since the acceptance criteria already name the required fields. I left `streetAddress` blank on every new listing, reusing the "municipality only" fallback already built for US6.
- **How I tested it:** AC7.1-AC7.3, AC8.1-AC8.3, and AC9.1-AC9.3 all passed. I specifically tested photo uploads finishing out of order (a later file loading faster than an earlier one) and confirmed the saved photo order still matched the order I picked them in. I also opened a newly lent tool's own detail page and confirmed its photos, condition, and map pin all worked using the same code already built for US4-US6, with no changes needed there.
- **What I learned:** reading a file with `FileReader` does not finish on the same line that starts it, so code that needs the result has to run inside `reader.onload` instead of on the next line; and declaring `let i` inside a `for` loop gives each pass of the loop its own separate `i`, which matters when several file reads finish at different times.
