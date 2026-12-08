# AniLend

AniLend is a small equipment-sharing demo for farmers in Bukidnon. Browse tools,
check pickup details, request a rental, or list equipment you are not using.

## Problem

- Small-scale farmers may need equipment for short periods but cannot justify
  buying every tool they use.
- Farmers with idle equipment need a simple way to make it visible to nearby
  borrowers.

## Target Users

- Small-scale farmers looking to rent equipment
- Farmers who want to lend idle tools

## Solution

Farmers can browse and filter local equipment, view its condition and pickup
location, and submit rental inquiries. Owners can add tools, photos,
descriptions, rates, condition notes, and pickup municipalities.

## Main Feature

Connect farmers who need equipment with nearby farmers who have tools to lend.

## Pages

- Homepage: Introduction and category links.
- Catalog (`app.html`): Search, category and rate filters for available tools.
- Tool details (`pages/detail.html`): Equipment information, pickup map, and a
  date-range rental request with an inclusive duration and cost estimate.
- Lend (`pages/lend.html`): Add equipment with a five-photo gallery, description,
  rate, and pickup municipality; accept or decline requests and mark accepted
  rentals as returned.

## Team

- Student project

## Live Link

Not deployed yet.

## Run locally

Open `index.html` in a browser. Listings and rental inquiries are stored in that
browser's local storage, so this demo does not sync data between devices or
browsers. Uploaded photos are stored locally in the same browser.

## Scope and limitations

AniLend is a front-end demonstration, not a live rental service. Borrower
requests and owner status changes are stored only in the current browser; the
prototype has no accounts, backend, or cross-device synchronization. Accepting,
declining, or marking a request as returned does not contact or notify the
borrower. Date ranges and rental totals are estimates only: AniLend does not
check equipment availability, process payments, or provide chat or
notifications. A real service would need secure server-side data, identity,
communication, and payment integrations.

## Tool photo credits

These sample tool photos are distributed under their listed licenses. The local
copies are resized versions for the interface:

- "Rotary Tiller." by DakilAuctioneers, via [Flickr](https://www.flickr.com/photos/29694550@N06/21599205722), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Power Tiller = 耕うん機" by JIRCAS, via [Flickr](https://www.flickr.com/photos/148158860@N03/36660971136), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Powerful axial pump lifting water from the irrigation canal" by water.alternatives, via [Flickr](https://www.flickr.com/photos/143925215@N04/37275843605), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "The tiller adds a dash of colour to the scene" by shankar s., via [Flickr](https://www.flickr.com/photos/77742560@N06/46049999882), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "These Cattle Egrets are waiting for small animals which may be unearthed by the tiller" by shankar s., via [Flickr](https://www.flickr.com/photos/77742560@N06/31160822547), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "20111209-NRCS-LSC-0158" by USDAgov, via [Flickr](https://www.flickr.com/photos/41284017@N08/6502420167), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "submersible pump~hydropower plant" by hydropower plant spare parts, via [Flickr](https://www.flickr.com/photos/155465643@N06/24705789557), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Propane Generator - Champion 3800-Watt Dual Fuel RV Ready Portable Generator" by QuietHut, via [Flickr](https://www.flickr.com/photos/154900222@N05/46397191342), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Honda EU7000IS Inverter Generator" by QuietHut, via [Flickr](https://www.flickr.com/photos/154900222@N05/40229947292), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "Diesel generators at ATR" by Idaho National Laboratory, via [Flickr](https://www.flickr.com/photos/30369883@N03/9193594289), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- "1960. Backpack sprayer used to treat blister rust with Actidione. Control spray test at Oregon State University, Corvallis, Oregon." by USDA Forest Service, via [Flickr](https://www.flickr.com/photos/151887236@N05/46216108454), [Public Domain Mark 1.0](https://creativecommons.org/publicdomain/mark/1.0/).

User-uploaded listing photos are supplied by the listing owner.
