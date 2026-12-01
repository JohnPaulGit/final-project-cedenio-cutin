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
- **User story:** Homepage Structure ( index.html )
- **What I asked:** I asked the AI to help me structure the homepage of my project, including the header, and main content.
- **What the AI suggested:** The AI suggested a basic HTML structure with semantic tags for the header, and main content. It also recommended including a navigation bar and a hero section for the homepage.
- **What I changed or rejected, and why:** I accepted the AI's suggestions for the overall structure I, however, moved the hero, categories, and About Us sections out of header and then into main.
- **How I tested it:** I opened the HTML file in a browser to ensure that the structure was displayed correctly and that all links in the navigation bar were functional.
- **What I learned:** I learned how to handle both main content and header semantically in HTML.

## Entry 2: 27/11/2026
- **User story:** Homepage Structure (index.html)
- **What I asked:** I asked the AI to help me structure the homepage of my project, including the header and main content.
- **What the AI suggested:** The AI suggested a basic HTML structure with semantic tags for the header and main content. It also recommended including a navigation bar and a hero section for the homepage.
- **What I changed or rejected, and why:** I accepted the AI suggestions for the overall structure, but I adjusted the main content from the header so it would be more understandable.
- **How I tested it:** I opened the HTML file in a browser to ensure that the structure was displayed correctly and that all links in the navigation bar were functional.
- **What I learned:** I learned how to handle both main content and header semantically in HTML.

## Entry 3: 29/11/2026
- **User story:** US1: Filter farming tools by category
- **What I asked:** A step-by-step plan for US1, then simple code one small piece at a time across app.html, styles.css, and script.js.
- **What the AI suggested:** A tools array, category buttons in app.html, mobile-first CSS with a one-column grid, and later a simplified single selectCategory function using a for-of loop.
- **What I changed or rejected, and why:** I rejected the filter, forEach, and addEventListener version and later removed extra helper functions so everything stays in one simple loop I can explain. I also used app.html instead of catalog.html and created images/placeholder.svg since I have no tool photos yet.
- **How I tested it:** AC1.1, AC1.2, and AC1.3 all passed by clicking Water Pumps and Sprayers and checking the 360px mobile width in browser DevTools.
- **What I learned:** A plain for-of loop with an if statement does the same job as filter and forEach, and is much easier to explain.

## Entry 4: 30/11/2026
- **User story:** US2: Search farming tools by keyword
- **What I asked:** A step-by-step plan and simple code to add keyword search to app.html, styles.css, and script.js, while comparing suggestions from Gemini and Claude.
- **What the AI suggested:** Adding a label and search input with oninput in app.html, combining category and keyword checks inside one showTools function in script.js, and styling the search bar with a 400px max width in styles.css.
- **What I changed or rejected, and why:** I chose the shorter showTools version that reads the search box value directly instead of creating an extra searchKeyword variable and searchTools function. I also skipped the active button highlight since no acceptance criterion requires it, and kept the 400px max width so the box does not stretch too wide on a laptop.
- **How I tested it:** AC2.1 passed when typing Tiller showed only the 3 tillers. AC2.2 passed when typing xyz showed zero cards and the no equipment found message. AC2.3 passed when clearing the search box under Water Pumps brought back only the 3 pumps, and AC1.3 still passed at 360px.
- **What I learned:** Combining the category check and keyword check with && inside one loop filters both at the same time, and an empty search input automatically matches every tool name.

## Entry 5: 02/12/2026
- **User story:** US3: Filter farming tools by maximum daily rental rate
- **What I asked:** A short step-by-step plan and simple code to add a max daily rate filter with zero and negative number validation across app.html, script.js, and styles.css.
- **What the AI suggested:** Adding a number input and hidden error message in app.html, checking the budget and non-positive values inside the existing showTools function in script.js, and sharing input styles plus red error styling in styles.css.
- **What I changed or rejected, and why:** I kept all filtering inside the single showTools loop instead of writing separate functions, and I skipped the HTML min attribute so JavaScript handles the error message directly.
- **How I tested it:** AC3.1 passed when entering 500 showed only the 4 tools priced at 500 or below. AC3.2 passed when entering 100 showed zero cards and the no equipment found message. AC3.3 passed when entering 0 and -50 showed the red border and error text while rejecting the filter. Mobile layout also passed at 360px with no horizontal scroll.
- **What I learned:** Reading the input value as text first lets me separate an empty box from zero, and classList.toggle makes adding and removing error styles simple.