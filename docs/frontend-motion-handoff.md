# Frontend and motion handoff

## Scope and source

Read Senku's repository audit and Ciel handoff. A separate Ciel design specification was not found. The audit describes an older checkout; the current field guide palette and typography were retained.

## Changes and animation inventory

| Area | Behavior |
| --- | --- |
| Hero | Staggered copy entrance and illustration fade; existing route tracing remains interactive. |
| Navigation | Active link underline, short route fade, responsive menu overlay, Escape and outside-click dismissal. |
| Homepage | Sections reveal once near the viewport; keyboard focus makes pending sections visible. |
| Cards and controls | Hover feedback, icon movement and pressed states. |
| Learning trajectory | Selected stage updates the progress bar and animates its content. |
| Project Workshop | Native step checkboxes, progress indicator and reset; progress is saved per project in browser storage. |
| Earn | Selectable stages, animated progress and a next-step control. |

Motion uses CSS transforms and opacity. Reduced-motion preferences disable transitions and reveal delays. The reveal observer is disconnected after use; content remains visible without JavaScript or observer support. Progress storage falls back to the current session if storage is unavailable.

## Changed files

- app/layout.tsx — route transition wrapper.
- app/globals.css — shared motion, focus, responsive navigation and interaction styles.
- app/build/[id]/page.tsx — project checklist integration.
- app/earn/page.tsx — earning progression integration.
- components/Navbar.tsx — mobile menu and keyboard behavior.
- components/RouteMotion.tsx, components/ScrollReveal.tsx — route and reveal helpers.
- components/ProjectChecklist.tsx, components/IncomeProgression.tsx — interactive learning tools.
- components/home/HomeSections.tsx, components/home/RoadmapExplorer.tsx — section reveals and stage feedback.
- components/home/AnimationVisuals.tsx — deterministic values for the unused legacy illustration and JSX lint fixes.
- components/ui/FuturisticBackground.tsx, components/ui/SystemInitializer.tsx — legacy lint fixes.
- docs/frontend-motion-handoff.md — this report.

## Responsive checks

- Desktop, 1440 × 900: inspected the homepage; selected map and roadmap stages; opened a project, checked a step, reloaded to confirm persistence, reset it, and selected an earning stage.
- Mobile, 390 × 844: inspected the homepage, roadmap and project checklist; checked and reset a step; advanced the earning pathway; opened and dismissed the menu with Escape and navigated through the menu.
- The final menu overlay was inspected at mobile width and verified to close on navigation. The inspected homepage and project detail had no horizontal document overflow at 390 px.
- npm run lint and npx tsc --noEmit passed.

## Performance and limits

No dependencies were added. Motion avoids animating layout properties; the scroll reveal uses one observer per below-fold section and disconnects after the reveal. No frame rate or production bundle benchmark was collected. Browser storage is local to the browser and does not sync between devices.

Reduced motion styling is implemented; a dedicated browser preference simulation and screen reader session remain useful follow-ups. The legacy motion components are not used by the current routes and still contain older visual effects.

## Next agent

Run npm run dev from the repository and open http://localhost:3000. Check the homepage map and roadmap, /build/proj-3 checklist, /earn progression, and the mobile menu. Keep motion short, use the existing CSS tokens, and preserve reduced-motion and keyboard behavior. Consider a production performance pass and real-device testing before release.

No commit, push or deployment was performed.

