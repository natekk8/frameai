# Tailwind CSS cheat sheet

557 Tailwind CSS v4 classes and the exact CSS each one produces. Search by class name or by CSS
property — type `padding`, `flex` or `shadow`. Tap a class to copy it.

Search classes or CSS

557 classes

 LayoutFlexboxGridAlignment and gapPaddingMarginWidth and heightTypographyBackgroundsBordersEffectsFiltersTransitions and animationTransformsInteractivityTables and SVGBreakpointsVariants

## Layout

block

```
display: block;
```

inline-block

```
display: inline-block;
```

inline

```
display: inline;
```

flex

```
display: flex;
```

inline-flex

```
display: inline-flex;
```

grid

```
display: grid;
```

inline-grid

```
display: inline-grid;
```

contents

```
display: contents;
```

flow-root

```
display: flow-root;
```

table

```
display: table;
```

hidden

```
display: none;
```

static

```
position: static;
```

relative

```
position: relative;
```

absolute

```
position: absolute;
```

fixed

```
position: fixed;
```

sticky

```
position: sticky;
```

inset-0

```
inset: 0px;
```

inset-x-0

```
inset-inline: 0px;
```

inset-y-0

```
inset-block: 0px;
```

top-0

```
top: 0px;
```

right-0

```
right: 0px;
```

bottom-0

```
bottom: 0px;
```

left-0

```
left: 0px;
```

top-4

```
top: 1rem; /* 16px */
```

-top-4

```
top: -1rem; /* -16px */
```

top-1/2

```
top: 50%;
```

left-1/2

```
left: 50%;
```

top-full

```
top: 100%;
```

z-0

```
z-index: 0;
```

z-10

```
z-index: 10;
```

z-20

```
z-index: 20;
```

z-30

```
z-index: 30;
```

z-40

```
z-index: 40;
```

z-50

```
z-index: 50;
```

z-auto

```
z-index: auto;
```

-z-10

```
z-index: -10;
```

overflow-auto

```
overflow: auto;
```

overflow-hidden

```
overflow: hidden;
```

overflow-clip

```
overflow: clip;
```

overflow-visible

```
overflow: visible;
```

overflow-scroll

```
overflow: scroll;
```

overflow-x-auto

```
overflow-x: auto;
```

overflow-y-auto

```
overflow-y: auto;
```

overflow-x-hidden

```
overflow-x: hidden;
```

visible

```
visibility: visible;
```

invisible

```
visibility: hidden;
```

collapse

```
visibility: collapse;
```

float-left

```
float: left;
```

float-right

```
float: right;
```

float-none

```
float: none;
```

clear-both

```
clear: both;
```

box-border

```
box-sizing: border-box;
```

box-content

```
box-sizing: content-box;
```

isolate

```
isolation: isolate;
```

aspect-square

```
aspect-ratio: 1 / 1;
```

aspect-video

```
aspect-ratio: 16 / 9;
```

aspect-auto

```
aspect-ratio: auto;
```

aspect-3/2

```
aspect-ratio: 3/2;
```

object-contain

```
object-fit: contain;
```

object-cover

```
object-fit: cover;
```

object-fill

```
object-fit: fill;
```

object-none

```
object-fit: none;
```

object-center

```
object-position: center;
```

object-top

```
object-position: top;
```

columns-2

```
columns: 2;
```

columns-3

```
columns: 3;
```

container

```
width: 100%;
@media (width >= 40rem) {
  max-width: 40rem; /* 640px */
}
@media (width >= 48rem) {
  max-width: 48rem; /* 768px */
}
@media (width >= 64rem) {
  max-width: 64rem; /* 1024px */
}
@media (width >= 80rem) {
  max-width: 80rem; /* 1280px */
}
@media (width >= 96rem) {
  max-width: 96rem; /* 1536px */
}
```

sr-only

```
position: absolute;
width: 1px;
height: 1px;
padding: 0;
margin: -1px;
overflow: hidden;
clip-path: inset(50%);
white-space: nowrap;
border-width: 0;
```

not-sr-only

```
position: static;
width: auto;
height: auto;
padding: 0;
margin: 0;
overflow: visible;
clip-path: none;
white-space: normal;
```

## Flexbox

flex-row

```
flex-direction: row;
```

flex-row-reverse

```
flex-direction: row-reverse;
```

flex-col

```
flex-direction: column;
```

flex-col-reverse

```
flex-direction: column-reverse;
```

flex-wrap

```
flex-wrap: wrap;
```

flex-wrap-reverse

```
flex-wrap: wrap-reverse;
```

flex-nowrap

```
flex-wrap: nowrap;
```

flex-1

```
flex: 1;
```

flex-auto

```
flex: auto;
```

flex-initial

```
flex: 0 auto;
```

flex-none

```
flex: none;
```

grow

```
flex-grow: 1;
```

grow-0

```
flex-grow: 0;
```

shrink

```
flex-shrink: 1;
```

shrink-0

```
flex-shrink: 0;
```

basis-0

```
flex-basis: 0px;
```

