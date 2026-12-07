# Navigation rail – Material Design 3

link

Copy linkLink copied

- Use navigation rails in medium, expanded, large, or extra-large window sizes
- Can contain 3-7 destinations plus an optional FAB
- Always put the rail in the same place, even on different screens of an app

link

Copy linkLink copied

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbs2h57x-GM3_Expressive_Nav-Rail_Overview_01_IA_v02.mp4?alt=media)pause

Collapsed and expanded navigation rails can transition between each other on any device, including:

1. Large or medium window size classes like tablets
2. Compact window size classes like phones in portrait orientation

link

Copy linkLink copied

## Availability & resources

link

Copy linkLink copied

| Type | Resource | Status |
| --- | --- | --- |
| Design |
| --- |
| Design Kit (Figma) | Available |
| Implementation |
| --- |
| Flutter | Available |
| android Jetpack Compose | Available |
| android Jetpack Compose: Expressive | Available |
| android Android Views (MDC-Android) | Available |
| android Android Views (MDC-Android): Expressive | Available |
| language Web | Unavailable |
| language Web: Expressive | Unavailable |

Close

link

Copy linkLink copied

## M3 Expressive update

link

Copy linkLink copied

**May 2025**

A **collapsed** and **expanded** navigation rail have been introduced to replace the baseline nav rail. The expanded nav rail is meant to replace the

navigation drawer

Navigation drawers let people switch between UI views on larger devices. In the expressive update, use an expanded navigation rail.

More on navigation drawers
. More on M3 Expressive

link

Copy linkLink copied

Variants and naming:

- The baseline **navigation rail** is no longer recommended
- Added two wider navigation rails:

  - **Collapsed:** replaces baseline nav rail
  - **Expanded**: replaces

    navigation drawer

    Navigation drawers let people switch between UI views on larger devices. In the expressive update, use an expanded navigation rail.

    More on navigation drawers

Configurations:

- Expanded rail modality:

  - Non-modal
  - Modal
- Expanded behavior:

  - Transition to collapsed navigation rail
  - Hide when collapsed
- Color:

  - Active label on vertical items changed from **on surface variant** to **secondary**

The collapsed and expanded navigation rails match visually and can transition into each other

link

Copy linkLink copied

## Differences from M2

link

Copy linkLink copied

- Behavior: Predictive back interaction
- Color: New color mappings and compatibility with dynamic color
- States: The active destination can be indicated with a pill shape in a contrasting color

link

Copy linkLink copied

M2: The navigation rail uses icon color, weight, and fill to communicate which destination is active

M3: The navigation rail uses a pill-shaped active indicator to communicate which destination is active
