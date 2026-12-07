# Scaffold – Material Design 3

link

Copy linkLink copied

## Panes

All layouts are made up of 1–3 panes. The type of layout and amount of panes you choose should depend on the

breakpoint

Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).

More on breakpoints
 (previously window size classes) and the type of product being built.

link

Copy linkLink copied

Layouts often include multiple panes that work together

link

Copy linkLink copied

All layouts are made up of 1–3 visible panes. The type of layout and amount of panes you choose should depend on the

breakpoint

Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).

More on breakpoints
 and the type of product you're building.

| Breakpoint | Recommended pane total | Other pane totals |
| --- | --- | --- |
| Compact | 1 | -- |
| Medium | 1 | 2 |
| Expanded | 2 | 1 |
| Large | 2 | 1 |
| Extra-large | 2 | 1, 3 |

link

Copy linkLink copied

Panes can be:

- Fixed: Width doesn’t change based on available space
- Flexible: Width changes based on available space, and can grow and shrink

All layouts need at least one flexible pane.

1. Fixed pane
2. Flexible pane

link

Copy linkLink copied

Panes can be permanent or temporary. Temporary panes can appear and be dismissed when necessary, affecting the layout and size of other panes.

Panes can be displayed permanently side by side

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3o8609-GM3_Applying%20Layouts_Co-planar%20semi-permanent%2006_IA_v01.mp4?alt=media)pause

Temporary panes can be dismissed

link

Copy linkLink copied

### Single-pane layouts

Single-pane layouts use one flexible pane that extends to fit the available space in a layout’s width. They can be used at any

breakpoint

Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).

More on breakpoints
, but are recommended for

compact

Window widths smaller than 600dp, such as a phone in portrait orientation.

More on compact breakpoints
 and

medium

Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.

More on medium breakpoints
.

A single flexible pane adapts to fit any breakpoint

link

Copy linkLink copied

### Two-pane layouts

**Split-pane layout**

A split-pane layout keeps the spacer visually centered. It’s best for foldable devices and dynamic layouts.

When a

navigation rail

Navigation rails let people switch between UI views on mid-sized devices.

More on navigation rails
 or

drawer

Navigation drawers let people switch between UI views on larger devices. In the expressive update, use an expanded navigation rail.

More on navigation drawers
 is present, it only reduces the size of one pane. The other pane remains at 50% of the window width.

The navigation and first pane should be 50% of the window width to keep the spacer centered

link

Copy linkLink copied

With a

navigation bar

Navigation bars let people switch between UI views on smaller devices.

More on navigation bars
, or no navigation, both panes span 50% of the window width by default.

With no navigation rail visible, split-pane layouts set each pane to 50% width by default

link

Copy linkLink copied

**Fixed-and-flexible layout**

This layout is common for

expanded

Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop.

More on expanded breakpoints
,

large

Window widths 1200dp to 1599dp, such as desktop.

More on large breakpoints
, and

extra-large

Window widths 1600dp and larger, such as ultra-wide monitors.

More on extra-large breakpoints
 breakpoints. The fixed-and-flexible panes can appear in whichever order is best for the content.

The fixed pane is often temporary, and used for side sheets or lists with light information density.

1. Fixed pane
2. Flexible pane

link

Copy linkLink copied

### Three-pane layouts

While less common, the extra-large breakpoint supports using a standard

side sheet

Side sheets show secondary content anchored to the side of the screen.

More on side sheets
 as a third pane. When the side sheet is present, the expanded navigation rail can remain visible, change into a collapsed navigation rail, or hide completely. Don't use more than three panes.

Note: Fixed panes at this breakpoint are recommended to be 412dp, but side sheets have a default maximum width of 400dp.

link

Copy linkLink copied

1. A standard side sheet can be used as a third pane

link

Copy linkLink copied

## Pane expansion & resizing

link

Copy linkLink copied

Panes can be resized, expanded, and collapsed using

drag handles

A drag handle adjusts the layout when there are 2 or more panes.

More on drag handles
.

