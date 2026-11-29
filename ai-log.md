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
- **What I changed or rejected, and why:** I accepted the AI's suggestions for the overall structure but I adjusted the main content from the header so it would be more understandable.
- **How I tested it:** I opened the HTML file in a browser to ensure that the structure was displayed correctly and that all links in the navigation bar were functional.
- **What I learned:** I learned how to handle both main content and header semantically in HTML.

## Entry 2: [29/11/2026]
- **User story:** US1: Filter farming tools by category
- **What I asked:** A step-by-step plan for US1, then the code one small piece at a time. When the JavaScript was too hard to explain, I asked for a beginner-friendly version.
- **What the AI suggested:** A `tools` array, the page structure in `app.html`, and filter code in `script.js`, then a simpler version with an `if`, a `for` loop, and small functions. It also gave mobile-first CSS with a one-column grid.
- **What I changed or rejected, and why:** I rejected the `filter`/`forEach`/`addEventListener` version because I could not explain callbacks yet, and used the plain loop instead. I used `app.html` instead of the AI's `catalog.html`, and made `images/placeholder.svg` because I have no tool photos. I kept the tools and rates as given. [Add anything else you changed.]
- **How I tested it:** AC1.1, AC1.2 and AC1.3 passed at 360px via inspect by adjusting the width of the browser window.
- **What I learned:** A plain `for` loop with an `if` and small functions does the same job as `filter` and `forEach`, and is easier to explain.