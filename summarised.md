# Script Summary

This project is a small three-page birthday experience:

- `index.html` uses `script.js`
- `cause.html` uses `cause.js`
- `last.html` is the destination page after the second interaction sequence

## `script.js`

This script powers the first landing page and creates the initial interactive birthday greeting.

### Global elements and state

- Selects `.cursor` and moves it to follow the mouse pointer.
- Selects `.greeting` and fills it with text one character at a time.
- Uses a `floatingElements` list containing emoji used for animated decorations.
- Depends on GSAP for animation calls.

### Functions

#### `typeGreeting()`

- Implements a typing effect for the greeting message.
- Adds one character at a time to the `.greeting` element.
- Uses `setTimeout` to continue typing every 100ms until the full message is shown.

#### `createFloating()`

- Creates a floating decorative emoji element.
- Randomly chooses one emoji from the `floatingElements` array.
- Randomizes position and font size.
- Appends the element to `document.body`.
- Animates it upward and sideways with GSAP.
- Removes the element when the animation finishes.

### Page behavior

- On `mousemove`, the custom cursor follows the pointer.
- On window `load`:
  - animates the `h1` title into view,
  - animates the `.cta-button`,
  - starts the greeting typing effect,
  - starts spawning floating emoji every second.
- On `.cta-button` hover:
  - scales the button up on enter,
  - scales it back down on leave.
- On `.cta-button` click:
  - fades out the page,
  - redirects to `cause.html`.

## `cause.js`

This script powers the second page, where the page reveals a sequence of “reasons” and eventually sends the user to the final page.

### Global elements and state

- Defines a `reasons` array of objects.
- Each reason object contains:
  - `text`
  - `emoji`
  - `gif`
- Tracks the current item with `currentReasonIndex`.
- Selects:
  - `#reasons-container`
  - `.shuffle-button`
  - `.reason-counter`
- Uses `isTransitioning` to prevent overlapping animations/clicks.
- Depends on GSAP for animation calls.

### Functions

#### `createReasonCard(reason)`

- Builds a new `.reason-card` element for one reason entry.
- Creates:
  - a `.reason-text` block with the emoji and text,
  - a `.gif-overlay` block containing the matching GIF.
- Animates the card into view with GSAP.
- Returns the completed card element.

#### `displayNewReason()`

- Main controller for revealing reasons one by one.
- Stops immediately if a transition is already in progress.
- If there are still reasons left:
  - creates the next reason card,
  - appends it to `#reasons-container`,
  - updates the counter text,
  - increments `currentReasonIndex`,
  - creates a floating decoration,
  - unlocks interaction again after a short delay.
- When the last reason is shown:
  - animates the shuffle button,
  - changes the button text to `Enter Our Storylane 💫`,
  - adds the `story-mode` class,
  - replaces the button action with a fade-out redirect to `last.html`.
- If the reasons are already exhausted, it falls back to `#storylane`.

#### `createFloatingElement()`

- Creates one floating decorative emoji element.
- Chooses from `['🌸', '✨', '💖', '🦋', '⭐']`.
- Randomizes position and font size.
- Appends it to `document.body`.
- Animates it upward with GSAP and removes it when done.

### Page behavior

- On `.shuffle-button` click:
  - briefly scales the button,
  - reveals the next reason card.
- On `mousemove`:
  - moves `.custom-cursor` to follow the pointer using GSAP.
- Starts spawning floating emoji every 2 seconds.

## Overall flow

1. User opens `index.html`.
2. `script.js` animates the title, types the greeting, and shows floating decorations.
3. Clicking the button fades the page out and opens `cause.html`.
4. `cause.js` reveals one reason at a time with animation and GIF overlays.
5. After the last reason, the button changes into a final navigation button.
6. Clicking it fades out the page and opens `last.html`.

## Notes

- Both scripts rely on GSAP being loaded in the HTML before the local script files.
- Both scripts create animated decorative elements that are removed after their animation ends.
- Both scripts assume the matching DOM elements exist on their respective pages.