basis-full

```
flex-basis: 100%;
```

basis-1/2

```
flex-basis: 50%;
```

basis-1/3

```
flex-basis: calc(1 / 3 * 100%);
```

basis-64

```
flex-basis: 16rem; /* 256px */
```

order-1

```
order: 1;
```

order-first

```
order: -9999;
```

order-last

```
order: 9999;
```

order-none

```
order: 0;
```

## Grid

grid-cols-1

```
grid-template-columns: repeat(1, minmax(0, 1fr));
```

grid-cols-2

```
grid-template-columns: repeat(2, minmax(0, 1fr));
```

grid-cols-3

```
grid-template-columns: repeat(3, minmax(0, 1fr));
```

grid-cols-4

```
grid-template-columns: repeat(4, minmax(0, 1fr));
```

grid-cols-6

```
grid-template-columns: repeat(6, minmax(0, 1fr));
```

grid-cols-12

```
grid-template-columns: repeat(12, minmax(0, 1fr));
```

grid-cols-none

```
grid-template-columns: none;
```

grid-cols-subgrid

```
grid-template-columns: subgrid;
```

col-span-1

```
grid-column: span 1 / span 1;
```

col-span-2

```
grid-column: span 2 / span 2;
```

col-span-3

```
grid-column: span 3 / span 3;
```

col-span-6

```
grid-column: span 6 / span 6;
```

col-span-full

```
grid-column: 1 / -1;
```

col-start-2

```
grid-column-start: 2;
```

col-end-3

```
grid-column-end: 3;
```

grid-rows-2

```
grid-template-rows: repeat(2, minmax(0, 1fr));
```

grid-rows-3

```
grid-template-rows: repeat(3, minmax(0, 1fr));
```

row-span-2

```
grid-row: span 2 / span 2;
```

row-span-full

```
grid-row: 1 / -1;
```

row-start-1

```
grid-row-start: 1;
```

grid-flow-row

```
grid-auto-flow: row;
```

grid-flow-col

```
grid-auto-flow: column;
```

grid-flow-dense

```
grid-auto-flow: dense;
```

auto-cols-fr

```
grid-auto-columns: minmax(0, 1fr);
```

auto-rows-min

```
grid-auto-rows: min-content;
```

auto-rows-fr

```
grid-auto-rows: minmax(0, 1fr);
```

## Alignment and gap

gap-0

```
gap: 0px;
```

gap-1

```
gap: 0.25rem; /* 4px */
```

gap-2

```
gap: 0.5rem; /* 8px */
```

gap-3

```
gap: 0.75rem; /* 12px */
```

gap-4

```
gap: 1rem; /* 16px */
```

gap-6

```
gap: 1.5rem; /* 24px */
```

gap-8

```
gap: 2rem; /* 32px */
```

gap-12

```
gap: 3rem; /* 48px */
```

gap-x-4

```
column-gap: 1rem; /* 16px */
```

gap-y-2

```
row-gap: 0.5rem; /* 8px */
```

justify-start

```
justify-content: flex-start;
```

justify-end

```
justify-content: flex-end;
```

justify-center

```
justify-content: center;
```

justify-between

```
justify-content: space-between;
```

justify-around

```
justify-content: space-around;
```

justify-evenly

```
justify-content: space-evenly;
```

justify-stretch

```
justify-content: stretch;
```

justify-items-center

```
justify-items: center;
```

justify-self-end

```
justify-self: flex-end;
```

items-start

```
align-items: flex-start;
```

items-end

```
align-items: flex-end;
```

items-center

```
align-items: center;
```

items-baseline

```
align-items: baseline;
```

items-stretch

```
align-items: stretch;
```

content-start

```
align-content: flex-start;
```

content-center

```
align-content: center;
```

content-between

```
align-content: space-between;
```

self-auto

```
align-self: auto;
```

self-start

```
align-self: flex-start;
```

self-center

```
align-self: center;
```

self-end

```
align-self: flex-end;
```

self-stretch

```
align-self: stretch;
```

place-content-center

```
place-content: center;
```

place-items-center

```
place-items: center;
```

place-self-center

```
place-self: center;
```

## Padding

p-0

```
padding: 0px;
```

p-px

```
padding: 1px;
```

p-0.5

```
padding: 0.125rem; /* 2px */
```

p-1

```
padding: 0.25rem; /* 4px */
```

p-2

```
padding: 0.5rem; /* 8px */
```

p-3

```
padding: 0.75rem; /* 12px */
```

p-4

```
padding: 1rem; /* 16px */
```

p-5

```
padding: 1.25rem; /* 20px */
```

p-6

```
padding: 1.5rem; /* 24px */
```

p-8

```
padding: 2rem; /* 32px */
```

p-10

```
padding: 2.5rem; /* 40px */
```

p-12

```
padding: 3rem; /* 48px */
```

p-16

```
padding: 4rem; /* 64px */
```

p-20

```
padding: 5rem; /* 80px */
```

p-24

```
padding: 6rem; /* 96px */
```