- In a split-pane layout, both flexible panes can be freely adjusted, or can snap to certain widths.
- In a fixed-and-flexible layout, the drag handle can fully collapse and expand the fixed pane. This makes it easy to switch between a single-pane and two-pane layout.

The drag handle should also toggle between layout sizes when selected. This can be a tap, double tap, or long press.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3omlsl-GM3_Applaying%20Layout_Understanding_Part_09_IA_v01.mp4?alt=media)pause

Drag handles can adjust pane size in a list-detail layout

link

Copy linkLink copied

At expanded, large, and extra-large breakpoints, two-pane layouts can be customized to snap to set widths when resized.

The recommended custom widths are:

- 360dp
- 412dp
- Split-pane with spacer centered visually

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3ooyrc-GM3_Applaying%20Layout_Understanding_Part_10_IA_v01.mp4?alt=media)pause

Panes can snap to custom widths when releasing the drag handle

link

Copy linkLink copied

### Persistent pane resizing

The persistent resizing behavior remembers a person's pane width preference. Use this for most resizable layouts.

link

Copy linkLink copied

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3org16-GM3_Applaying%20Layout_Understanding_Part_11_IA_v01.mp4?alt=media)pause

Pane widths persist even after a person closes the app

link

Copy linkLink copied

The width persists even after a

breakpoint

Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).

More on breakpoints
 change. This means that if a two-pane layout is collapsed to one pane at any size, it’ll remain collapsed even when changing breakpoints.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3otau7-GM3_Applaying%20Layout_Understanding_Part_12_IA_v02.mp4?alt=media)pause

When a two-pane layout is resized to a single full-width pane, that pane should remain at full-width after switching breakpoints

link

Copy linkLink copied

### Temporary pane resizing

The temporary resizing behavior doesn't remember a person’s preferences for pane width. This is primarily used in supporting pane layouts where resizing is uncommon.

link

Copy linkLink copied

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp5bgps3-GM3_Applaying%20Layout_Understanding_Part_13_IA_v01.mp4?alt=media)pause

Supporting pane layouts can have a pane drag handle to temporarily resize the secondary content

link

Copy linkLink copied

With temporary resizing, panes should always return to the default layout after the pane or product is closed and reopened. This ensures content is a suitable size for most interactions.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp5bk7hu-lxx28ijn-GM3-Styles-Foundations-Layout-UnderstandingLayout-Parts-6-v02.mp4?alt=media)pause

The pane width can be temporarily adjusted using the drag handle, but will return to the default layout

link

Copy linkLink copied

## Displaying multiple panes

link

Copy linkLink copied

Multiple panes can be displayed in three ways: co-planar, floating, or docked. The layout depends on breakpoint, what the pane does, and how people interact with it:

- Co-planar: Two side-by-side panes. To stay accessible, persistent utilities like tool panels should be co-planar with primary content.
- Floating: A small pane displays above larger panes. Temporary tasks should remain floating regardless of breakpoint, such as a dialog.
- Docked: A small pane pinned to the edge of a window. For example, a

  bottom sheet

  Bottom sheets show secondary content anchored to the bottom of the screen.

  More on bottom sheets
   can be docked to show additional actions.

link

Copy linkLink copied

Co-planar: Panes are displayed side by side

Floating: A pane is displayed above other panes or content, like a dialog

Docked: A pane is displayed above other panes and one of its edges extends beyond one side of the screen, like a bottom sheet

link

Copy linkLink copied

## How panes adapt

link

Copy linkLink copied

Pane layouts can adapt using three strategies: **show and hide, levitate,** or **reflow**. When a window is resized or changes orientation, these strategies allow panes to reorganize themselves to preserve context and meaning.

link

Copy linkLink copied

### Show and hide

As the

breakpoint

Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).

More on breakpoints
 size or orientation changes, panes can enter and exit the screen or appear next to one another.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3p0wwo-GM3_Applying%20Layouts_Understanding_Parts_Reflow_17_IA_V01.mp4?alt=media)pause

