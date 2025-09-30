Overall visual language

Tone: modern, minimal, research-focused, approachable.

Palette: primary neutral background (#F8FAFC or similar); accent color for CTAs (choose a single vibrant accent, e.g., teal/emerald or indigo — the exact hex will be provided when I paste the design); use 2–3 supporting neutrals for cards and subtle gradients. Keep subtle drop shadows and soft rounded corners (8–12px).

Typography: clean system UI family or Google Font (Inter / Poppins). Sizes: hero headline 36–48px desktop, H2 24–30px, body 16px. Use monospace for sequence blocks.

Layout & spacing

Base spacing unit = 4px (Tailwind spacing scale). Main content container max-width 1200px, centered with 24–32px gutters on desktop and 16px on mobile. Card padding 16–24px.

States Section (replacement for “Meet My Team”)

One card per state (we will provide images). Each card contains: state name (title), primary food image (prominent), short caption: “Primary food: [name]”.

Card behavior:

Default: card shows image with a semi-transparent overlay at bottom containing the state name and food label.

Hover (desktop): subtle lift (translateY: -6px, scale: 1.03), shadow intensifies, overlay reveals a short description or CTA.

Click: open a small panel or modal with larger image, short notes, and a button “Show related allergens” which links to a filtered map view.

Animation & motion spec (follow the recording)

Use the recording website recording.mp4 as the ground truth. Recreate the following animations and timings precisely:

Hero entrance

On page load: hero content fades in with slight upward motion.

Duration: 500ms. Easing: cubic-bezier(.0,.0,.2,1) (gentle).

Stagger child elements (headline, subtext, CTA) by 80ms.

Navbar

On first scroll down the navbar becomes semi-transparent and a subtle backdrop blur appears (200ms).

When the mobile hamburger opens: slide-in side panel from right with 300ms ease-out and fade.

Feature cards (grid)

Staggered entrance from below: each card translates Y=12–16px and fades in.

Stagger delay between cards: 70–100ms. Duration per card: 360ms.

Hover: scale 1.03 and shadow grow. Transition: 180–220ms.

State cards (special)

Tilt/3D effect on mouse move (max rotateX/Y 6°) with smooth interpolation; fallback to simple scale on touch devices.

On hover, image reveals overlay copy with 150ms fade + 120ms slide up.

Map & markers

Markers drop into map with a short bounce (drop 18–24px then bounce). Duration: 420ms.

On cluster expand, markers scale from 0.6 to 1 with 220ms ease.

Popups fade + scale (0.92 → 1) in 200ms.

Prediction job status

Status transitions should be animated:

Queued: small pulsing dot (scale 0.9→1.05 loop 900ms).

Running: indeterminate progress bar with smooth loop and subtle gradient animation.

Completed: success badge pops in with scale animation (scale 0 → 1.05 → 1) in 260ms with spring-like easing.

If polling causes updates, animate changing numbers (count-up) rather than abrupt text swaps.

Modals

Backdrop fade 200ms; modal content zoom from 0.98 → 1 and fade in 240ms.

Close with reverse animation.

Microinteractions

Buttons: subtle scale on press (0.98) and hover lift + box-shadow expansion. Transition 140–180ms.

Inputs: focus outline animation (2px ring grows from 0 → 100% width in 160ms). Provide accessible focus color.

Reduced motion preference

If the OS-level prefers-reduced-motion is set, reduce or disable all non-essential animations (only simple fades allowed) and remove parallax/tilt effects.

Motion library recommendation & tokenization

Use Framer Motion for complex transition orchestration or CSS transitions for simple effects. Define motion tokens (durations: short 120ms, base 200–240ms, long 420–500ms; easings: sharp, gentle, spring) so animations are consistent.

Asset guidelines

I will provide photos for each state; use these images as cover in the state cards.

Image format: convert to WebP for production; provide fallbacks as JPEG. Recommended sizes: 1200×800px for hero banners, 800×600 for state cards, and thumbnails at 400×300. Provide srcset or picture element for responsiveness.

Provide an SVG logo (I will supply) and retina-ready icons.

Accessibility & contrast

Ensure text on overlays meets AA contrast. Provide alt text for every image, and label map controls. Ensure animations do not interfere with screen readers.

Deliverables (design)

Pixel-perfect React component spec for each animated item, with a motion spec sheet listing: initial/final states, durations, delays, easing, reduced-motion fallback.

A Figma or equivalent file (or plain annotated screenshots) showing hover states, modals, and each animated step.

Exported assets (images in WebP/JPEG, SVGs for icons).

A short animation demo clip (5–10 seconds) showing hero & state cards entrance + one map marker drop (optional if time permits).