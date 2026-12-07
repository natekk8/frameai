# Scientific color palettes: colorblind-safe, free | LabCanvas

**Free account** · save your work, full figure editorSign up free

Home/Free tools/Scientific colour palettes

# Colorblind-safe scientific color palettes

41 published palettes checked for colour blindness, with previews and code for Python, R, MATLAB, Origin, Prism, Office and Adobe. Or check your own colours.

Loading Scientific colour palettes…

Pick a published colour palette for your scientific figures (Okabe–Ito, every Paul Tol scheme, viridis and cividis, Crameri’s batlow, roma and vik, ColorBrewer, Turbo, Kelly and Glasbey sets for many groups, and microscopy channel pairs), choose how many groups you have, see it on bar, line, scatter, heat-map and fluorescence previews as colour-blind readers, greyscale printing and a dark slide show it, and copy the colours for Python, R, MATLAB, Origin, Prism, PowerPoint or Adobe. Paste your own HEX codes or drop a figure to score its colours and get safer swaps.

Last updated 7 December 2026 · First published 8 October 2026

FreeNo sign-upRuns in your browserFigures

## At a glance

Scientific colour palettes at a glance

|  |  |
| --- | --- |
| Palettes | 41 published palettes, each with its source and citation |
| Checked for | Three types of colour blindness and greyscale, simulated with the Machado, Oliveira and Fernandes (2009) model |
| Measure | Smallest colour difference ΔEab∗ in CIELAB; 10 or more under red–green colour blindness counts as colour-blind friendly |
| Groups | 2–12; colour maps resampled in OKLab |
| Your colours | HEX codes or a figure image, read in your browser |
| Export | HEX, Python, R, MATLAB, CSS, JSON; .ase, .pal and Office theme .xml files; steps for Origin and Prism |
| Runs in | Your web browser; nothing is uploaded |
| Price | Free, no account needed |

## What it does

- 41 published palettes, each with its source and citation
- Check your own colours: paste HEX codes or drop a figure; clashing pairs named, safer swaps from Okabe–Ito and Paul Tol
- How many groups? Best safe sets for 2–12 groups; colour maps resampled in OKLab
- Previews: bar, line, scatter, heat map and a schematic fluorescence image, in greyscale and on a dark slide
- Simulated protanopia, deuteranopia and tritanopia with the smallest colour difference (ΔE)
- Code for matplotlib, ggplot2, MATLAB and CSS; files for Adobe (.ase), Origin (.pal) and Office theme colours (.xml)
- A shareable address for every palette or set of colours

## How to use the scientific colour palettes

1. **Say what you are colouring**Groups with no order need a qualitative palette; ordered values a sequential one; values around a midpoint a diverging one; fluorescence channels a microscopy pair. Set how many groups you have.
2. **Check it**Each palette is shown on sample charts under normal vision, protanopia, deuteranopia, tritanopia and greyscale, with the smallest colour difference measured and close pairs named. Your own colours get the same check and safer swaps.
3. **Copy or download**Copy the HEX list or code for matplotlib, ggplot2, MATLAB or CSS, follow the steps for Origin, Prism or Office, or download swatches for Adobe apps.

## How it works

Each palette is checked by simulating colour-vision deficiency with the **Machado, Oliveira and Fernandes (2009)** model in linear RGB and measuring colour differences in **CIELAB** (ΔEab∗). For categorical palettes the smallest difference between any two colours counts; for sequential and diverging maps, the difference between neighbouring steps, judged at 7 steps (or at the number of groups you choose). A smallest difference of 10 or more under protanopia and deuteranopia is labelled colour-blind friendly; 5 to 10 needs labels or markers. Microscopy channels are judged by hue and saturation alone (Δa∗b∗, 20 or more), because brightness changes across an image, and their overlaps are checked too.

**Number of groups.** A qualitative set gives its first n colours in the published order. A colour map is resampled to n steps by interpolating its published colours in **OKLab**, a perceptual colour space, keeping both end colours; Paul Tol’s discrete rainbow uses Tol’s own colour list for each number of steps.