p-32

```
padding: 8rem; /* 128px */
```

p-64

```
padding: 16rem; /* 256px */
```

px-2

```
padding-inline: 0.5rem; /* 8px */
```

px-4

```
padding-inline: 1rem; /* 16px */
```

px-6

```
padding-inline: 1.5rem; /* 24px */
```

px-8

```
padding-inline: 2rem; /* 32px */
```

py-1

```
padding-block: 0.25rem; /* 4px */
```

py-2

```
padding-block: 0.5rem; /* 8px */
```

py-4

```
padding-block: 1rem; /* 16px */
```

py-8

```
padding-block: 2rem; /* 32px */
```

pt-4

```
padding-top: 1rem; /* 16px */
```

pr-4

```
padding-right: 1rem; /* 16px */
```

pb-4

```
padding-bottom: 1rem; /* 16px */
```

pl-4

```
padding-left: 1rem; /* 16px */
```

ps-4

```
padding-inline-start: 1rem; /* 16px */
```

pe-4

```
padding-inline-end: 1rem; /* 16px */
```

## Margin

m-0

```
margin: 0px;
```

m-1

```
margin: 0.25rem; /* 4px */
```

m-2

```
margin: 0.5rem; /* 8px */
```

m-4

```
margin: 1rem; /* 16px */
```

m-8

```
margin: 2rem; /* 32px */
```

m-auto

```
margin: auto;
```

mx-auto

```
margin-inline: auto;
```

my-4

```
margin-block: 1rem; /* 16px */
```

mx-4

```
margin-inline: 1rem; /* 16px */
```

mt-4

```
margin-top: 1rem; /* 16px */
```

mr-4

```
margin-right: 1rem; /* 16px */
```

mb-4

```
margin-bottom: 1rem; /* 16px */
```

ml-4

```
margin-left: 1rem; /* 16px */
```

ms-4

```
margin-inline-start: 1rem; /* 16px */
```

me-4

```
margin-inline-end: 1rem; /* 16px */
```

ml-auto

```
margin-left: auto;
```

mt-auto

```
margin-top: auto;
```

-m-2

```
margin: -0.5rem; /* -8px */
```

-mt-4

```
margin-top: -1rem; /* -16px */
```

-mx-4

```
margin-inline: -1rem; /* -16px */
```

space-x-4

```
:where(.space-x-4 > :not(:last-child)) {
  margin-inline-start: 0;
  margin-inline-end: 1rem; /* 16px */
}
```

space-y-4

```
:where(.space-y-4 > :not(:last-child)) {
  margin-block-start: 0;
  margin-block-end: 1rem; /* 16px */
}
```

## Width and height

w-0

```
width: 0px;
```

w-4

```
width: 1rem; /* 16px */
```

w-8

```
width: 2rem; /* 32px */
```

w-16

```
width: 4rem; /* 64px */
```

w-32

```
width: 8rem; /* 128px */
```

w-64

```
width: 16rem; /* 256px */
```

w-96

```
width: 24rem; /* 384px */
```

w-auto

```
width: auto;
```

w-full

```
width: 100%;
```

w-screen

```
width: 100vw;
```

w-dvw

```
width: 100dvw;
```

w-1/2

```
width: 50%;
```

w-1/3

```
width: calc(1 / 3 * 100%);
```

w-2/3

```
width: calc(2 / 3 * 100%);
```

w-1/4

```
width: 25%;
```

w-3/4

```
width: 75%;
```

w-fit

```
width: fit-content;
```

w-min

```
width: min-content;
```

w-max

```
width: max-content;
```

w-px

```
width: 1px;
```

min-w-0

```
min-width: 0px;
```

min-w-full

```
min-width: 100%;
```

max-w-xs

```
max-width: 20rem; /* 320px */
```

max-w-sm

```
max-width: 24rem; /* 384px */
```

max-w-md

```
max-width: 28rem; /* 448px */
```

max-w-lg

```
max-width: 32rem; /* 512px */
```

max-w-xl

```
max-width: 36rem; /* 576px */
```

max-w-2xl

```
max-width: 42rem; /* 672px */
```

max-w-3xl

```
max-width: 48rem; /* 768px */
```

max-w-4xl

```
max-width: 56rem; /* 896px */
```

max-w-5xl

```
max-width: 64rem; /* 1024px */
```

max-w-6xl

```
max-width: 72rem; /* 1152px */
```

max-w-7xl

```
max-width: 80rem; /* 1280px */
```

max-w-full

```
max-width: 100%;
```

max-w-prose

```
max-width: 65ch;
```

max-w-none

```
max-width: none;
```

max-w-screen-md

```
max-width: 48rem; /* 768px */
```

h-0

```
height: 0px;
```

h-4

```
height: 1rem; /* 16px */
```

h-8

```
height: 2rem; /* 32px */
```

h-16

```
height: 4rem; /* 64px */
```

h-32

```
height: 8rem; /* 128px */
```

h-64

```
height: 16rem; /* 256px */
```

h-auto

