## Project Overview

This project is a static front-end clone of the YouTube home page, built with plain HTML and CSS. There is no JavaScript or backend logic; all behavior is visual and layout‑only.

## File: index.html

- **Page setup**
  - Declares the document type and language.
  - Sets character encoding to UTF‑8 and a responsive viewport.
  - Links the main stylesheet `style.css`.
  - Loads Google Material Icons and sets a favicon from `./Assets/favicon.png`.

- **Navbar (`.navbar`)**
  - **Logo section (`.logo`)**: contains a Material Icons "menu" icon and the YouTube logo image from `./Assets/youtube-ar21.svg`.
  - **Search bar (`.searchbar`)**:
    - Form with a text input and a button containing a search icon image (`./Assets/search.svg`).
    - Separate circular voice search button with a Material Icons `mic` icon.
  - **Navigation actions (`.navigation`)**:
    - `Create` button with a `add` icon.
    - `Notifications` bell icon button.
    - `Login` button styled as an outlined call‑to‑action.
    - `Profile` button intended to show a user avatar (image is defined in CSS as a background).

- **Main body layout (`.mainbody`)**
  - Split into a left sidebar (`.categories`) and main content (`<main>`).

- **Sidebar (`.categories`)**
  - Organized into multiple `.category-section` blocks.
  - **Home / Shorts**: quick navigation entries with icons.
  - **Subscriptions**:
    - Title row (`Subscriptions` with arrow icon).
    - Several `.subscriptions` rows, each with a small channel profile image (e.g., `MDM Sketch Comedy`, `Zaio`, `Man City`, etc.) loaded from `./Assets/*.jpg`.
    - “Show more” row with a down arrow.
  - **You section**:
    - Title `You` row.
    - Links such as `History`, `Playlists`, `Watch later`, `Liked videos`, `Your videos`, `Downloads`, and `See more`, each paired with an appropriate Material Icon.
  - **Explore section**:
    - Title `Explore`.
    - Links for `Music`, `Gaming`, `News`, and `Show more`.
  - **More from YouTube section**:
    - Title row.
    - Links like `YouTube Premium`, `YouTube Studio`, `YouTube Music`, and `YouTube Kids`, with icons whose colors are later styled in CSS.
  - **Settings & help section**:
    - Links: `Settings`, `Report history`, `Help`, `Send feedback`.
  - **Footer (`.categories-footer`)**:
    - Two blocks of small informational links (About, Press, Copyright, etc.).
    - A copyright line: `© 2026 zaio YouTube Clone`.

- **Main content (`<main>`)**
  - **Filter bar (`.filter-bar`)**
    - Horizontally scrollable button list of topics (Music, clubs, leagues, Mixes, Podcasts, Skills, Live, All).
    - Uses ARIA roles (`role="tablist"` and `role="tab"`) to describe them semantically.
    - Last button uses a right‑arrow Material Icon to indicate more categories.
  - **Video grid (`.videos` → `.video-grid`)**
    - Contains multiple `.video` cards, each representing one YouTube‑style recommendation.
    - Each card structure:
      - `.thumbnail`: wrapper with an `<img>` showing the video thumbnail (hosted on YouTube).
      - `.details`: horizontal row with:
        - `.profile` avatar image (channel picture stored under `./Assets/...`).
        - `.video-details`:
          - `<p>` with video title.
          - `.posted-by` containing:
            - Channel name.
            - `.view-date` that shows view count and the age of the video (`views • time ago`).
    - The list includes a mix of football, music, comedy, and coding videos (e.g. PSG vs Chelsea highlights, Major League DJz mix, React/Python tutorials, popular songs like “Despacito” and “Uptown Funk”).

## File: style.css

- **Global styles**
  - Imports the `Roboto` font from Google Fonts.
  - Resets `margin`, `padding`, and sets `box-sizing: border-box` for all elements.
  - Sets `body` font to `Roboto` and full height.