**Your own colours.** HEX codes are read from any text. A figure’s main colours are found in the browser by k-means clustering in CIELAB on a small copy of the image, leaving out the white background and black text. When two colours clash, the tool tries each Okabe–Ito and Paul Tol colour in place of one of them and suggests the closest one that lifts the smallest colour-blind difference to 10 (or as high as any can).

**Where the colours come from.** Every value is taken from the palette’s published data: Paul Tol’s schemes from his `tol_colors` package, Crameri’s maps from `cmcrameri` (Scientific colour maps 9.0), viridis, cividis, magma and Turbo from matplotlib’s colour-map data, Kelly’s colours from the `pals` R package and the Glasbey set from `colorcet`. Sampled maps are evenly spaced samples of the 256-step source map.

## Worked example: colours for four groups, in Python, R and Prism

A bar chart with four groups (control and three treatments) that has to stay readable for colour-blind readers and in greyscale.

1. **Set 4 groups.** The tool lists the colour-blind-safe sets that have at least four colours, best first; Okabe–Ito is built for colour-vision deficiency. Use blue `#0072B2`, orange `#E69F00`, bluish green `#009E73` and vermillion `#D55E00`; skip the yellow `#F0E442`, which is too light on white.
2. **Check it** in the Colour-blind check tab, and keep the control a neutral grey if it should stand back.
3. **Use it.** Python (matplotlib): `plt.rcParams["axes.prop_cycle"] = plt.cycler(color=["#0072B2", "#E69F00", "#009E73", "#D55E00"])`. R (ggplot2): `scale_fill_manual(values = c("#0072B2", "#E69F00", "#009E73", "#D55E00"))`. MATLAB: `colororder([0 0.447 0.698; 0.902 0.624 0; 0 0.62 0.451; 0.835 0.369 0])`. GraphPad Prism: enter the RGB values (0, 114, 178 and so on) in each data set’s colour dialog and save them with Define Color Scheme.

For values with an order, such as concentration or time, use a sequential palette (viridis, cividis or batlow) rather than a rainbow: lightness then rises steadily, so the order survives colour blindness and greyscale printing. For values above and below a midpoint, such as fold change around 1, use a diverging palette centred on that midpoint. For two fluorescence channels, show green and magenta (or cyan and magenta) instead of green and red.

## Why not jet or rainbow?

Rainbow maps such as jet change lightness unevenly: bright bands (cyan, yellow) look like edges in the data that are not there, and real changes inside the dark blue or red ends disappear. In greyscale the order is lost, and red–green colour-blind readers cannot tell several bands apart. Crameri, Shephard and Heron (2020, Nature Communications 11, 5444) show how such maps distort data and recommend perceptually uniform maps instead. Use batlow, viridis or cividis for values from low to high; if a rainbow is required, Turbo is smoother than jet but still not readable in greyscale.

## Every palette, with its hex codes

