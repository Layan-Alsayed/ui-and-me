# Product decisions

Decisions made on top of [requirements.md](requirements.md). Where they differ, **this file wins**.

## Launch scope (6-day MVP)

**Build for launch**

- Sign up / sign in, role selection, character customization
- Project upload: 1–10 screens per version, featured screen, versions
- Walkable exhibition: booths, screen flipping, inspection overlay
- Review form: 5 criteria, written feedback, design perception, "Would you use this product?"
- Designer dashboard with a page per project; basic judge dashboard
- English and Arabic, lights-off mode
- Public project pages for SEO
- Report button + contact email for copyright issues
- Privacy policy and terms pages
- Tests, CI, deployment

**Simplified for launch**

- Moderation: the admin approves uploads in the Supabase dashboard (no admin UI yet)
- Catalog: a searchable list with filters

**After launch**

- Monthly awards and Hall of Fame
- Designer Studio rooms
- Professional verification flow
- Achievements, notifications
- Analytics, error monitoring, Storybook

## Exhibition

- **No live avatars.** Each designer has a _host avatar_ that always stands at their booth. Visitors only see their own roaming avatar. Live presence may come later.
- **Booths:** a designer's projects hang side by side with the host avatar in front. Frames show the latest **approved** version.
- **Max 3 projects on a booth.** The designer picks them with a "Show on booth" toggle (default: the 3 most recently updated). Uploading a 4th asks "Swap one for this?".
- **Designer Studio** (after launch): a room with all of a designer's projects, reached by a door next to their booth.
- **Rooms:** one Main Hall at launch, booths grouped into category sections with hanging signs. A category gets its own room once it has ~8–10 booths.
- **Judges have no booths.** (A judges' room is a possible future idea.)
- **Screens:** 1–10 per version. Frames have ‹ › arrows on the name plaque to flip screens on the wall ("Pocket 3/6"). The inspection overlay opens on the same screen, with a carousel, thumbnails, arrow keys and swipe.
- **Host interactions:** eyes follow the visitor; the host waves when passed (with a cooldown); a **booth tagline** speech bubble appears beside the host on approach (length-limited, reportable).
- **Cursor:** arrow over walkable areas; pointing hand with a bold label over anything interactive. On touch, tap acts directly.
- **After a review:** the host bows with hearts. The reaction is **identical for every score** so it can't bias ratings.
- **Decor:** columns, pendant lamps, arched wall panels, velvet ropes, plants, a geometric sculpture, a Guide character at the entrance.
- **Accessibility:** a list view alternative to walking; the canvas ignores input while any panel is open.

## Reviews

- Form: 5 star criteria (all required) → "What works well?" (required) → "What could be improved?" (required) → "What would you change?" (optional) → design perception (required; includes "Unsure"; "Polished but generic" or "Unrefined and AI-like" reveals contributing traits) → "Would you use this product?" (optional).
- **"Would you use this product?"**: about the product idea, not the UI. One per reviewer per **project** (changeable). Private to the designer. **No effect** on ratings, awards or Hall of Fame.
- One review per account per **version**; reviewing v2 after v1 is allowed; no reviewing your own projects.
- Designers review others directly in the exhibition. No role switch is needed.

## Uploads and moderation

- Every new project **and every new version** is reviewed manually before appearing anywhere public.
- Statuses: Pending → Approved / Rejected (with a reason). Rejected uploads are kept so the designer can replace images and resubmit.
- While a new version is pending, the last approved version stays on display.

## Roles and identity

- **No stored role.** Store facts: `exhibiting` (on/off), project ownership, `verification` (none / pro). Role and accessory are derived.
  - Designer = exhibiting **and** at least one approved project; otherwise Judge.
  - Judges wear a monocle; verified pros always wear the golden monocle and get the ✓ PRO badge.
- **Judge → Designer:** "Start exhibiting" card on the judge dashboard → confirmation → upload. Reviews, helpful votes, achievements and character carry over; the regular monocle comes off.
- **Designer → Judge:** the **Exhibiting** switch in Settings. Off hides the booth and projects everywhere and shows the user as a Judge with a "Paused projects" panel. Nothing is deleted; awards stay. Max one switch per day.

## My Space (dashboards)

- **Designer:** stats (exhibited projects, reviews received, booth visits, achievements); tabs Projects · Reviews you gave · Activity · Achievements. Project cards show status (On booth / In studio / Pending review / Not approved), the booth toggle, and "View feedback and insights". "+ New project" button and an "Add a project" card.
- **Project page:** version switch; per version: review count, community and pro ratings, "would use" %, ratings by criterion, feedback with role filters (All / Designers / Judges / Pros), private perception report (verdict, percentages, areas to improve, suggestion). Actions: New version, Compare versions, View in exhibition.
- **Judge:** stats, Ready to revisit, Review history, Become a Verified Professional (progress), Start exhibiting, Activity, Achievements.
- **Settings:** Language, Appearance (lights on/off), Exhibiting switch.
- **Saved projects** are not in My Space. Planned: a "Saved" filter in the Catalog.
- **Notifications:** new reviews, booth visits ("14 people visited your booth today"), upload approved/rejected, new versions of projects you reviewed.

## Visual identity — Klein Blue Gallery

| Token                     | Light                       | Dark ("lights off")         | Use                                       |
| ------------------------- | --------------------------- | --------------------------- | ----------------------------------------- |
| Primary                   | #1F3FFF                     | #1F3FFF                     | Buttons, frames, signs (white text on it) |
| Link / blue text          | #1F3FFF                     | #8C9BFF                     | Links                                     |
| Background                | #F7F5F0                     | #121018                     | Page, exhibition wall                     |
| Surface                   | #ECE8DE                     | #1D1B24                     | Cards, panels, floor                      |
| Text                      | #111111                     | #F4F1EA                     | Body                                      |
| Muted                     | #5C5A55                     | #A9A5B3                     | Secondary text                            |
| Pink accent               | #FF4F8B                     | #FF7AA8                     | Fills only, dark text on top              |
| Yellow accent             | #FFD23F                     | #FFD23F                     | PRO badge, highlights; dark text on top   |
| Success / Warning / Error | #1E7F3C / #A15C00 / #C0261E | #5BD38A / #F5B544 / #FF6B60 | Error always with icon + text             |

Style: thick dark outlines, hard offset shadows (no blur), chunky rounded buttons. All text pairs ≥ 4.5:1 contrast.

## Lights-off mode

- Toggle in the nav, in Settings, and a clickable wall switch at the exhibition entrance.
- The room dims and spotlights turn on one by one; **submitted designs are never dimmed or recolored**.
- Characters switch to light outlines; dust drifts in the spotlights.
- Default follows the device, then remembers the choice. No rapid flicker (≤ 3 flashes/s); reduced motion = simple fade.

## Languages

- Everything in English and Arabic; URLs `/en/...` and `/ar/...`.
- Arabic is right-to-left (mirrored layout, carousel and arrow keys follow reading direction), IBM Plex Sans Arabic, no letter-spacing.
- Language switch in Settings **and** on the landing page before sign-in.
- User content (names, summaries, taglines, notes, feedback) is shown as written, with `dir="auto"`.
- Dates: Gregorian with Arabic month names, Western digits. _(Open: Hijri? Arabic-Indic digits?)_
- The exhibition world is not mirrored in Arabic at launch.

## Open questions

- Category room threshold; judges' room concept
- Saved projects location (Catalog filter suggested)
- Hijri dates / Arabic-Indic digits
- Mirroring the exhibition in Arabic
- Evaluation thresholds, award tie-breaking, verification rules
- Final typography

## Launch checklist (outside the code)

- [ ] Final name and domain; DNS pointed to Vercel
- [ ] Transactional email on our domain (e.g. Resend) for sign-up verification. Supabase's built-in email is for testing only
- [ ] Privacy policy and terms of use, written with the Saudi PDPL in mind and reviewed by someone qualified
- [ ] Copyright report button + a monitored contact email
- [ ] Separate Supabase projects for development and production; check plan limits (storage, bandwidth, inactivity pausing)
- [ ] "Beta" label on the site
- [ ] Founding community lined up: 20–30 designers, 3–5 professional judges