A pane can be shown or hidden depending on the available space and orientation

link

Copy linkLink copied

### Levitate

Panes can be elevated above other content as **floating** or **docked** panes. This strategy helps panes appear relative to their triggers.

Floating panes:

- Appear in front of the body content
- Can be customized to be dragged or resized

When adding controls that resize or move a floating pane, provide accessible controls.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3p3knn-GM3_Applying%20Layouts_Understanding_Parts_Reflow_18_IA_v01.mp4?alt=media)pause

A co-planar pane can float when switching breakpoint or orientation

link

Copy linkLink copied

On large screens:

- Floating panes are the default
- The scrim behind a floating pane is optional

1. Floating pane with a scrim
2. Floating pane without a scrim

link

Copy linkLink copied

Docked panes are usually at the bottom of the window, like a

bottom sheet

Bottom sheets show secondary content anchored to the bottom of the screen.

More on bottom sheets
.

At

medium

Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.

More on medium breakpoints
 and

expanded breakpoints

Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop.

More on expanded breakpoints
, docked panes can adapt into floating panes.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3rcrfk-GM3_Applying%20Layouts_Understanding_Parts_Bottom%20Sheet%20to%20Floating%20Pane_19_IA_v01.mp4?alt=media)pause

A docked pane can adapt into a floating pane at medium and expanded breakpoints

link

Copy linkLink copied

Alternatively, at medium and expanded breakpoints, a docked pane can adapt into a co-planar pane.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3rfkvn-GM3_Applying%20Layouts_Understanding_Parts_Bottom%20Sheet%20to%20Co-planar%20Pane_20_IA_v01.mp4?alt=media)pause

A docked pane can also adapt into a co-planar pane at medium and expanded breakpoints

link

Copy linkLink copied

On large screens, consider changing docked panes into co-planar panes.

1. A compact screen can have a docked pane
2. On a large screen, it should change to a co-planar pane

link

Copy linkLink copied

### Reflow

Panes can be reorganized on screen as the breakpoint or orientation changes, also known as reflow.

For example, in a vertical orientation, the supporting pane can move underneath the primary pane.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3skf28-GM3_Applying%20Layouts_Understanding_Parts_Reflow_23_IA_v01.mp4?alt=media)pause

In a vertical orientation, the supporting pane can move below the primary pane

link

Copy linkLink copied

Reflow also applies to breakpoints. When there’s not enough horizontal space for panes, they can stack vertically instead.

[](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp3smk3l-GM3_Applying%20Layouts_Understanding_Parts_Reflow%20wsc%20Change%2024_%20IA_v01.mp4?alt=media)pause

Panes can change size, location, and orientation when switching screen sizes

link

Copy linkLink copied

## Spatial panels

On XR devices, pane layouts can be presented in disconnected

spatial panels

In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.

More on spatial panels
. These panels must have clear containment to make them easy to see on any background.

link

Copy linkLink copied

The content in a spatial panel can use

implicit grouping

Implicit grouping uses close proximity and open space to group related items.

More on implicit grouping
 when the pane has an explicit container to distinguish it from the environment.

When a pane uses explicit containment, content can use implicit grouping

link

Copy linkLink copied

## Accessibility considerations

link

Copy linkLink copied

**Coplanar panes**

- The focus order should match the visual arrangement of the panes on screen

**Floating panes**

Modal floating pane:

- When active, the elements behind it can’t be interacted with
- Focus moves automatically to the first element in the pane, and when the pane is closed, focus moves back to the element that triggered it, like a dialog
- If triggered automatically, focus should still move to it, but when it’s closed, focus should go to the next most logical element on screen
- It disappears when a person interacts with something behind it.

Non-modal floating pane:

- When open, other parts of a product can be interacted with
- Focus should be able to move to and from the pane
- The pane should be available in a logical reading order of the screen

**Docked panes**

- Have the same focus requirements as modal and non-modal panes
- The focus order should match the visual arrangement of the panes on screen