- Okabe–Ito (qualitative, 8 colours): #E69F00 #56B4E9 #009E73 #F0E442 #0072B2 #D55E00 #CC79A7 #000000
- Paul Tol bright (qualitative, 7 colours): #4477AA #EE6677 #228833 #CCBB44 #66CCEE #AA3377 #BBBBBB
- Paul Tol vibrant (qualitative, 7 colours): #EE7733 #0077BB #33BBEE #EE3377 #CC3311 #009988 #BBBBBB
- Paul Tol muted (qualitative, 9 colours): #CC6677 #332288 #DDCC77 #117733 #88CCEE #882255 #44AA99 #999933 …
- Paul Tol high contrast (qualitative, 3 colours): #004488 #DDAA33 #BB5566
- ColorBrewer Dark2 (qualitative, 8 colours): #1B9E77 #D95F02 #7570B3 #E7298A #66A61E #E6AB02 #A6761D #666666
- ColorBrewer Set2 (qualitative, 8 colours): #66C2A5 #FC8D62 #8DA0CB #E78AC3 #A6D854 #FFD92F #E5C494 #B3B3B3
- Journal style (NPG-like) (qualitative, 10 colours): #E64B35 #4DBBD5 #00A087 #3C5488 #F39B7F #8491B4 #91D1C2 #DC0000 …
- Journal style (Lancet-like) (qualitative, 8 colours): #00468B #ED0000 #42B540 #0099B4 #925E9F #FDAF91 #AD002A #ADB6B6
- Viridis (sequential, 8 colours): #440154 #46327E #365C8D #277F8E #1FA187 #4AC16D #A0DA39 #FDE725
- Cividis (sequential, 6 colours): #00224E #35456C #666970 #948E77 #C8B866 #FEE838
- Magma (sequential, 6 colours): #000004 #3B0F70 #8C2981 #DE4968 #FE9F6D #FCFDBF
- ColorBrewer Blues (sequential, 6 colours): #EFF3FF #C6DBEF #9ECAE1 #6BAED6 #3182BD #08519C
- ColorBrewer RdBu (diverging, 7 colours): #B2182B #EF8A62 #FDDBC7 #F7F7F7 #D1E5F0 #67A9CF #2166AC
- ColorBrewer PuOr (diverging, 7 colours): #B35806 #F1A340 #FEE0B6 #F7F7F7 #D8DAEB #998EC3 #542788
- Paul Tol sunset (diverging, 11 colours): #364B9A #4A7BB7 #6EA6CD #98CAE1 #C2E4EF #EAECCC #FEDA8B #FDB366 …
- Paul Tol light (qualitative, 8 colours): #77AADD #EE8866 #EEDD88 #FFAABB #99DDFF #44BB99 #BBCC33 #AAAA00
- Paul Tol medium contrast (qualitative, 6 colours): #6699CC #004488 #EECC66 #997700 #EE99AA #994455
- Paul Tol pale (qualitative, 6 colours): #BBCCEE #FFCCCC #CCDDAA #EEEEBB #CCEEFF #DDDDDD
- Paul Tol dark (qualitative, 6 colours): #222255 #663333 #225522 #666633 #225555 #555555
- Paul Tol discrete rainbow (sequential, 14 colours): #D1BBD7 #AE76A3 #882E72 #1965B0 #5289C7 #7BAFDE #4EB265 #90C987 …
- Paul Tol iridescent (sequential, 23 colours): #FEFBE9 #FCF7D5 #F5F3C1 #EAF0B5 #DDECBF #D0E7CA #C2E3D2 #B5DDD8 …
- Paul Tol YlOrBr (sequential, 9 colours): #FFFFE5 #FFF7BC #FEE391 #FEC44F #FB9A29 #EC7014 #CC4C02 #993404 …
- Paul Tol incandescent (sequential, 11 colours): #CEFFFF #C6F7D6 #A2F49B #BBE453 #D5CE04 #E7B503 #F19903 #F6790B …
- Paul Tol BuRd (diverging, 9 colours): #2166AC #4393C3 #92C5DE #D1E5F0 #F7F7F7 #FDDBC7 #F4A582 #D6604D …
- Paul Tol PRGn (diverging, 9 colours): #762A83 #9970AB #C2A5CF #E7D4E8 #F7F7F7 #D9F0D3 #ACD39E #5AAE61 …
- Paul Tol nightfall (diverging, 17 colours): #125A56 #00767B #238F9D #42A7C6 #60BCE9 #9DCCEF #C6DBED #DEE6E7 …
- Crameri batlow (sequential, 10 colours): #011959 #103F60 #1C5A62 #3C6D56 #687B3E #9D892B #D29343 #F8A17B …
- Crameri lajolla (sequential, 10 colours): #191900 #33220F #5B3023 #8F403D #C7504B #E0724F #E79452 #EEB555 …
- Crameri oslo (sequential, 10 colours): #010203 #0F1E2E #143E62 #1C5D99 #3B7AC5 #7795CC #A1A3C4 #C5B2C2 …
- Crameri hawaii (sequential, 10 colours): #8A0079 #99365A #A05047 #A76839 #AD842E #B1A932 #A6D060 #8EE7A9 …
- Crameri roma (diverging, 11 colours): #7E1700 #984E14 #AC7726 #C1A343 #D2D484 #C0EAC3 #89DAD7 #4DB3CF …
- Crameri vik (diverging, 11 colours): #020A27 #253E5D #426B8A #6996B1 #B0C8D6 #F7F5F4 #DABFB1 #BC8970 …
- Crameri broc (diverging, 11 colours): #402911 #675329 #8A7A3E #B1A461 #D9D3B1 #F7FAF7 #BEE7EB #5AC2CA …
- Turbo (sequential, 11 colours): #30123B #455CCF #3E9BFE #19D5CD #46F884 #A4FC3C #E1DD37 #FEA732 …
- Kelly 20 colours (qualitative, 20 colours): #F3C300 #875692 #F38400 #A1CAF1 #BE0032 #C2B280 #848482 #008856 …
- Glasbey 20 colours (qualitative, 20 colours): #D70000 #8C3CFF #028800 #00ACC7 #98FF00 #FF7FD1 #6C004F #FFA530 …
- Cyan / magenta (microscopy, 2 colours): #00FFFF #FF00FF
- Green / magenta (microscopy, 2 colours): #00FF00 #FF00FF
- Green / magenta / blue (microscopy, 3 colours): #00FF00 #FF00FF #0000FF
- Red / green (avoid) (microscopy, 2 colours): #FF0000 #00FF00

