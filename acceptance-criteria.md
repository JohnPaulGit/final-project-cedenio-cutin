# Acceptance Criteria

<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: Catalog Browsing

US1: As a small-scale farmer, I want to filter farming tools by category so that I can view only the type of equipment I need.

- AC1.1: Given I am on the equipment catalog page, when I select a category button (such as "Water Pumps"), then only tools in that category remain visible and each card displays its photo, name, and daily rental rate.
- AC1.2: Given no tools belong to the selected category, when I click that category button, then zero tool cards render and a "No equipment found" message appears.
- AC1.3: Given I open the catalog on a 360px mobile screen, when I view the filtered equipment grid, then tool cards stack in a single column without horizontal scrolling.

US2: As a small-scale farmer, I want to search farming tools by keyword so that I can find a specific tool by name.

- AC2.1: Given I am on the equipment catalog page, when I type a tool name (such as "Tiller") into the search bar, then only tools matching that keyword remain visible and non-matching tools are hidden.
- AC2.2: Given no tools match the keyword entered in the search bar, when the catalog updates, then zero tool cards render and a "No equipment found" message appears.
- AC2.3: Given I clear all text from the search bar, when the input becomes empty, then all available tools in the active category reappear.

US3: As a small-scale farmer, I want to filter farming tools by maximum daily rental rate so that I can find equipment within my budget.

- AC3.1: Given I am on the equipment catalog page, when I enter a maximum daily rental rate (such as "500"), then only tools priced at or below ₱500 per day remain visible.
- AC3.2: Given all listed tools cost more than the entered daily rate limit, when the catalog updates, then zero tool cards render and a "No equipment found" message appears.
- AC3.3: Given I enter ₱0 or a negative number in the daily rate limit field, when the input updates, then an inline error prompt appears and non-positive filter values are rejected.

### Feature: Tool Details

US4: As a small-scale farmer, I want to click thumbnail images to update the main equipment photo so that I can inspect the tool from different angles.

- AC4.1: Given I am on a tool's detail page with multiple photos, when I click a thumbnail image, then the main product photo updates to show the selected image.
- AC4.2: Given I click a thumbnail image, when the main product photo updates, then the selected thumbnail displays an active border highlight.
- AC4.3: Given a tool listing has only one photo, when I open its detail page, then the main product photo renders without empty or broken thumbnail placeholders.

US5: As a small-scale farmer, I want to view a tool's condition description so that I can check its working state before renting.

- AC5.1: Given I select an equipment card from the catalog, when the detail view opens, then I see the tool's name, category, daily rental rate in PHP, and condition description.
- AC5.2: Given a tool listing has no condition notes entered, when the detail view opens, then the condition section displays "No condition notes provided" instead of blank space.
- AC5.3: Given I am viewing a tool's detail page, when I click the back link, then I return to the equipment catalog view.

US6: As a small-scale farmer, I want to view a tool's pickup location card with a map pin so that I can verify where to collect the equipment.

- AC6.1: Given I am on a tool's detail page, when I view the pickup location card, then I see a map graphic with a location pin indicating the Bukidnon barangay or municipality pickup point.
- AC6.2: Given a tool listing omits a street address, when the pickup location card renders, then it displays the municipality pickup point beside the map pin without missing-text errors.
- AC6.3: Given I view the pickup location card on a 360px mobile screen, when the page renders, then the map graphic and pickup text fit inside the screen width without clipping.

### Feature: Rental Inquiries

US7: As a small-scale farmer, I want to submit a rental inquiry with the tool name, rental date, and short description so that I can request equipment from a local owner.

- AC7.1: Given I enter a valid tool name, rental date, and short description in the inquiry form, when I click submit, then the form clears and a confirmation message displays the requested tool name and rental date.
- AC7.2: Given I leave the tool name, rental date, or short description blank, when I click submit, then each blank required field is highlighted with an error border and submission is blocked.
- AC7.3: Given I enter only spaces in the short description field, when I click submit, then the description field is highlighted as invalid and submission is blocked.

US8: As a small-scale farmer, I want to list an idle farming tool with its daily rental rate so that nearby farmers can request to borrow it.

- AC8.1: Given I switch to the Lend view and enter a valid tool name, category, daily rental rate above ₱0, and pickup location, when I submit the listing form, then the new tool appears in the Rent catalog grid.
- AC8.2: Given I leave any required listing field blank, when I submit the listing form, then the missing field is highlighted with an error border and no tool is added to the catalog.
- AC8.3: Given I enter ₱0 or a negative number for the daily rental rate, when I submit the listing form, then an inline error message appears next to the rate field and submission is blocked.

US9: As a small-scale farmer, I want to view submitted rental inquiries so that I can check which borrowers requested my equipment.

- AC9.1: Given at least one valid rental inquiry has been submitted, when I open the Lend view via the Rent/Lend toggle, then I see each inquiry displaying the requested tool name, rental date, and short description.
- AC9.2: Given zero rental inquiries have been submitted, when I open the Lend view, then the inquiries section displays "No rental inquiries yet."
- AC9.3: Given a borrower submits a new inquiry in the Rent view, when I switch to the Lend view, then the newly submitted inquiry appears in the requests list.
