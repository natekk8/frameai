# Tailwind CSS Colors — Full v4 Palette (HEX & OKLCH) | AIColors

1. Home
2. Tools
3. Tailwind CSS Colors — The Full Default Palette

TAILWIND v4 · OKLCH-NATIVE

# Tailwind CSS Colors — The Full Default Palette

Every default Tailwind v4 color in one place: 22 hues × 11 shades. Click any swatch to copy the HEX or OKLCH value. Search to filter, then drop it into bg-, text-, border-, ring-, or any other utility.

HEXOKLCH

Click a swatch to copy. The numbers under each color are the last 6 digits of its HEX value.

### slate

`--color-slate-500`

50F8FAFC100F1F5F9200E2E8F0300CBD5E140094A3B850064748B6004755697003341558001E293B9000F172A950020617

### gray

`--color-gray-500`

50F9FAFB100F3F4F6200E5E7EB300D1D5DB4009CA3AF5006B72806004B55637003741518001F2937900111827950030712

### zinc

`--color-zinc-500`

50FAFAFA100F4F4F5200E4E4E7300D4D4D8400A1A1AA50071717A60052525B7003F3F4680027272A90018181B95009090B

### neutral

`--color-neutral-500`

50FAFAFA100F5F5F5200E5E5E5300D4D4D4400A3A3A35007373736005252527004040408002626269001717179500A0A0A

### stone

`--color-stone-500`

50FAFAF9100F5F5F4200E7E5E4300D6D3D1400A8A29E50078716C60057534E70044403C8002925249001C19179500C0A09

### red

`--color-red-500`

50FEF2F2100FEE2E2200FECACA300FCA5A5400F87171500EF4444600DC2626700B91C1C800991B1B9007F1D1D950450A0A

### orange

`--color-orange-500`

50FFF7ED100FFEDD5200FED7AA300FDBA74400FB923C500F97316600EA580C700C2410C8009A34129007C2D12950431407

### amber

`--color-amber-500`

50FFFBEB100FEF3C7200FDE68A300FCD34D400FBBF24500F59E0B600D97706700B4530980092400E90078350F950451A03

### yellow

`--color-yellow-500`

50FEFCE8100FEF9C3200FEF08A300FDE047400FACC15500EAB308600CA8A04700A16207800854D0E900713F12950422006

### lime

`--color-lime-500`

50F7FEE7100ECFCCB200D9F99D300BEF264400A3E63550084CC1660065A30D7004D7C0F8003F62129003653149501A2E05

### green

`--color-green-500`

50F0FDF4100DCFCE7200BBF7D030086EFAC4004ADE8050022C55E60016A34A70015803D80016653490014532D950052E16

### emerald

`--color-emerald-500`

50ECFDF5100D1FAE5200A7F3D03006EE7B740034D39950010B981600059669700047857800065F46900064E3B950022C22

### teal

`--color-teal-500`

50F0FDFA100CCFBF120099F6E43005EEAD44002DD4BF50014B8A66000D94887000F766E800115E59900134E4A950042F2E

### cyan

`--color-cyan-500`

50ECFEFF100CFFAFE200A5F3FC30067E8F940022D3EE50006B6D46000891B27000E7490800155E75900164E63950083344

### sky

`--color-sky-500`

50F0F9FF100E0F2FE200BAE6FD3007DD3FC40038BDF85000EA5E96000284C77000369A18000759859000C4A6E950082F49

### blue

`--color-blue-500`

50EFF6FF100DBEAFE200BFDBFE30093C5FD40060A5FA5003B82F66002563EB7001D4ED88001E40AF9001E3A8A950172554

### indigo

`--color-indigo-500`

50EEF2FF100E0E7FF200C7D2FE300A5B4FC400818CF85006366F16004F46E57004338CA8003730A3900312E819501E1B4B

### violet

`--color-violet-500`

50F5F3FF100EDE9FE200DDD6FE300C4B5FD400A78BFA5008B5CF66007C3AED7006D28D98005B21B69004C1D959502E1065

### purple

`--color-purple-500`

50FAF5FF100F3E8FF200E9D5FF300D8B4FE400C084FC500A855F76009333EA7007E22CE8006B21A8900581C879503B0764

### fuchsia

`--color-fuchsia-500`