## Frequently asked questions

### What colours should I use for a scientific figure?

For groups without an order, a colour-blind-safe qualitative palette such as Okabe–Ito or Paul Tol’s bright set, with no more than about six to eight colours. For ordered values, a sequential palette such as viridis or batlow; for values around a midpoint, a diverging palette such as vik or Paul Tol’s BuRd. Avoid red–green pairs and rainbow (jet) colour maps.

### How do I check if my colours are colour-blind safe?

Click Check your own colours, then paste your HEX codes or drop the figure (PNG or JPG). The tool scores the colours for protanopia, deuteranopia and tritanopia, names the pairs that look alike and suggests the closest Okabe–Ito or Paul Tol colours that fix them. The image never leaves your browser.

### How many colours can a colour-blind-safe palette have?

About eight. Okabe–Ito (8) and Paul Tol’s muted set (9) stay distinguishable for red–green colour blindness; no published set keeps 10 or more groups apart. For many categories, use Kelly’s or Glasbey’s colours with direct labels, or split the figure.

### How do I use these colours in Python, R, MATLAB or Prism?

Open the Export tab. Python gives a matplotlib colour cycle, ListedColormap or LinearSegmentedColormap; R gives ggplot2 scale\_\*\_manual or scale\_\*\_gradientn; MATLAB gives an RGB matrix for colororder or colormap. Prism has no palette file, so the tool lists the RGB values to enter and how to save them as a colour scheme.

### Can I import a palette into Origin, PowerPoint or Illustrator?

Yes. Download the Adobe swatches (.ase) for Illustrator, InDesign, Photoshop and Origin 2021 or later, the .pal file for any Origin version and GIMP, or the Office theme colours (.xml) for PowerPoint, Excel and Word, and follow the steps in the Export tab.

### Which colours should I use for fluorescence microscopy?

Green and magenta, or cyan and magenta, instead of green and red: red and green look alike with the most common colour blindness (Wong 2011; Jambor et al. 2021). With three or more channels, also show each channel separately in greyscale next to the merge.

### Should I use rainbow (jet) colour maps?

No. Rainbow maps are not perceptually uniform, create false boundaries and fail for colour-blind readers. Viridis, cividis or Crameri’s batlow are better choices; Turbo is a smoother rainbow when one is required.

### Are the journal-style palettes official?

No. They come from the ggsci R package, which offers palettes inspired by journal styles; journals do not require them.

## Link to this tool

Using it in a protocol, lab wiki or course page? Copy a link or citation.

`<a href="https://www.labcanvas.com/tools/palettes">Scientific colour palettes</a> (LabCanvas)`Copy HTML

`LabCanvas. Scientific colour palettes [online tool]. https://www.labcanvas.com/tools/palettes`Copy citation
