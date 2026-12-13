# CNN Digit AI: final design decisions

Source of truth: design canvas (Version 61).
Date: 2026-11-15. This list covers the latest design session and replaces earlier choices where they differ.

Status of the design itself: the canvas was never rendered or tested by the author of this list. Scroll, snap, swipe and sticky behaviour below are the intended behaviour, to be verified when built. All run numbers, curves and suggested values in the design are samples.

## 1. Naming

| Was | Now |
| --- | --- |
| App title / Recognize screen title "Recognize" | **CNN Digit AI** |
| Model choice "Saved model" | **App model** |
| Model choice "My retrained" | **My trained** |
| Screen "Run details" | **Analysis** |
| Button "Use my retrained model" | **Use trained model** |

## 2. Navigation (phone)

- No Recognize/Train tab bar on phone. Navigation is a linear flow with a back step.
- Flow: Recognize → Train (settings) → Training → Analysis.
- Forward steps are the main button of each screen:
  - Recognize: **Train** → Train screen.
  - Train: **Start training** → Training screen.
  - Training, finished: **Analyze** → Analysis.
  - Analysis: **Retrain with Epochs 4** → Train screen.
- Back: a purple back arrow (`#8E79FF`) in the title row of every screen except Recognize, plus swipe right.
- Swipe right: the whole screen follows the finger up to 20px to the right. Released after more than 60px of travel, the app goes back one screen; released earlier, the screen springs back. Dragging the dropout slider must not trigger it.
- Back targets: Train → Recognize; Training → Train; Analysis → Train; Raw charts (standalone) → Training.
- Tablet and web keep their own Recognize/Train navigation (top pill on tablet, left rail on web).

## 3. Recognize screen

- All phone screens are one viewport high (390×844 in the design) and scroll inside.
- Sticky block at the top while scrolling, in this order: model choice (App model / My trained), drawing pad, Result card. Only the title scrolls away.
- Result card has two sizes:
  - At the top of the page: large (192px high, digit 112px).
  - After scrolling past about 48px: small (96px high, digit 60px).
  - Shrinking is slow (450ms), growing back is fast (80ms). It grows back when scroll is under about 36px.
  - The sticky block reserves a fixed height so the shrink does not shift the content below.
- "How it was read" is no longer a separate screen. It sits directly under the Result card as two panels: **01 Conv block 1** and **02 Conv block 2** (feature maps, purple tint).
- Scroll snapping: the page snaps between the top, Conv block 1 and Conv block 2. Snapping is soft (`scroll-snap-type: y proximity`). A snapped panel must be fully visible below the sticky block, never under the Result card.
- Pull to reload: pulling the page down while it is scrolled fully up reveals a purple spinner above the title. The spinner fades in and turns with the pull and is fully visible at 56px. Pulling a small margin further (64px) and releasing reloads the app; the spinner spins until the reload finishes. Releasing earlier closes it with no reload.
- **Train** button at the bottom, same style as "Start training". Visible only when the page is scrolled fully up (same condition as the large Result card); it slides out when the user scrolls down.

## 4. Train (settings) screen

- Sticky at the top: the neural-network diagram card. It has an opaque backdrop (same gradient as the page) so the settings scroll behind the backdrop, never visibly through the glass card. The "Train" title scrolls away.
- Advanced settings are always shown as the last group. There is no show/hide toggle.
- Sticky at the bottom: **Start training**.

## 5. Training screen

- Sticky at the top: title row with back arrow, epoch progress bar, chart legend, Accuracy card. Opaque gradient backdrop.
- Below, scrolling: Loss card, "If the curve looks different" panel, then the full raw charts content inline (train vs validation accuracy and loss, accuracy per digit, confusion matrix, kernel weights per layer, histograms over epochs, gradient size per layer).
- No "All metrics" / "Raw charts" button anywhere; the charts are on this screen.
- One state-dependent action area, sticky at the bottom:
  - While training: only **Stop training** (secondary style).
  - When finished: **Use trained model** (primary, goes to Recognize) and **Analyze** (secondary, goes to Analysis). Progress shows 100% and "done".
- Raw charts and live data (design intent, needs backend support): accuracy, loss, histograms, kernel weights, gradient sizes and the stat strip can update once per epoch; per-digit accuracy and the confusion matrix can too, at the cost of a validation pass per epoch. With the default of 2 epochs, the server should also report accuracy and loss every N batches so the curves move smoothly.

## 6. Analysis screen

- Sticky at the top: title row with back arrow and the run 1 / run 2 / ideal table (val accuracy, mistakes, val loss).
- The "Raw charts" row is removed.
- Bottom, in this order: **Use trained model** (secondary, goes to Recognize), **Retrain with Epochs 4** (primary), then the note.

## 7. One-line notes under buttons

Small centred grey line (12px, `#A3A4B5`) under each main button:

| Button | Note |
| --- | --- |
| Train (Recognize) | Get your own model for recognition. |
| Start training (Train) | Get your own model for recognition. |
| Stop training (Training) | No need to wait if the training doesn't look good. |
| Analyze (Training, finished) | You can retrain your model. |
| Retrain (Analysis) | Change one setting per run to see its effect. |

"Use trained model" has no note.

## 8. Visual system

- Background: near-black `#07070B` with a colour glow only in the top-right corner (purple `rgba(74,52,180,0.55)` plus a smaller coral `rgba(232,120,96,0.55)`); the rest stays dark.
- Panels: frosted glass. `background: rgba(255,255,255,0.06)`, `backdrop-filter: blur(24px)`, inner highlight `inset 0 1px 0 rgba(255,255,255,0.12)`, radius 24px.
- Accent: purple `#7C63F5`, light `#A796FF`, lighter `#CFC6FF`. No orange/coral accent.
- Primary button: pill, 50px high, gradient `#5B43D6` → `#8E79FF`, white text.
- Secondary button: pill, 50px high, `#1C1C26` with 1px `#3A3A48` outline, light text.
- Status colours: green `#3DD68C` (ok / keep / on track), amber `#F5C451` (improve / raise / later).
- Text: `#F5F5F5`, muted `#A3A4B5`, dim `#75768A`. Fonts: Geist and Geist Mono, tabular numerals.

## 9. Layouts by screen width

- Phone (under about 700px): one column, the flow in section 2.
- Tablet landscape (about 700–1200px): no page scroll; panels spread across the full width in three columns.
- Web (over about 1200px): left rail plus side-by-side panes.

## 10. Open points

- Tablet and web layouts were not updated for sections 2–7 (apart from the renames). They still show the old structure, including a separate "How it was read" pane on web.
- The phone board "1b How it was read" is now redundant with the inline section on Recognize.
- The standalone "2d Raw charts" board is only reachable as part of Training.
- The plan document does not yet say that the training server must return histograms and the per-epoch metrics listed in section 5.