```
height: auto;
```

h-full

```
height: 100%;
```

h-screen

```
height: 100vh;
```

h-dvh

```
height: 100dvh;
```

h-svh

```
height: 100svh;
```

h-fit

```
height: fit-content;
```

h-px

```
height: 1px;
```

min-h-0

```
min-height: 0px;
```

min-h-full

```
min-height: 100%;
```

min-h-screen

```
min-height: 100vh;
```

min-h-dvh

```
min-height: 100dvh;
```

max-h-full

```
max-height: 100%;
```

max-h-screen

```
max-height: 100vh;
```

max-h-64

```
max-height: 16rem; /* 256px */
```

size-4

```
width: 1rem; /* 16px */
height: 1rem; /* 16px */
```

size-8

```
width: 2rem; /* 32px */
height: 2rem; /* 32px */
```

size-full

```
width: 100%;
height: 100%;
```

## Typography

font-sans

```
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
```

font-serif

```
font-family: ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif;
```

font-mono

```
font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
```

text-xs

```
font-size: 0.75rem; /* 12px */
line-height: calc(1 / 0.75);
```

text-sm

```
font-size: 0.875rem; /* 14px */
line-height: calc(1.25 / 0.875);
```

text-base

```
font-size: 1rem; /* 16px */
line-height: 1.5;
```

text-lg

```
font-size: 1.125rem; /* 18px */
line-height: calc(1.75 / 1.125);
```

text-xl

```
font-size: 1.25rem; /* 20px */
line-height: 1.4;
```

text-2xl

```
font-size: 1.5rem; /* 24px */
line-height: calc(2 / 1.5);
```

text-3xl

```
font-size: 1.875rem; /* 30px */
line-height: 1.2;
```

text-4xl

```
font-size: 2.25rem; /* 36px */
line-height: calc(2.5 / 2.25);
```

text-5xl

```
font-size: 3rem; /* 48px */
line-height: 1;
```

text-6xl

```
font-size: 3.75rem; /* 60px */
line-height: 1;
```

text-7xl

```
font-size: 4.5rem; /* 72px */
line-height: 1;
```

text-8xl

```
font-size: 6rem; /* 96px */
line-height: 1;
```

text-9xl

```
font-size: 8rem; /* 128px */
line-height: 1;
```

font-thin

```
font-weight: 100;
```

font-extralight

```
font-weight: 200;
```

font-light

```
font-weight: 300;
```

font-normal

```
font-weight: 400;
```

font-medium

```
font-weight: 500;
```

font-semibold

```
font-weight: 600;
```

font-bold

```
font-weight: 700;
```

font-extrabold

```
font-weight: 800;
```

font-black

```
font-weight: 900;
```

italic

```
font-style: italic;
```

not-italic

```
font-style: normal;
```

antialiased