- **Navbar layout (`.navbar`, `.logo`, `.searchbar`, `.navigation`)**
  - `.navbar` is a horizontal flex container, spaced with `justify-content: space-between`, vertically centered, and fixed height (56px) with horizontal padding.
  - `.logo` aligns the menu icon and YouTube logo with a gap.
  - `#menu` icon is clickable and slightly larger.
  - `.youtube-logo` is fixed‑height and clickable.
  - `.searchbar` is a flex container taking 40% width, holding:
    - `.search` form as a flex row.
    - Text input styled with rounded left corners; search button with matching right rounded corners and a light background.
    - The search button image is constrained to 20px width.
  - `.voice-search` is a circular button with grey background and a mic icon.
  - `.navigation` aligns `Create`, `Notifications`, `Login`, and `Profile` buttons with consistent gaps.
  - `.create` button: pill‑shaped, grey background, used as a “chip” style button with icon and label.
  - `.notifications` is icon‑only, transparent background.
  - `.login-button` is an outlined blue button with rounded corners and medium weight text.
  - `.profile` is a circular button whose background image is `./Assets/profile.jpg`, filling the circle via `background-size: cover`.
  - General `button:hover` sets a light grey hover background; `.notifications:hover` keeps it transparent.

- **Main layout (`.mainbody`, `.categories`, `main`)**
  - `.mainbody` is a flex row, so sidebar and content sit side by side.
  - `.categories` (sidebar):
    - Fixed width (240px) and full height minus navbar (`calc(100vh - 56px)`).
    - Scrollable vertically with top padding and `Roboto` font.
  - `.category-section`:
    - Vertical list, separated by a light bottom border and vertical padding.
  - `.category` rows:
    - Flex rows aligning icon and text with a 24px gap, padded sides, and small font.
    - Cursor changes to pointer and they use Material Icons styled to a grey color.
  - `.subscriptions`:
    - Similar to `.category` but for channel rows, with a smaller 24px circular image and 20px gap.
    - Both `.category` and `.subscriptions` get a light background on hover.
  - `.category h2` headings are styled smaller, medium weight, and grey.
  - Icon color tweaks: `#premium`, `#studio`, `#music`, and `#kids` are set to red (`#FF0000`).
  - `main` is a vertical flex container with full viewport height to hold the filter bar and video list.

- **Filter bar (`.filter-bar`)**
  - Horizontal flex container with gaps, small padding and fixed height (56px).
  - Supports horizontal scrolling (`overflow-x: auto`) and no wrapping (`white-space: nowrap`), mimicking YouTube’s category chips.
  - Buttons are pill‑shaped chips with light grey background and medium weight text; hover darkens the background.
  - The last button is styled as a circular icon button (for the right arrow) with custom padding and font size.

- **Footer styles (`.categories-footer`, `.footer-section`, `.copyright`)**
  - Footer has reduced font size and muted color.
  - `.footer-section` uses flex wrap with small gaps between items.
  - Each span is clickable (`cursor: pointer`).
  - `.copyright` uses even smaller, lighter grey text.

- **Videos grid (`.videos`, `.video-grid`, `.video`, `.thumbnail`, `.details`)**
  - `.videos`:
    - Takes remaining width next to the sidebar (`calc(100vw - 240px)`).
    - Light grey background and padding.
    - Vertically scrollable so many videos can be shown.
  - `.video-grid`:
    - Uses CSS Grid with 4 equal‑width columns and consistent gaps.
  - `.video`:
    - Entire card is clickable (`cursor: pointer`).
    - On hover, scales up slightly and adds a drop shadow to simulate elevation.
  - `.thumbnail`:
    - Maintains a 16:9 aspect ratio via `padding-top: 56.25%` and absolutely positioned `<img>`.
    - Thumbnail images fill the container and are rounded (`border-radius: 12px`).
  - `.details`:
    - Horizontal flex layout separating profile image and details.
  - `.profile img`:
    - Circular 36x36px avatars for channels.
  - `.video-details p`:
    - Title text with 14px font, medium weight, and tighter line height.
  - `.posted-by`:
    - Smaller, grey text showing channel name and view/date meta.

- **Commented‑out legacy styles**
  - Several large CSS blocks at the bottom are commented out.
  - These appear to be earlier iterations of the layout for `.videos`, `.video-grid`, and `.mainbody`, kept as reference but not currently applied.

## Summary

The codebase statically recreates the YouTube homepage layout using semantic HTML, Material Icons, and modern CSS layout techniques (flexbox and grid). All interactivity is visual only (hover effects, scrolling); there is no dynamic behavior, state, or JavaScript.