50FDF4FF100FAE8FF200F5D0FE300F0ABFC400E879F9500D946EF600C026D3700A21CAF80086198F900701A759504A044E

### pink

`--color-pink-500`

50FDF2F8100FCE7F3200FBCFE8300F9A8D4400F472B6500EC4899600DB2777700BE185D8009D174D900831843950500724

### rose

`--color-rose-500`

50FFF1F2100FFE4E6200FECDD3300FDA4AF400FB7185500F43F5E600E11D48700BE123C8009F12399008813379504C0519

## How to read the palette

Tailwind's palette is structured as 22 hue families with 11 shades each. The numbering is consistent across hues, so swaps stay coherent.

### Shades 50 → 950

Lower numbers are lighter, higher numbers are darker. 500 sits in the middle and is typically the "brand" shade — the one in your logo. 50 / 100 / 200 are tints for backgrounds; 800 / 900 / 950 are shades for dark mode.

### 17 colors + 5 grays

The five neutrals (slate, gray, zinc, neutral, stone) differ in warmth: slate is coolest, stone is warmest. Pick one and stay with it — mixing neutrals inside a single design system causes subtle hue drift in greys.

New in v4

## Tailwind v4 ships colors in OKLCH. Here's what changes.

Up through v3, Tailwind's palette was defined in HEX values that were hand-tuned to look "evenly spaced" — a heroic effort that still drifted across hues. v4 redefines every color as oklch() — a perceptually uniform color space — and the difference shows up immediately in dark mode and on wide-gamut displays.

The shade numbers stay the same, the HEX values stay (very nearly) the same, and existing utilities (bg-blue-500, text-slate-200) work without changes. What's new is that v4 exposes each color as a --color-<name>-<shade> CSS variable, and you can theme the whole system by overriding those variables in CSS instead of editing tailwind.config.js.

Practical implication: if you're extending the palette in 2026, define your custom shades in OKLCH from the start. The v4 docs lay out the math, and our color converter will translate any color into OKLCH instantly.

## Add your own brand color

In v4 you customize colors in CSS, not JavaScript. Drop this into your main stylesheet and bg-brand-500 starts working immediately.

```
/* CSS-first config in Tailwind v4 */
@import "tailwindcss";

@theme {
  --color-brand-50:  oklch(97% 0.02 280);
  --color-brand-500: oklch(58% 0.20 280);
  --color-brand-900: oklch(20% 0.10 280);
}

/* Use with: bg-brand-500, text-brand-50, ring-brand-900 */
```

Need help defining the OKLCH values? Use our color converter — paste your brand HEX and copy the oklch() output.

## Frequently asked questions

Where do these colors come from?

They are the default palette shipped with Tailwind CSS v4, published under the MIT license at tailwindcss.com. We reproduce them here for reference — the source of truth is always the official docs.

  Why does Tailwind use 500 as the "default" shade?

500 is the middle of the 50–950 scale and tends to be the most saturated, on-brand version of a hue. Adam Wathan picked the convention early in Tailwind's history and it has stuck because writing bg-blue-500 reads as "the blue".

  Is 950 new?

Yes — the 950 shade was added in Tailwind v3.3 (2023) specifically to support dark mode backgrounds. Before that the scale ended at 900, which often felt too light for "page background" surfaces in dark themes.

  Which gray should I use?

Pick one and commit. Slate (cool) works well with blue / purple brand colors; stone (warm) pairs with orange / red brands; zinc and neutral are the most "true" greys. Gray sits in the middle. Don't mix two grays in the same product — it produces subtle hue inconsistencies that the human eye picks up unconsciously.

  Why include slate and gray? They look identical.

They are similar but not identical. Slate has a slight blue cast (cooler), gray has a slight neutral cast. The difference is most visible in the 500–700 range. Many design teams pick the one that complements their accent color and stick with it.

  Can I use these colors outside Tailwind?

Absolutely. The HEX and OKLCH values are just colors — they work in any CSS, any framework, Figma, Sketch, anywhere. The "Tailwind" part is just the naming convention. Copy them and use them however you want.

## Pair with our other color tools

[### Color Converter

Convert any Tailwind shade into OKLCH, RGB, HSL, or platform-specific code.](/tools/color-converter/) [### Contrast Checker

Validate any two Tailwind shades against WCAG and APCA before shipping.](/tools/contrast-checker/)