```
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

tabular-nums

```
font-variant-numeric: tabular-nums;
```

leading-none

```
line-height: 1;
```

leading-tight

```
line-height: 1.25;
```

leading-snug

```
line-height: 1.375;
```

leading-normal

```
line-height: 1.5;
```

leading-relaxed

```
line-height: 1.625;
```

leading-loose

```
line-height: 2;
```

leading-6

```
line-height: 1.5rem; /* 24px */
```

tracking-tighter

```
letter-spacing: -0.05em;
```

tracking-tight

```
letter-spacing: -0.025em;
```

tracking-normal

```
letter-spacing: 0em;
```

tracking-wide

```
letter-spacing: 0.025em;
```

tracking-wider

```
letter-spacing: 0.05em;
```

tracking-widest

```
letter-spacing: 0.1em;
```

text-left

```
text-align: left;
```

text-center

```
text-align: center;
```

text-right

```
text-align: right;
```

text-justify

```
text-align: justify;
```

text-start

```
text-align: start;
```

text-end

```
text-align: end;
```

text-white

```
color: #fff;
```

text-black

```
color: #000;
```

text-gray-500

```
color: oklch(55.1% 0.027 264.364);
```

text-gray-900

```
color: oklch(21% 0.034 264.665);
```

text-blue-600

```
color: oklch(54.6% 0.245 262.881);
```

text-red-600

```
color: oklch(57.7% 0.245 27.325);
```

text-inherit

```
color: inherit;
```

text-current

```
color: currentcolor;
```

text-transparent

```
color: transparent;
```

underline

```
text-decoration-line: underline;
```

overline

```
text-decoration-line: overline;
```

line-through

```
text-decoration-line: line-through;
```

no-underline

```
text-decoration-line: none;
```

decoration-2

```
text-decoration-thickness: 2px;
```

decoration-dotted

```
text-decoration-style: dotted;
```

underline-offset-4

```
text-underline-offset: 4px;
```

uppercase

```
text-transform: uppercase;
```

lowercase

```
text-transform: lowercase;
```

capitalize

```
text-transform: capitalize;
```

normal-case

```
text-transform: none;
```

truncate

```
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
```

text-ellipsis

```
text-overflow: ellipsis;
```

text-clip

```
text-overflow: clip;
```

line-clamp-2

```
overflow: hidden;
display: -webkit-box;
-webkit-box-orient: vertical;
-webkit-line-clamp: 2;
```

line-clamp-3

```
overflow: hidden;
display: -webkit-box;
-webkit-box-orient: vertical;
-webkit-line-clamp: 3;
```

line-clamp-none

```
overflow: visible;
display: block;
-webkit-box-orient: horizontal;
-webkit-line-clamp: unset;
```

whitespace-normal

```
white-space: normal;
```

whitespace-nowrap

```
white-space: nowrap;
```

whitespace-pre

```
white-space: pre;
```

whitespace-pre-line

```
white-space: pre-line;
```

whitespace-pre-wrap

```
white-space: pre-wrap;
```

break-words

```
overflow-wrap: break-word;
```

break-all

```
word-break: break-all;
```

break-keep

```
word-break: keep-all;
```

text-wrap

```
text-wrap: wrap;
```

text-nowrap

```
text-wrap: nowrap;
```

text-balance

```
text-wrap: balance;
```

text-pretty

```
text-wrap: pretty;
```

indent-4

```
text-indent: 1rem; /* 16px */
```

align-baseline

```
vertical-align: baseline;
```

align-top

```
vertical-align: top;
```

align-middle

```
vertical-align: middle;
```

align-bottom

```
vertical-align: bottom;
```

list-none

```
list-style-type: none;
```

list-disc

```
list-style-type: disc;
```

list-decimal

```
list-style-type: decimal;
```

list-inside

```
list-style-position: inside;
```

list-outside

```
list-style-position: outside;
```

## Backgrounds

bg-white

```
background-color: #fff;
```

bg-black

```
background-color: #000;
```

bg-transparent

```
background-color: transparent;
```

bg-gray-100

```
background-color: oklch(96.7% 0.003 264.542);
```

bg-blue-500

```
background-color: oklch(62.3% 0.214 259.815);
```

bg-blue-500/50

```
background-color: color-mix(in srgb, oklch(62.3% 0.214 259.815) 50%, transparent);
@supports (color: color-mix(in lab, red, red)) {
  background-color: color-mix(in oklab, oklch(62.3% 0.214 259.815) 50%, transparent);
}
```

bg-current

```
background-color: currentcolor;
```

bg-cover

```
background-size: cover;
```

bg-contain

```
background-size: contain;
```

bg-auto

```
background-size: auto;
```

bg-center

```
background-position: center;
```

bg-top

```
background-position: top;
```

bg-no-repeat

```
background-repeat: no-repeat;
```

bg-repeat

```
background-repeat: repeat;
```

bg-repeat-x

```
background-repeat: repeat-x;
```

bg-fixed

```
background-attachment: fixed;
```

bg-local

```
background-attachment: local;
```

bg-clip-text

```
background-clip: text;
```

bg-clip-padding

```
background-clip: padding-box;
```

bg-none

```
background-image: none;
```

## Borders

border

```
border-style: solid;
border-width: 1px;
```

border-0

```
border-style: solid;
border-width: 0px;
```

border-2

```
border-style: solid;
border-width: 2px;
```

border-4

```
border-style: solid;
border-width: 4px;
```

border-8

```
border-style: solid;
border-width: 8px;
```

border-x

```
border-inline-style: solid;
border-inline-width: 1px;
```

border-y

```
border-block-style: solid;
border-block-width: 1px;
```

border-t

```
border-top-style: solid;
border-top-width: 1px;
```

border-r

```
border-right-style: solid;
border-right-width: 1px;
```

border-b

```
border-bottom-style: solid;
border-bottom-width: 1px;
```

border-l

```
border-left-style: solid;
border-left-width: 1px;
```

border-t-2

```
border-top-style: solid;
border-top-width: 2px;
```

border-solid

```
border-style: solid;
```

border-dashed

```
border-style: dashed;
```

border-dotted

```
border-style: dotted;
```

border-double

```
border-style: double;
```

border-none

```
border-style: none;
```

border-gray-200

```
border-color: oklch(92.8% 0.006 264.531);
```

border-blue-500

```
border-color: oklch(62.3% 0.214 259.815);
```

border-transparent

```
border-color: transparent;
```

border-current

```
border-color: currentcolor;
```

rounded-none

```
border-radius: 0;
```

rounded-xs

```
border-radius: 0.125rem; /* 2px */
```

rounded-sm

```
border-radius: 0.25rem; /* 4px */
```

rounded-md

```
border-radius: 0.375rem; /* 6px */
```

rounded-lg

```
border-radius: 0.5rem; /* 8px */
```

rounded-xl

```
border-radius: 0.75rem; /* 12px */
```

rounded-2xl

```
border-radius: 1rem; /* 16px */
```

rounded-3xl

```
border-radius: 1.5rem; /* 24px */
```

rounded-4xl

```
border-radius: 2rem; /* 32px */
```

rounded-full

```
border-radius: calc(infinity * 1px);
```

rounded-t-lg

```
border-top-left-radius: 0.5rem; /* 8px */
border-top-right-radius: 0.5rem; /* 8px */
```

rounded-b-lg

```
border-bottom-right-radius: 0.5rem; /* 8px */
border-bottom-left-radius: 0.5rem; /* 8px */
```

rounded-l-lg

```
border-top-left-radius: 0.5rem; /* 8px */
border-bottom-left-radius: 0.5rem; /* 8px */
```

rounded-r-lg

```
border-top-right-radius: 0.5rem; /* 8px */
border-bottom-right-radius: 0.5rem; /* 8px */
```

rounded-tl-lg

```
border-top-left-radius: 0.5rem; /* 8px */
```

divide-x

```
:where(.divide-x > :not(:last-child)) {
  border-inline-style: solid;
  border-inline-start-width: 0;
  border-inline-end-width: 1px;
}
```

divide-y

```
:where(.divide-y > :not(:last-child)) {
  border-bottom-style: solid;
  border-top-style: solid;
  border-top-width: 0;
  border-bottom-width: 1px;
}
```

divide-gray-200

```
:where(.divide-gray-200 > :not(:last-child)) {
  border-color: oklch(92.8% 0.006 264.531);
}
```

outline

```
outline-style: solid;
outline-width: 1px;
```

outline-2

```
outline-style: solid;
outline-width: 2px;
```

outline-none

```
outline-style: none;
```

outline-hidden

```
outline-style: none;
@media (forced-colors: active) {
  outline: 2px solid transparent;
  outline-offset: 2px;
}
```

outline-dashed

```
outline-style: dashed;
```

outline-offset-2

```
outline-offset: 2px;
```

outline-blue-500

```
outline-color: oklch(62.3% 0.214 259.815);
```

ring

```
box-shadow: 0 0 0 1px currentcolor;
```

ring-0

```
box-shadow: 0 0 0 0 currentcolor;
```

ring-1

```
box-shadow: 0 0 0 1px currentcolor;
```

ring-2

```
box-shadow: 0 0 0 2px currentcolor;
```

ring-4

```
box-shadow: 0 0 0 4px currentcolor;
```

ring-inset

```
--tw-ring-inset: inset;
```

ring-blue-500

```
--tw-ring-color: oklch(62.3% 0.214 259.815);
```

## Effects

shadow-2xs

```
box-shadow: 0 1px rgb(0 0 0 / 0.05);
```

shadow-xs

```
box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
```

shadow-sm

```
box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
```

shadow-md

```
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
```

shadow-lg

```
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
```

shadow-xl

```
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
```

shadow-2xl

```
box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
```

shadow-none

```
box-shadow: 0 0 #0000;
```

shadow-inner

```
box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
```

inset-shadow-sm

```
box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.05);
```

opacity-0

```
opacity: 0%;
```

opacity-25

```
opacity: 25%;
```

opacity-50

```
opacity: 50%;
```

opacity-75

```
opacity: 75%;
```

opacity-100

```
opacity: 100%;
```

mix-blend-multiply

```
mix-blend-mode: multiply;
```

mix-blend-screen

```
mix-blend-mode: screen;
```

bg-blend-multiply

```
background-blend-mode: multiply;
```

## Filters

blur-none

```
filter: ;
```

blur-xs

```
filter: blur(4px);
```

blur-sm

```
filter: blur(8px);
```

blur-md

```
filter: blur(12px);
```

blur-lg

```
filter: blur(16px);
```

blur-xl

```
filter: blur(24px);
```

brightness-50

```
filter: brightness(50%);
```

brightness-125

```
filter: brightness(125%);
```

contrast-125

```
filter: contrast(125%);
```

grayscale

```
filter: grayscale(100%);
```

grayscale-0

```
filter: grayscale(0%);
```

invert

```
filter: invert(100%);
```

sepia

```
filter: sepia(100%);
```

saturate-150

```
filter: saturate(150%);
```

hue-rotate-90

```
filter: hue-rotate(90deg);
```

drop-shadow-md

```
filter: drop-shadow(0 3px 3px rgb(0 0 0 / 0.12));
```

backdrop-blur-sm

```
-webkit-backdrop-filter: blur(8px);
backdrop-filter: blur(8px);
```

backdrop-blur-md

```
-webkit-backdrop-filter: blur(12px);
backdrop-filter: blur(12px);
```

backdrop-blur-lg

```
-webkit-backdrop-filter: blur(16px);
backdrop-filter: blur(16px);
```

## Transitions and animation

transition

```
transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-all

