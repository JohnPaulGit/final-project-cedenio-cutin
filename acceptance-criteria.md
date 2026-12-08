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

US2: As a small-scale farmer, I want to search farming tools by keyword so that I can locate a specific tool by name.
- AC2.1: Given I am on the equipment catalog page, when I type a tool name (such as "Tiller") into the search bar, then only tools matching that keyword remain visible and non-matching tools are hidden.
- AC2.2: Given no tools match the keyword entered in the search bar, when the catalog updates, then zero tool cards render and a "No equipment found" message appears.
- AC2.3: Given I clear all text from the search bar, when the input becomes empty, then tools in the active category that meet any other active filters reappear.

US3: As a small-scale farmer, I want to filter farming tools by maximum daily rental rate so that I can find equipment within my budget.
- AC3.1: Given I am on the equipment catalog page, when I enter a maximum daily rental rate (such as "500"), then only tools priced at or below ₱500 per day remain visible.
- AC3.2: Given all listed tools cost more than the entered daily rate limit, when the catalog updates, then zero tool cards render and a "No equipment found" message appears.
- AC3.3: Given I enter ₱0 or a negative number in the daily rate limit field, when the input updates, then an inline error prompt appears and non-positive filter values are rejected.

### Feature: Tool Details

US4: As a small-scale farmer, I want to view a distinct real photo for each sample tool and select thumbnails when more photos are available so that I can recognize equipment before renting.
- AC4.1: Given I view the sample tools in the catalog, when their cards load, then each tool shows a relevant real photo that is different from the photos used by the other sample tools.
- AC4.2: Given I open the Large Power Tiller detail page, when I select either of its two photo thumbnails, then the main photo changes to that view and the selected thumbnail is highlighted.
- AC4.3: Given a tool listing has only one photo, when I open its detail page, then the main product photo renders without empty or broken thumbnail placeholders.

US5: As a small-scale farmer, I want to view a tool's condition description so that I can check its working state before renting.
- AC5.1: Given I select an equipment card from the catalog, when the detail view opens, then I see the tool's name, category, daily rental rate in PHP, and condition description.
- AC5.2: Given a tool listing has no condition notes entered, when the detail view opens, then the condition section displays "No condition notes provided" instead of blank space.
- AC5.3: Given I am viewing a tool's detail page, when I click the back link, then I return to the equipment catalog view.

US6: As a small-scale farmer, I want to view a tool's pickup location card with a map pin so that I can verify where to collect the equipment.
- AC6.1: Given I am viewing a tool's detail page on a screen at least 760px wide, when the page loads, then the photo, category, and condition appear in the left column while the pickup location and request-to-rent sections appear in the right column, with a map pin shown in the pickup section.
- AC6.2: Given a tool listing omits a street address, when the pickup location card renders, then it displays the municipality pickup point beside the map pin without missing-text errors.
- AC6.3: Given I view the pickup location card on a 360px mobile screen, when the page renders, then the map graphic and pickup text fit inside the screen width without clipping.

### Feature: Equipment Rental

US7: As a small-scale farmer, I want to request a tool for a date range and see an estimated total so that I can plan how long I need it and what it may cost.
- AC7.1: Given I enter a valid start date, end date, and request description, when I view the estimate, then it counts both dates inclusively and multiplies the duration by the daily rate; when I submit, the confirmation shows the tool, date range, duration, and estimate.
- AC7.2: Given I leave a required date or description blank, choose a start date before today, or choose an end date before the start date, when I submit, then the invalid fields are highlighted and the request is not saved.
- AC7.3: Given I enter only spaces in the request details field, when I click submit, then the field is highlighted as invalid and submission is blocked.

US8: As a small-scale farmer, I want to list an idle farming tool with photos, a description, and pickup details so that nearby farmers can review it and request to borrow it.
- AC8.1: Given I am on the Lend page and enter a valid tool name, category, daily rental rate above ₱0, pickup municipality, and optional description, when I submit the listing form, then the new tool appears in the equipment catalog grid and its detail page displays the entered description and pickup location.
- AC8.2: Given I leave any required listing field blank, when I submit the listing form, then the missing field is highlighted with an error border and no tool is added to the catalog.
- AC8.3: Given I enter ₱0 or a negative number for the daily rental rate, when I submit the listing form, then an inline error message appears next to the rate field and submission is blocked.
- AC8.4: Given I open the Lend page, when I have not selected photos or have selected up to 5 valid photos, then I see five gallery slots, selected photos appear in order, and unused slots stay blank; a listing without uploaded photos uses a real category photo. When I select more than 5 photos or exceed 3 MB total, an error appears and the listing is not saved.

US9: As a tool owner, I want to manage submitted rental inquiries so that I can track requests through acceptance, decline, and return of the tool.
- AC9.1: Given a new rental inquiry has been submitted, when I open the Lend page, then it shows the tool, date range, duration, request details, estimated total, and status; pending requests offer Accept and Decline, while accepted requests offer Mark as returned.
- AC9.2: Given no rental inquiries have been submitted, when I open the Lend page, then the active requests section displays "No rental inquiries yet."
- AC9.3: Given I accept or decline a pending request, or mark an accepted request as returned, when the status is saved, then the request moves to the correct active or history section and retains that status after reload; these local demo actions do not notify the borrower.
- AC9.4: Given browser storage cannot save a status change, when I choose an action, then an error appears and the request keeps its previous status.