```
transition-property: all;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-colors

```
transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-opacity

```
transition-property: opacity;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-shadow

```
transition-property: box-shadow;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-transform

```
transition-property: transform, translate, scale, rotate;
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 150ms;
```

transition-none

```
transition-property: none;
```

duration-75

```
transition-duration: 75ms;
```

duration-150

```
transition-duration: 150ms;
```

duration-200

```
transition-duration: 200ms;
```

duration-300

```
transition-duration: 300ms;
```

duration-500

```
transition-duration: 500ms;
```

duration-1000

```
transition-duration: 1000ms;
```

ease-linear

```
transition-timing-function: linear;
```

ease-in

```
transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
```

ease-out

```
transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
```

ease-in-out

```
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
```

delay-150

```
transition-delay: 150ms;
```

delay-300

```
transition-delay: 300ms;
```

animate-spin

```
animation: spin 1s linear infinite;
```

animate-ping

```
animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
```

animate-pulse

```
animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

animate-bounce

```
animation: bounce 1s infinite;
```

animate-none

```
animation: none;
```

## Transforms

scale-50

```
scale: 50% 50%;
```

scale-90

```
scale: 90% 90%;
```

scale-95

```
scale: 95% 95%;
```

scale-100

```
scale: 100% 100%;
```

scale-105

```
scale: 105% 105%;
```

scale-110

```
scale: 110% 110%;
```

scale-150

```
scale: 150% 150%;
```

scale-x-150

```
scale: 150% 1;
```

-scale-x-100

```
scale: -100% 1;
```

rotate-45

```
rotate: 45deg;
```

rotate-90

```
rotate: 90deg;
```

rotate-180

```
rotate: 180deg;
```

-rotate-45

```
rotate: calc(45deg * -1);
```

translate-x-4

```
translate: 1rem 0; /* 16px */
```

translate-y-4

```
translate: 0 1rem; /* 16px */
```

-translate-x-1/2

```
translate: -50% 0;
```

-translate-y-1/2

```
translate: 0 -50%;
```

translate-x-full

```
translate: 100% 0;
```

translate-y-px

```
translate: 0 1px;
```

skew-x-12

```
transform: skewX(12deg);
```

skew-y-6

```
transform: skewY(6deg);
```

origin-center

```
transform-origin: center;
```

origin-top-left

```
transform-origin: 0 0;
```

origin-bottom

```
transform-origin: bottom;
```

## Interactivity

cursor-pointer

```
cursor: pointer;
```

cursor-default

```
cursor: default;
```

cursor-wait

```
cursor: wait;
```

cursor-text

```
cursor: text;
```

cursor-move

```
cursor: move;
```

cursor-not-allowed

```
cursor: not-allowed;
```

cursor-grab

```
cursor: grab;
```

pointer-events-none

```
pointer-events: none;
```

pointer-events-auto

```
pointer-events: auto;
```

select-none

```
-webkit-user-select: none;
user-select: none;
```

select-text

```
-webkit-user-select: text;
user-select: text;
```

select-all

```
-webkit-user-select: all;
user-select: all;
```

resize

```
resize: both;
```

resize-x

```
resize: horizontal;
```

resize-y

```
resize: vertical;
```

resize-none

```
resize: none;
```

appearance-none

```
appearance: none;
```

scroll-smooth

```
scroll-behavior: smooth;
```

scroll-mt-16

```
scroll-margin-top: 4rem; /* 64px */
```

snap-x

```
scroll-snap-type: x proximity;
```

snap-mandatory

```
--tw-scroll-snap-strictness: mandatory;
```

snap-center

```
scroll-snap-align: center;
```

touch-none

```
touch-action: none;
```

touch-pan-y

```
touch-action: pan-y;
```

accent-blue-500

```
accent-color: oklch(62.3% 0.214 259.815);
```

caret-blue-500

```
caret-color: oklch(62.3% 0.214 259.815);
```

will-change-transform

```
will-change: transform;
```

## Tables and SVG

table-auto

```
table-layout: auto;
```

table-fixed

```
table-layout: fixed;
```

border-collapse

```
border-collapse: collapse;
```

border-separate

```
border-collapse: separate;
```

border-spacing-2

```
border-spacing: 0.5rem 0.5rem; /* 8px 8px */
```

caption-bottom

```
caption-side: bottom;
```

fill-current

```
fill: currentcolor;
```

stroke-current

```
stroke: currentcolor;
```

stroke-2

```
stroke-width: 2;
```

No class matches. Try a CSS property name such as `margin` or `border-radius`.

## Breakpoints

Put a breakpoint in front of any class to apply it from that screen width up: `md:flex` is
`display: flex` on screens 768px and wider. Classes without a prefix apply at every width, so
style for phones first and add prefixes for bigger screens.

| Prefix | Media query | From |
| --- | --- | --- |
| `sm:` | `@media (width >= 40rem)` | 640px |
| `md:` | `@media (width >= 48rem)` | 768px |
| `lg:` | `@media (width >= 64rem)` | 1024px |
| `xl:` | `@media (width >= 80rem)` | 1280px |
| `2xl:` | `@media (width >= 96rem)` | 1536px |

To style only *below* a width, use `max-md:` (and so on), or combine them: `md:max-lg:flex`.

## Variants

A variant applies a class only in a state, such as on hover or in dark mode. This is the CSS Tailwind
4.3.3 wraps around `block` for each one.

hover:

```
@media (hover: hover) {
  .hover\:block:hover {
    display: block;
  }
}
```

focus:

```
.focus\:block:focus {
  display: block;
}
```

focus-visible:

```
.focus-visible\:block:focus-visible {
  display: block;
}
```

focus-within:

```
.focus-within\:block:focus-within {
  display: block;
}
```

active:

```
.active\:block:active {
  display: block;
}
```

visited:

```
.visited\:block:visited {
  display: block;
}
```

disabled:

```
.disabled\:block:disabled {
  display: block;
}
```

checked:

```
.checked\:block:checked {
  display: block;
}
```

required:

```
.required\:block:required {
  display: block;
}
```

invalid:

```
.invalid\:block:invalid {
  display: block;
}
```

first:

```
.first\:block:first-child {
  display: block;
}
```

last:

```
.last\:block:last-child {
  display: block;
}
```

odd:

```
.odd\:block:nth-child(odd) {
  display: block;
}
```

even:

```
.even\:block:nth-child(even) {
  display: block;
}
```

empty:

```
.empty\:block:empty {
  display: block;
}
```

group-hover:

```
@media (hover: hover) {
  .group-hover\:block:is(:where(.group):hover *) {
    display: block;
  }
}
```

peer-checked:

```
.peer-checked\:block:is(:where(.peer):checked ~ *) {
  display: block;
}
```

placeholder:

```
.placeholder\:block::placeholder {
  display: block;
}
```

before:

```
.before\:block::before {
  content: var(--tw-content);
  display: block;
}
```

after:

```
.after\:block::after {
  content: var(--tw-content);
  display: block;
}
```

file:

```
.file\:block::file-selector-button {
  display: block;
}
```

marker:

```
.marker\:block ::marker {
  display: block;
}
.marker\:block::marker {
  display: block;
}
.marker\:block ::-webkit-details-marker {
  display: block;
}
.marker\:block::-webkit-details-marker {
  display: block;
}
```

selection:

```
.selection\:block ::selection {
  display: block;
}
.selection\:block::selection {
  display: block;
}
```

dark:

```
@media (prefers-color-scheme: dark) {
  .dark\:block {
    display: block;
  }
}
```

motion-reduce:

```
@media (prefers-reduced-motion: reduce) {
  .motion-reduce\:block {
    display: block;
  }
}
```

motion-safe:

```
@media (prefers-reduced-motion: no-preference) {
  .motion-safe\:block {
    display: block;
  }
}
```

print:

```
@media print {
  .print\:block {
    display: block;
  }
}
```

portrait:

```
@media (orientation: portrait) {
  .portrait\:block {
    display: block;
  }
}
```

landscape:

```
@media (orientation: landscape) {
  .landscape\:block {
    display: block;
  }
}
```

aria-expanded:

```
.aria-expanded\:block[aria-expanded="true"] {
  display: block;
}
```

open:

```
.open\:block:is([open], :popover-open, :open) {
  display: block;
}
```

rtl:

```
.rtl\:block:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *) {
  display: block;
}
```

starting:

```
@starting-style  {
  .starting\:block {
    display: block;
  }
}
```

## How to read this cheat sheet

- **Values are resolved.** Tailwind v4 writes most values as theme variables —
  `p-4` is really `padding: calc(var(--spacing) * 4)`. We show the value that works out to,
  `1rem`, with pixels next to it at the browser default of 16px per rem.
- **One spacing step is 0.25rem (4px).** So `p-1` is 4px, `p-4` is 16px and
  `p-10` is 40px. In v4 any whole number works, not only the steps listed here: `p-13` is 52px.
- **Colours** are OKLCH in v4. This page shows a few; see every shade with HEX and RGB values on
  Tailwind CSS colors.
- **Not on the list?** Any value can go in square brackets — `w-[37px]`,
  `bg-[#4f46e5]`. Paste existing CSS into the CSS to Tailwind converter to get the classes.

## How we check it

Every line of CSS here is generated by the Tailwind CSS 4.3.3 compiler, not typed by hand. We then test each of
the 557 classes in Chrome: one element gets the real Tailwind class, another gets only the CSS this page prints.
Their computed styles — and their children's, for classes like `space-x-4` — are identical at phone and desktop
widths. All 127 pixel values were checked the same way.

## Questions

Is this for Tailwind v3 or v4?

v4. Most class names are the same in v3, but some changed: v4's `shadow-sm` is v3's `shadow`,
`rounded-sm` is v3's `rounded`, `blur-sm` is v3's `blur`, and
`outline-hidden` is v3's `outline-none`. In v4, `ring` is 1px wide and
uses the current text colour; in v3 it was 3px and blue.

 Why does `text-sm` also set line-height?

Each font-size class in Tailwind comes with a matching line height. Add a `leading-*` class to override it,
or write `text-sm/6` to set both at once.

 What does `:where(…)` mean in `space-x-4`?

Those classes style the element's children, not the element itself. `:where()` keeps the selector's
specificity at zero, so a class on a child can still override it. For new layouts, `gap-4` on a flex or grid
container does the same job more simply.
