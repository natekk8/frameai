# [css-color-4] Evaluate static gamut mapping algorithms for oklab/oklch spaces · Issue #10579 · w3c/csswg-drafts · GitHub

1. w3c
2. csswg-drafts

## Repository navigation

- Code
- Issues4.7k (4.7k)
- Pull requests176 (176)
- Discussions
- Actions
- Projects
- Security and quality
- Insights

More items

# [css-color-4] Evaluate static gamut mapping algorithms for oklab/oklch spaces #10579

New issue

Copy link

New issue

Copy link

Open

Open

[[css-color-4] Evaluate static gamut mapping algorithms for oklab/oklch spaces](/w3c/csswg-drafts/issues/10579#top)#10579

Copy link

Labels

Needs Editscss-color-4Current Work

## Description

ccameron-chromium

opened on Jul 16, 2024

Issue body actions

Separating the action item "ccameron: review gamut mapping algorithms" from here into a new issue. Tagging in @foolip @LeaVerou @svgeesus for the more limited discussion here (please feel free to include anyone else).

From the linked resolution in the issue, these algorithms are not to be applied to the various RGB spaces. I'd like to scope my comments to just "gamut mapping to apply to oklab/oklch" spaces, since I feel a bit differently about XYZ and Lab spaces (I would want XYZ and Lab to follow RGB, because they are the canonical profile connection spaces used in ICC based color matching, and don't want to mix this discussion with those issues).

The properties that I'd like for the algorithm to apply to just-oklab/oklch are much looser. An iterative algorithm with quadratic convergence is quite fine.

There were lots of algorithms listed in issue 9449, so I'd like to collect a reduced list of candidates here to discuss.

To provide an extremely short list:

- Projecting in oklab [edit, fixed typo] to the Rec2020 gamut boundary along constant L
  - This is what's proposed in the spec (modulo termination conditions and iteration method)
  - We can write out the details for an exact solution that quadraticly converges (it's a bit of work, but I can do it if desired)
  - An exact solution for the exact Rec2020 boundary may not be desirable
    - There is some concave nastiness around the blue corner of the gamut that it would be nice to avoid.
    - There is also chrome reduction as discussed in the spec
    - Creating a "nicer-shaped" surface very close to the Rec2020 gamut might be a good solution here
- Projecting in Rec2020 YUV along constant Y
  - This is extremely fast and probably quite good.

👀React with 👀3Reacted by Miriam Suzanne, Johannes Odland and The Pain 123

## Activity

1. ### facelessuser commented on Jun 9, 2025

   facelessuser

   on Jun 9, 2025

   Contributor

   More actions

   You can actually get better results with Raytrace by increasing the iterations at the cost of the time it takes to perform another iteration. So it can be tuned a bit to get tighter results. I picked 4 iterations as a decent middle ground. I think at Rec. 2020 width you get a little more hue shift, but it was deemed within acceptable limits. You could probably even increase iterations to 5 and potentially still be competitive. Just something to note.
2. ### facelessuser commented on Jun 10, 2025

   facelessuser

   on Jun 10, 2025

   Contributor

   More actions

   Looking over the data, if holding lightness constant is a strong desire, then excluding the Chromium approach, I think the difference in deltas are negligible and the human eye isn't going to be able to pick out the difference, so generally, they all seem pretty good. So, that just leaves speed, and if that is the deciding metric, and storing a LUT in memory is acceptable, then I agree that the LUT based approach clearly wins.

   👍React with 👍2Reacted by James Stuckey Weber and Chris Lilley
3. ### jamesnw commented on Jun 11, 2025

   jamesnw

   on Jun 11, 2025

   More actions

   I realized I could quickly alter Edge Seeker to generate a rec2020-based LUT, and as I suspected, the performance dropped significantly. I've added it to the table above as `Edge Seeker rec2020`. It roughly matches the Chromium approach.

   I didn't see a quick way to switch RayTrace or Björn to get to the rec2020 boundary, but would suspect similar performance differences. The `clip to display gamut` step is likely to be the step with the largest non-Chroma change, so I still agree that the LUT/Edge Seeker algorithm is a good path forward.
4. ### facelessuser commented on Jun 11, 2025

   facelessuser

   on Jun 11, 2025

   Last edited by facelessuser

   Contributor

   More actions

   @jamesnw I would expect results in the same ballpark for the others as well. If you want to directly test, Björn's approach and raytrace can easily be adjusted to do rec2020 as well if your interested.

   For Björn's you need new Rec. 2020 matrices and coefficients (you can update the variable names). Also, update any conversions using the Color.js API to reference Rec.2020 opposed to P3.

   ```
                  lmsToP3Linear: [
   			[2.1399067304346517, -1.2463894937606181, 0.10648276332596672],
   			[-0.8847358357577675, 2.1632309383612007, -0.27849510260343346],
   			[-0.04857374640044416, -0.454503149714096, 1.5030768961145402]
   		],
   		P3Coeff: [
   			// Red
   			[
   				// Limit
   				[-1.36834899, -0.46664773],
   				// `Kn` coefficients
   				[1.2572445, 1.71580176, 0.5648733,  0.79507316, 0.58716363],
   			],
   			// Green
   			[
   				// Limit
   				[2.01150796, -2.0379096],
   				// `Kn` coefficients
   				[0.74087755, -0.4586733, 0.08182977, 0.12598705, -0.14570327],
   			],
   			// Blue
   			[
   				// Limit
   				[0.06454093, 2.29709336],
   				// `Kn` coefficients
   				[1.36920484e+00, -1.64666735e-02, -1.14197870e+00, -5.01064768e-01, 1.19905985e-03],
   			],
   		]
   ```

   For ray trace, you just need to update the RGB to LMS and LMS to RGB matrices. Also, update any conversions using the Color.js API to reference Rec.2020 and/or Linear Rec. 2020 opposed to P3.

   ```
   		oklchToLinearRGB (lch) {
   			// Convert from Oklab to linear RGB.
   			//
   			// Can be any gamut as long as `lmsToRgb` is a matrix
   			// that transform the LMS values to the linear RGB space.

   			let c = lch[1];
   			let h = lch[2];
   			// to lab
   			let result = [
   				lch[0],
   				c * Math.cos((h * Math.PI) / 180),
   				c * Math.sin((h * Math.PI) / 180)
   			];

   			// To LMS
   			util.multiply_v3_m3x3(
   				result,
   				[
   					[ 1.0000000000000000,  0.3963377773761749,  0.2158037573099136 ],
   					[ 1.0000000000000000, -0.1055613458156586, -0.0638541728258133 ],
   					[ 1.0000000000000000, -0.0894841775298119, -1.2914855480194092 ]
   				],
   				result
   			);
   			result[0] = result[0] ** 3;
   			result[1] = result[1] ** 3;
   			result[2] = result[2] ** 3;

   			// To RGB
   			util.multiply_v3_m3x3(
   				result,
   				[
   					[2.1399067304346517, -1.2463894937606181, 0.10648276332596672],
   					[-0.8847358357577675, 2.1632309383612007, -0.27849510260343346],
   					[-0.04857374640044416, -0.454503149714096, 1.5030768961145402]
   				],
   				result
   			);
   			return result;
   		},

   		LinearRGBtoOklch (rgb) {
   			// Convert from Oklch to linear RGB.
   			//
   			// Can be any gamut as long as `lmsToRgb` is a matrix
   			// that transform the LMS values to the linear RGB space.

   			// To LMS
   			let result = util.multiply_v3_m3x3(
   				rgb,
   				[
   					[0.6167557848654442, 0.3601984012264634, 0.023045813908092294],
   					[0.2651330593926367, 0.6358393720678492, 0.0990275685395141],
   					[0.10010262952034829, 0.20390652261661446, 0.6959908478630372]
   				]
   			);

   			result[0] = Math.cbrt(result[0]);
   			result[1] = Math.cbrt(result[1]);
   			result[2] = Math.cbrt(result[2]);

   			util.multiply_v3_m3x3(
   				result,
   				[
   					[ 0.2104542683093140,  0.7936177747023054, -0.0040720430116193 ],
   					[ 1.9779985324311684, -2.4285922420485799,  0.4505937096174110 ],
   					[ 0.0259040424655478,  0.7827717124575296, -0.8086757549230774 ]
   				],
   				result
   			);

   			let a = result[1];
   			let b = result[2];
   			return [
   				result[0],
   				Math.sqrt(a ** 2 + b ** 2),
   				constrainAngle((Math.atan2(b, a) * 180) / Math.PI)
   			];
   		},
   ```
5. ### jamesnw commented on Jun 11, 2025

   jamesnw

   on Jun 11, 2025

   More actions

   I added those, as well as my comparison code in this PR- color-js/apps#22.

   You can compare here-
6. ### facelessuser commented on Jun 11, 2025

   facelessuser

   on Jun 11, 2025

   Contributor

   More actions

   Yep, results are about what I expected, roughly in the same ballpark. Chromium is slightly different due to its rougher approximation, but generally in the same range.

   👍React with 👍1Reacted by James Stuckey Weber
7. ### svgeesus commented on Jun 11, 2025

   svgeesus

   on Jun 11, 2025

   Collaborator

   More actions

   > Looking over the data, if holding lightness constant is a strong desire, then excluding the Chromium approach, I think the difference in deltas are negligible and the human eye isn't going to be able to pick out the difference, so generally, they all seem pretty good.

   More or less. The ones that map to BT.2020 and then clip from there have a visually noticeable shift towards the saturated secondary colors, but the ones that go directly to Display P3 all look visually the same.

   > So, that just leaves speed, and if that is the deciding metric, and storing a LUT in memory is acceptable, then I agree that the LUT based approach clearly wins.

   I agree (and should have said so explicitly earlier). Notably, the speed difference between the LUT approach and simple clip is very small.
8. ### mirisuzanne commented on Jul 1, 2025

   mirisuzanne

   on Jul 1, 2025

   Contributor

   More actions

   What's the next step needed here? Do we need input from vendors on the LUT approach? Do we still need to select one of the methods, and add it to spec? Something else?
9. ### svgeesus commented on Jul 1, 2025

   svgeesus

   on Jul 1, 2025

   Collaborator

   More actions

   > Separating the action item "ccameron: review gamut mapping algorithms" from here into a new issue.

   The next step, now that others have

   - proposed algorithms
   - implemented them
   - evaluated the quality of the result
   - evaluated the speed of each
   - chosen a reduced list of candidates, as requested

   is that the original action item for @ccameron-chromium gets done.

   But I would certainly value input from other browser vendors, too.

   And once one (or more?) are selected, I will add them to the spec.

   👍React with 👍3Reacted by James Stuckey Weber, Miriam Suzanne and Robb Beal
10. ### ccameron-chromium commented on Aug 13, 2025

    ccameron-chromium

    on Aug 13, 2025

    ContributorAuthor

    More actions

    Given the scope (that these are applied to `oklab` and `oklch` spaces, and are targeting a static gamut), these are all good options to Chromium.

    The simpler the better, and the more likely to get picked up in implementation implemented. The "polyhedral thing" that I implemented in Chromium behind a flag is, in retrospect, too complicated.

    A simple operation operation (eg, projecting to the rec2020 gamut in linear space) would probably be my personal favorite.
11. ### svgeesus commented on Aug 13, 2025

    svgeesus

    on Aug 13, 2025

    Last edited by svgeesus

    Collaborator

    More actions

    > A simple operation operation (eg, projecting to the rec2020 gamut in linear space) would probably be my personal favorite.

    Since linear-light spaces are not perceptually uniform, it would need to be shown that the results from that operation are good enough (and that it is significantly faster than the best of the options presented here).

    > these are all good options to Chromium.

    It would be great to hear from the Gecko and WebKit point of view as well.
12. ### svgeesus commented on Aug 19, 2025

    svgeesus

    on Aug 19, 2025

    Collaborator

    More actions

    Proposed Resolution: Add EdgeSeeker and Raytrace GMA (to rec2020) to CSS Color 4

    @astearns I think this one could be async
13. svgeesus

    added

    Async Resolution: ProposedCandidate for auto-resolve with stated time limit

    on Aug 19, 2025
14. ### LeaVerou commented on Aug 19, 2025

    LeaVerou

    on Aug 19, 2025

    Last edited by LeaVerou

    Member

    More actions

    Adding some data I recently observed and I haven't seen brought up before. It appears that clipping produces a *much* worse color for higher lightnesses whereas it is much more acceptable for medium to low lightness even for fairly substantial clips.

    Demo:
    Tweak the color on the left and see how different L values render, both raw in the browser (currently clipped) and gamut mapped to P3 and sRGB.
    The very light colors suffer the most, even when the original color (before the L adjustment) was only slightly out of gamut:

    This comes up a lot with dynamic tint generation (what originally prompted this).

    Whereas for the rest, you need to be much more significantly OOG to see a significant difference, so this approach would work fine:

    I wonder if rather than having a fixed "gamut map to REC 2020 and then clip" algorithm we could have a fast lightness test and take different code paths, using clipping more for darker colors and more gamut mapping for very light colors.

    Edit: NVM perhaps. The issue is probably that after the L adjustment the lighter colors are more wildly OOG, so gamut mapping them to Rec.2020 first is fine. I added a scale that does just that:

    👍React with 👍1Reacted by Robb Beal
15. astearns

    added this to  CSSWG August 2025 meeting agendaon Aug 19, 2025
16. astearns

    moved this to Tuesday Afternoon in  CSSWG August 2025 meeting agendaon Aug 19, 2025
17. ### css-meeting-bot commented on Aug 19, 2025

    css-meeting-bot

    on Aug 19, 2025

    Member

    More actions

    The CSS Working Group just discussed `[css-color-4] Evaluate static gamut mapping algorithms for oklab/oklch spaces`, and agreed to the following:

    - `RESOLVED: Add these 2 algorithms to the spec with details on why you'd chose one or the other and require one of the three`The full IRC log of that discussion
    <emilio> ChrisL: current gamut mapping in css spec is inefficient
    <emilio> ... lots of people want it because otherwise you get random colors
    <emilio> ... we did a bunch of work writing and implementing the algorithms
    <emilio> ... implementors seem fine with it
    <emilio> fantasai: should be required?
    <emilio> ChrisL: my preference would be to put the three in the spec with notes about performance / quality
    <emilio> ... and require implementing at least one of them
    <emilio> fantasai: are they close visually?
    <emilio> ChrisL: all of them are vastly better than clip
    <emilio> fantasai: sounds great
    <fantasai> s/fantasai: are they/florian: are they/
    <emilio> florian: if we spec 3 or 2 and then in a while we realize everyone uses the same one we can adjust but this is a great first step
    <fantasai> It might be that all browsers pick the same one, but some other CSS implementations pick a different one due to different market/hardware target, and that's probably ok
    <emilio> PROPOSED: Add these 2 algorithms to the spec with details on why you'd chose one or the other and require one of the two
    <emilio> florian: do we want to require one of the two? or allow clipping as well?
    <fantasai> s/clipping/original one/
    <emilio> s/clipping/the one in the spec
    <emilio> ChrisL: the two we're adding are approximations to the one in the spec
    <emilio> florian: then it seems we should have the three?
    <emilio> fantasai: seems fine
    <emilio> RESOLVED: Add these 2 algorithms to the spec with details on why you'd chose one or the other and require one of the three
18. astearns

    added

    Needs Edits

    and removed

    Async Resolution: ProposedCandidate for auto-resolve with stated time limit

    on Aug 19, 2025
19. ### facelessuser commented on Aug 19, 2025

    facelessuser

    on Aug 19, 2025

    Contributor

    More actions

    > Adding some data I recently observed and I haven't seen brought up before. It appears that clipping produces a much worse color for higher lightnesses whereas it is much more acceptable for medium to low lightness even for fairly substantial clips.

    This is something I've brought up before. Clipping and gamut mapping that preserves lightness and hue are good for different things. The "gamut map to Rec. 2020 and then clip" was proposed to favor images, but not for applications like you are demonstrating. Preserving lightness and hue throughout the entire gamut mapping process obviously serves your use case better.

    This is one of the reasons I've thought that gamut mapping images and gamut mapping colors in CSS don't necessarily need to use the same approach, or at the very least should give you a choice. If coming from the approach that only one algorithm is desired, I think the "gamut map to Rec. 2020 and then clip" was supposed to be an approach to kind of meet in the middle; gamut map extreme colors, but then clip to make sure images look good.
20. ### mirisuzanne commented on Aug 19, 2025

    mirisuzanne

    on Aug 19, 2025

    Contributor

    More actions

    It's not clear to me if this resolution only applies to oklab/oklch colors?
21. ### jamesnw commented on Aug 19, 2025

    jamesnw

    on Aug 19, 2025

    More actions

    > It's not clear to me if this resolution only applies to oklab/oklch colors?

    It's also unclear to me, but to gather the relevant info-

    The initial resolution was "Gamut map all device independent color spaces" and "RGB color spaces (srgb, display-p3, rec2020, a98rgb) do not gamut map."

    Device independent would include Lab, LCH, Oklab, and OKLch. XYZ spaces aren't specifically mentioned in the resolution. @ccameron-chromium suggests limiting this change to just Oklab and OKLch.

    In addition to specifying the impacted spaces, we should specify when gamut mapping is triggered in a case like this-

    ```
    a {
      background: linear-gradient(in rec2020, oklch(70% 0.5 340), oklch(90% 0.5 200));
    }
    b {
      background: linear-gradient(in oklch, yellow, blue);
    }
    ```

    I would expect `a` to be clipped and `b` to be gamut mapped where it goes out of rec2020- in other words, the interpolation space, not the space of the colors being interpolated, would be the deciding factor.
22. ### svgeesus commented on Aug 20, 2025

    svgeesus

    on Aug 20, 2025

    Collaborator

    More actions

    > It's not clear to me if this resolution only applies to oklab/oklch colors?

    I believe that was explicitly the intent (which will require spec changes, because currently gamut mapping is invoked whenever a color value is outside the gamut of the display device).

    > Device independent would include Lab, LCH, Oklab, and OKLch. XYZ spaces aren't specifically mentioned in the resolution. @ccameron-chromium suggests limiting this change to just Oklab and OKLch.

    Right. I believe that the motivations were:

    - ICC profile handling relies on CIE Lab (D50) and CIE XYZ (D50) so those should not be altered
    - OkLab (and OkLCH) are optimized for hue linearity over moderately wide-gamut colors, but were not designed for (and give very odd results) for ultra-wide gamut and especially, for imaginary colors

    Thus, the agreement that such colors should be gamut mapped into the BT.2020 gamut, which is wide gamut but does not have any imaginary colors.

    It isn't clear to me when this happens and whether the result of such mapping is reflected in the computed value.
23. ### svgeesus commented on Jan 22, 2026

    svgeesus

    on Jan 22, 2026

    Collaborator

    More actions

    > It isn't clear to me when this happens and whether the result of such mapping is reflected in the computed value.

    It still isn't clear, any takers?
24. ### svgeesus commented on Jan 22, 2026

    svgeesus

    on Jan 22, 2026

    Collaborator

    More actions

    > I would expect `a` to be clipped and `b` to be gamut mapped where it goes out of rec2020- in other words, the interpolation space, not the space of the colors being interpolated, would be the deciding factor.

    That seems reasonable, so next question: is it

    - the colors being interpolated
    - the interpolated result

    which is gamut mapped? The first option involves less computation but it is trivial in polar spaces to get an oog result from two in-gamut colors.
25. ### LeaVerou commented on Jan 22, 2026

    LeaVerou

    on Jan 22, 2026

    Member

    More actions

    @ccameron-chromium what is the status on this? Where is it blocked? We're going to hit web compat if we don't ship gamut mapping soon.
26. svgeesus

    added 2 commits that reference this issue on Jan 22, 2026

    [[css-color-4] More even-handed description of clipping, showing some …](https://github.com/w3c/csswg-drafts/commit/bc7fd94f67ed465cfaf48d0ed64b01b6cac9c76b)

    ...

    bc7fd94

    [[css-color-4] Added initial drafts for EdgeSeeker and Ray Trace Gamut…](https://github.com/w3c/csswg-drafts/commit/f5642b931d905128daa075fdfeba6c9e74475b5a)

    ...

    f5642b9
27. ### svgeesus commented on Jan 22, 2026

    svgeesus

    on Jan 22, 2026

    Last edited by svgeesus

    Collaborator

    More actions

    @jamesnw @facelessuser I have committed early drafts or EdgeSeeker and Ray Trace sections into the spec (including a figure of yours, @facelessuser which I request permission to use - please let me know and I will of course remove it if you would rather not).

    This commit gives implementations a free choice of the three algorithms but they must use one of them whenever CSS says a GM is required. Which is currently when mapping to a display.

    We also have a resolution to use GMA to rec2020 to tame `Oklab` and `Oklch`, which is not yet in the spec and **will affect computed values.**

    The main blocker from my POV is generating pseudocode versions of these algorithms; they are faster than the binary search with local MINDE but the code is somewhat more complex and might not lend itself to pseudocode. But these algorithms need to be implementable from the spec.

    I didn't add timing results but did add general mentions of quality/speed/memory tradeoffs.
28. ### facelessuser commented on Jan 22, 2026

    facelessuser

    on Jan 22, 2026

    Contributor

    More actions

    @svgeesus You are free to use the image.

    ❤️React with ❤️2Reacted by Chris Lilley and Alan Stearns
29. ### jamesnw commented on Jan 23, 2026

    jamesnw

    on Jan 23, 2026

    More actions

    @svgeesus While I wish I could claim credit, Edgeseeker was contributed by @ardov in color-js/color.js#448.

    👍React with 👍2Reacted by Chris Lilley and Robb Beal

    ❤️React with ❤️1Reacted by Alexey Ardov
30. ### facelessuser commented on Jan 23, 2026

    facelessuser

    on Jan 23, 2026

    Last edited by facelessuser

    Contributor

    More actions

    This can help as a starting point for pseudo-code for the raytrace algorithm.

    To ensure better performance, it is assumed that gamut mapping between the supported CSS gamuts (sRGB, Display P3, and
    Rec. 2020) is performed with direct conversions between the linear RGB space to Oklab using matrices that combine the
    translation of linear RGB to XYZ and XYZ to LMS. These can be done in separate steps, but combining these
    calculations in one matrix can reduce the number of multiplications.

    RGB gamuts are assumed to be simple rectangular prisms, positioned at [0, 0, 0] extending in the positive direction.
    While there is no requirement that the gamut be limited to [1, 1, 1], we will assume SDR lightness, and assume max
    values of [1, 1, 1] equalling OkLCh [1, 0, 0]. Colors that exceed the minimum OkLCh lightness of 0 and 1 would exceed
    this range and be clamped to black or white, respectively. The important thing to note is that the lightness check
    corresponds with the RGB constraints.

    The ray trace algorithm is based on the slab method ().

    1. Assume `start` to be an anchor within the RGB gamut and `end` to be the color we wish to locate on the RGB gamut surface.
    2. Assume `bmin` and `bmax` to be arrays with the gamut's lower and upper bounds, respectively. These could be collapsed to a single value variable, as practically all component min and max values will be the same for all color channels.
    3. Set `tfar` to infinity or some very large number.
    4. Set `tnear` to -infinity or some very large, negative number.
    5. Let `direction` be a 3-element array.
    6. For `(i = 0; i < 3; i++)`:
       1. `a = start[i]`
       2. `b = end[i]`
       3. `d = b - a`
       4. store `d` in `direction[i]`
       5. if `d != 0`:
          6. `inv_d = 1 / d`
          7. `t1 = (bmin[i] - a) * inv_d`
          8. `t2 = (bmax[i] - a) * inv_d`
          9. `tnear = max(min(t1, t2), tnear)`
          10. `tfar = min(max(t1, t2), tfar)`
       6. else if `a < bmin[i]` or `a > bmax[i]` return an indictation that no intersection was found
    7. If `tnear > tfar` or `tfar < 0`, return an indication that no intersection was found
    8. If `tnear < 0`, set tnear to tfar, favoring the first intersection in the direction `start` -> `end`
    9. If `tnear` is infinite (or matches the initial very large value), return an indication that no intersection was found.
    10. Return the intersection by interpolation such that each index `i` in the intersection corresponds to `start[i] + direction[i] * tnear`.

    To perform the ray trace gamut mapping approach:

    1. If `orign` is within the target CSS gamut, return `orign`.
    2. Convert `origin` to OkLCh as `oklch_orign`.
    3. If `oklch_origin` lightness exceeds 1, white is returned.
    4. If `oklch_origin` lightness is below 0, black is returned.
    5. Lightness and hue are saved for later use as `l_origin` and `h_origin`.
    6. Using `l_origin`, 0, and `h_origin` create an achromatic OkLCh color and convert it to the linear RGB gamut as `anchor`.
    7. `oklch_origin` is then converted to the linear RGB gamut as `rgb_origin`
    8. Set a lower threshold of 1e-6 as `low`. It is assumed the minimum value is 0 and that all channels have the same minimum. The value should be small relative to the unit type. 64 bit could easily be as small as 1e-14, but 1e-6 is fine.
    9. Set a higher threshold of `1 - low` as high. 1 represents the max channel value, and it is assumed all channels have the same max.
    10. Store the current `rgb_origin` as `last`
    11. For `(i = 0; i < 4; i++)`:
        1. If `i > 0`:
           1. Convert `rgb_origin` to OkLCh and set lightness and hue to `l_origin` and `h_origin` respectively. This places the current color back on the chroma reduction curve if it has deviated.
           2. Convert back to linear RGB and store in `rgb_origin`
        2. Cast a ray from the `anchor` to `rgb_origin` and save the gamut intersection as `intersection`.
        3. If `intersection` was not found, update `rgb_origin` with `last` and exit the loop.
        4. If `i > 0` and each component in `rgb_origin` is between the `low` and `high` threshold, update `anchor` with `rgb_origin`. This means `rgb_origin` is below the gamut surface, use it as an anchor closer to the gamut surface.
        5. Update `rgb_origin` and `last` with `intersection`.
    12. Clip `rgb_origin` to gamut, trimming off any noise.
    13. Convert `rgb_origin` back to the color space of `origin` and update `origin`.

    🎉React with 🎉1Reacted by Chris Lilley
31. ### facelessuser commented on Jan 23, 2026

    facelessuser

    on Jan 23, 2026

    Contributor

    More actions

    Updated a few typos, added more clarification, and fixed a missed check in the algorithm. Hopefully, everything is accurate now, but feel free to ask questions if anything is unclear.
32. ### svgeesus commented on Jan 23, 2026

    svgeesus

    on Jan 23, 2026

    Collaborator

    More actions

    Will do but thanks, this is great!
33. ### svgeesus commented on Jan 24, 2026

    svgeesus

    on Jan 24, 2026

    Last edited by svgeesus

    Collaborator

    More actions

    > 2. b = start[i]

    That should be b = end[i], right, same as this code
34. ### facelessuser commented on Jan 24, 2026

    facelessuser

    on Jan 24, 2026

    Contributor

    More actions

    Yep, typo on my part.
35. ### svgeesus commented on Jan 24, 2026

    svgeesus

    on Jan 24, 2026

    Collaborator

    More actions

    > - Clip `rgb_origin` to gamut, trimming off any noise.
    > - Convert `rgb_origin` back to the color space of `origin` and update `origin`.

    Should those be in the opposite order, ie convert then clip, because the conversion might also introduce some floating point noise?
36. svgeesus

    added a commit that references this issue on Jan 24, 2026

    [[css-color-4] dded pseudocode for the ray trace gamut mapping algorit…](https://github.com/w3c/csswg-drafts/commit/381dd9d080755f16d4db2e59d0776731ee54b5d4)

    ...

    381dd9d
37. ### facelessuser commented on Jan 24, 2026

    facelessuser

    on Jan 24, 2026

    Contributor

    More actions

    What if origin is in something like Oklab and fitting within linear sRGB? You want to clip while still in linear sRGB. I guess if the final color representation is in the same gamut as the fitting is done in, you could clip after 🤷🏻. I guess you can make the call based on how it's specifically used in CSS.

    👍React with 👍1Reacted by Chris Lilley
38. ### svgeesus commented on Jan 24, 2026

    svgeesus

    on Jan 24, 2026

    Collaborator

    More actions

    If you get a chance, a quick review of what is in the spec now would be super helpful. It isn't a straight cut and paste: I tried to make it in the WHATWG spec pseudocode style, in general, and to say things the same way as the binary search GMA pseudocode, in particular.

39. ### facelessuser commented on Jan 25, 2026

    facelessuser

    on Jan 25, 2026

    Contributor

    More actions

    @svgeesus

    ## GMA algorithm

    2) seems to have a comment at the end that needs to be removed `!-- constrain to SDR lightness range, which gamut maps to black or white -->`

    5) has `and h_origin.` at the end which should be removed

    ## Ray trace algorithm

    6) `if (tnear > tfar or tfar < 0` Seems it is missing a `)`

    9) `for (i =0; i lt; 3; i++):` I think you mean t `i < 3`, maybe an HTML enitity typo?

    9) and 10) seem to reuse `end` to store the intersection. This should probably not be done, assuming `end` is the current RGB point and not a copy. Once we've got the intersection, we want to use that RGB point (not the intersection) to update the anchor, but only after we've used the old anchor. If we overwrite the RGB point with the intersection, we'll end up not having the anchor update properly. Depending on the language, this could be handled a number of ways, `end` is a copy of the data, you could pass in a reference to an array that will be filled with the intersection, you could allocate and return a new array as well, etc. I think this should be written in a way that does not lead people to believe they could overwrite the original data.

    Outside of that, I think everything seems correct. We'll see if/when people start to try and implement.
40. ### facelessuser commented on Jan 25, 2026

    facelessuser

    on Jan 25, 2026

    Contributor

    More actions

    @svgeesus Some notes on the description:

    > The color to be mapped is first converted to Oklch, and then the achromatic version of that color is generated, which will be the neutrax axis anchor. These two colors are then converted to the linear-light version of the target RGB space.

    I think you meant "neutral" not "neutrax"

    > This process a maximum of three times, each time finding a better, closer color on the path. Finally, simple clipping is used to account for floating point math errors.

    I think you meant "This process *is performed* a maximum of three *additional* times"

    👍React with 👍1Reacted by Chris Lilley
41. svgeesus

    added 2 commits that reference this issue on Jan 25, 2026

    css-color-4 fix typos noted in review comments #10579

    ccc16f1

    [[css-color-4] Correct ray trace algorithm to not overwrite `end`, #10579](https://github.com/w3c/csswg-drafts/commit/7d4ae566b494d7d2bbb7736eff2092e448ac5e8c)

    ...

    7d4ae56
42. ### svgeesus commented on Jan 25, 2026

    svgeesus

    on Jan 25, 2026

    Collaborator

    More actions

    > 9. and 10) seem to reuse `end` to store the intersection. This should probably not be done, assuming `end` is the current RGB point and not a copy. Once we've got the intersection, we want to use that RGB point (not the intersection) to update the anchor, but only after we've used the old anchor. If we overwrite the RGB point with the intersection, we'll end up not having the anchor update properly. Depending on the language, this could be handled a number of ways, `end` is a copy of the data, you could pass in a reference to an array that will be filled with the intersection, you could allocate and return a new array as well, etc. I think this should be written in a way that does not lead people to believe they could overwrite the original data.

    Ah yes, it should not clobber `end` because it is called in a loop. Like here in color.js. Good catch, fixed.
43. ### facelessuser commented on Jan 25, 2026

    facelessuser

    on Jan 25, 2026

    Contributor

    More actions

    Yep, it looks good now.
44. ### facelessuser commented on Jan 29, 2026

    facelessuser

    on Jan 29, 2026

    Last edited by facelessuser

    Contributor

    More actions

    @svgeesus I'd like to make one small change to the algorithm. Seeing the ray trace algorithm made it into the spec, and even though I've been using the algorithm for a year and half, I started putting it through some extensive testing, just to make sure. This exposed a rare issue that can occur, which is easy for us to fix.

    Change this:

    ```
    8. if tnear is infinite (or matches the initial very large value)
       - return INTERSECTION NOT FOUND
    ```

    to

    ```
    8. if tnear is greater than 10
       - return INTERSECTION NOT FOUND
    ```

    Basically, when this value is getting large, we are really close to the gamut surface. Infinity is basically a perfect scenario, but any large value can indicate we are close enough to the surface to consider we are done. If we accept too large of values, it can throw off our intersection calculation.

    Just to illustrate the issue. Consider this value `color(srgb 1.0000000000000004 0.19694944045886786 0.026717808177518357)`, which is very close to the surface. On the fourth iteration, we get a very large `tnear` that is not infinity. This causes our intersection to be calculated incorrectly.

    With the fix in place, it clears up the issue as we now just stop when the value is too big.

    👍React with 👍2Reacted by Chris Lilley and Romain Menke
45. ### svgeesus commented on Jan 29, 2026

    svgeesus

    on Jan 29, 2026

    Collaborator

    More actions

    @facelessuser so presumably Coloraide and color.js should be patched for this change, too?
46. ### facelessuser commented on Jan 29, 2026

    facelessuser

    on Jan 29, 2026

    Contributor

    More actions

    @svgeesus I've already patched it over in the color.js reference. I've patched it in ColorAide, but haven't released it yet.

    👍React with 👍1Reacted by Chris Lilley
47. svgeesus

    added a commit that references this issue on Jan 29, 2026

    [[css-color-4] Correction to ray trace to avoid throwing off our inter…](https://github.com/w3c/csswg-drafts/commit/6b5ddae905e9067fa1ce09745f2a10f13659f167)

    ...

    6b5ddae
48. ### svgeesus commented on Jan 29, 2026

    svgeesus

    on Jan 29, 2026

    Collaborator

    More actions

    > I've already patched it over in the color.js reference.

    yes, I see

    - color-js/apps@3c6ef57
49. ### jamesnw commented on Jan 29, 2026

    jamesnw

    on Jan 29, 2026

    More actions

    I opened color-js/color.js#713 to port EdgeSeeker and Ray Trace into the color.js package, as they are currently just in the Color.js/apps playground.

    👍React with 👍1Reacted by Chris Lilley
50. facelessuser

    added a commit that references this issue on Jan 30, 2026

    [[css-color-4] Correction to ray trace to avoid throwing off our inter…](https://github.com/facelessuser/csswg-drafts/commit/31037c11d5638f828e7dda670f59339d4801018d)

    ...

    31037c1
51. ### facelessuser commented on Jan 30, 2026

    facelessuser

    on Jan 30, 2026

    Contributor

    More actions

    @svgeesus As hard as it is to say, my earlier fix was dumb. While it "works" I jumped too quickly with a Band-Aid. I've created a PR #13416. That shows a proper fix.

    Long story short, this is a numerical instability issue due to floating-point numbers. Just artificially clamping `tnear` is not the correct approach. The real solution is ensuring the direction is not too small (greater than some epsilon suitable for the unit type).

    Anyway, it looks like I don't meet some criteria in PR due to affiliation, but that at least shows what it is that should be done.
52. ### facelessuser commented on Jan 30, 2026

    facelessuser

    on Jan 30, 2026

    Contributor

    More actions

    Color.js is updated, and ColorAide has been released with the updates and now does gamut mapping with the ray trace approach using OkLCh.

    The reason the recent issue went undetected for so long was simply that the threshold of `1e-6` prevented the anchor from getting too close to the target color most of the time. When I was stress testing over the last couple of days, I made that threshold even smaller, which exposed the numerical instability as the direction approached zero.

    `tnear` is allowed to be very big, and should be at times, but when the direction is smaller than the floating point precision, `tnear` can be large and nonsense. Only because we are often working with small values that do not trigger this case, `tnear` is usually relatively small. That was my mistake, and if I had spent just a little longer thinking about it, I would have come to that conclusion the first time.

    👍React with 👍1Reacted by Chris Lilley
53. ### svgeesus commented on Feb 2, 2026

    svgeesus

    on Feb 2, 2026

    Collaborator

    More actions

    Thanks for the explanation, and your attention to detail is greatly appreciated.
54. svgeesus

    added a commit that references this issue on Feb 18, 2026

    [[css-color-4] Correction to ray trace to avoid throwing off our inter…](https://github.com/w3c/csswg-drafts/commit/00ea1988664c7ee79398dad71e96e5b8bd4b71a7)

    ...

    00ea198
55. ### jparnzen commented on Mar 25, 2026

    jparnzen

    on Mar 25, 2026

    Last edited by jparnzen

    More actions

    @svgeesus, @facelessuser : I think there may be a logic error near the end of the raytrace pseudocode in the 2026-02-27 draft.

    At `11. set clipped to clip(current)`, `current` doesn't exist.

    I think in the 2026-02-02 draft, that step was:

    ```
    let `clipped` be `origin_rgb` clipped to gamut (components in the range 0 to 1), thus trimming off any noise due to floating point inaccuracy
    ```

    There is a `current_OkLCh` that looks to be defined locally to the loop in the logic, but `origin_rgb` gets based on it. So should `current` still be `origin_rgb`?
56. ### jparnzen commented on Mar 25, 2026

    jparnzen

    on Mar 25, 2026

    More actions

    One more possible error:

    The fifth bullet comparison under `cast a ray`, under line item 5 (`if abs(d) < 1E-12`) should be greater-than and not less-than.

    I've confirmed this is greater-than in both the colorjs.io gamut mapping playground raytrace code and in the ColorAide raytrace code. With less-than, the enclosed logic doesn't seem to execute, or rarely will.

    Aside: what's the basic concept for the value of 1e-12? Is it an epsilon to account for floating point fudging?
57. ### facelessuser commented on Mar 25, 2026

    facelessuser

    on Mar 25, 2026

    Last edited by facelessuser

    Contributor

    More actions

    @jparnzen Yep, I think the sign is backwards.

    As to why it is needed? Basically, when the value gets too small, you are just dealing with floating-point noise. When you divide by these small values later, you get very, very big values that cause things to break. Basically, it's needed for numerical stability. This is a normal issue that can occur in algorithms sometimes that need to avoid zero, as we do in this algorithm. Depending on what you do after, sometimes the algorithm can tolerate such values, but in this case, it cannot.

    > There is a current\_OkLCh that looks to be defined locally to the loop in the logic, but origin\_rgb gets based on it. So should current still be origin\_rgb?

    I'll have to take a closer look tomorrow, but it's likely that if it doesn't match the reference implementation in Color.js, it probably needs updating. Color.js *should* follow the algorithm pretty close, except for one step to sanely handle some HDR cases, as it handles more than what is defined in the CSS level 4 spec.

    👍React with 👍1Reacted by John ARNZEN
58. ### facelessuser commented on Mar 25, 2026

    facelessuser

    on Mar 25, 2026

    Contributor

    More actions

    Actually, I took a look tonight.

    > So should current still be origin\_rgb?

    Yes, `current` is ambiguous, and `origin_rgb` is probably appropriate as it gets converted to the destination and then gets clipped.

    👍React with 👍1Reacted by John ARNZEN
59. ### jparnzen commented on Jun 9, 2026

    jparnzen

    on Jun 9, 2026

    More actions

    I hope I'm not barging into the discussion by letting you all know this, but Firefox Nightly v153 has 2 of the 3 GMAs (local MINDE and raytracing) implemented for testing and review. Users can set the GMA under `about:config` by setting `layout.css.gamut-mapping.method` to 0 (default, simple clipping), 1 (local MINDE), and 2 (raytracing).

    If all goes well, this should graduate to full GA with v153. If anyone notices any issues or has improvements, please file a bug in Firefox's bugzilla.

    Many thanks to you all for your hard work on these standards and algorithms! Once edgeseeker is added to the draft, I'll submit a new patch to the Firefox team to get it added (I've been picking at it here, translating the javascript to rust, so if I can help with anything here, please let me know, I'm glad to help!).

    👍React with 👍2Reacted by Jayden Pearse and Miriam Suzanne
60. ### jamesnw commented on Jun 10, 2026

    jamesnw

    on Jun 10, 2026

    More actions

    @jparnzen Thanks for implementing this! I did some light kicking of tires, and filed  with some oddities I observed.

    👍React with 👍1Reacted by John ARNZEN
61. ### facelessuser commented on Jun 10, 2026

    facelessuser

    on Jun 10, 2026

    Contributor

    More actions

    It's nice seeing these starting to get implemented. It does seem there is something a little off about the Raytrace one, though. It'll be nice to figure out exactly what that is and see if it was just some confusion in the spec or something else that needs clarification.

    👍React with 👍1Reacted by John ARNZEN
62. ### facelessuser commented on Jun 10, 2026

    facelessuser

    on Jun 10, 2026

    Last edited by facelessuser

    Contributor

    More actions

    I was looking at the implementation here: .

    I think I may know what the issue is. The Color.js implementation is using float 64, and that is also what ColorAide (what I developed it under) is using, so threshold values were selected, assuming float 64. The raytrace threshold of 1e-12 is likely too large for float 32 and needs to be adjusted to be smaller. You have about 15 - 16 decimals of precision in float 64, but only 6 - 7 in float 32.

    I imagine the 1e-6 is probably still okay for anchor distance from the gamut surface. I suspect if Firefox were to lower the raytrace threshold to work within float 32 (maybe 1e-6 or 1e-5), the Raytrace results will improve, assuming I'm not missing something.

    If this ends up being the case, we should add a note in the spec about good 32-bit suggestions.

    👍React with 👍1Reacted by John ARNZEN
63. ### jparnzen commented on Jun 10, 2026

    jparnzen

    on Jun 10, 2026

    More actions

    @jamesnw , @facelessuser : Thank you both for taking a look and finding/filing some issues! I'll go over the Firefox code in the morning to do more testing, and give the loosened f32 epsilon a try to see how it affects results. I'll let you know what I find, and will check with emilio and tlouw at Mozilla about getting issues fixed.

    👍React with 👍2Reacted by Isaac Muse and Jayden Pearse
64. ### jparnzen commented on Jun 10, 2026

    jparnzen

    on Jun 10, 2026

    Last edited by jparnzen

    More actions

    @facelessuser, @jamesnw : it looks like the `cast_ray` comparison epsilon/threshold value for f32s is the culprit. I changed it from `1e-12` to `1e-6`, recompiled Nightly, and @jamesnw's bugzilla tests look to be passing now--no weird neon green line in the one gradient, and no spurious purple bars in the other gradient. Same with the gradient GM playground link. So the precision seems to be the source, and I'll put together a new patch for Firefox to update it. Let me know if you'd like me to create an issue ticket to track it for the spec.

    One thing I noticed in the gradient GM playground here that I'm wondering if either of you see on your sides when using Nightly: when enabling either local MINDE or the fixed raytracing GMA, the Chromium GMA gradient blends down to the point where it goes out of Rec2020 gamut, and then seems to reset back to a darker color and blend down to a lighter color again. When using clipping/no GMA, the Chromium GMA gradient looks fine. Because this affects both MINDE and raytracing, I'm not sure offhand if this is indicative of something with the GMAs themselves, something in the Firefox color translation chain, or maybe in the Chromium GMA implementation in the playground. Any insights you have would be appreciated.

    Sample links to test:

    It's most noticeable when taking the max DeltaE between steps down to 1.

    What I see here (respective order of the bullets above):

    The break in the gradient happens where the color goes out of Rec2020 gamut. Let me know if any more info might be helpful, or if this should go in a separate discussion.
65. ### jamesnw commented on Jun 10, 2026

    jamesnw

    on Jun 10, 2026

    More actions

    > One thing I noticed in the gradient GM playground here that I'm wondering if either of you see on your sides when using Nightly: when enabling either local MINDE or the fixed raytracing GMA, the Chromium GMA gradient blends down to the point where it goes out of Rec2020 gamut, and then seems to reset back to a darker color and blend down to a lighter color again. When using clipping/no GMA, the Chromium GMA gradient looks fine. Because this affects both MINDE and raytracing, I'm not sure offhand if this is indicative of something with the GMAs themselves, something in the Firefox color translation chain, or maybe in the Chromium GMA implementation in the playground. Any insights you have would be appreciated.

    I did notice this as well. The Chromium GMA listed here was a POC that was first implemented in Chromium, but not released. I reimplemented it in ColorJS as a comparison. IIRC, it gets close to the Rec2020 gamut, but makes some approximations for speed that mean some things are out of the Rec2020 gamut. I think what is happening is that those specific colors are hitting the f32 issue- applying two GMAs is going to produce odd results if the initial one doesn't map inside the gamut. I don't think this is a cause of concern.

    👍React with 👍1Reacted by John ARNZEN
66. ### facelessuser commented on Jun 10, 2026

    facelessuser

    on Jun 10, 2026

    Contributor

    More actions

    > it looks like the `cast_ray` comparison epsilon/threshold value for f32s is the culprit.

    I'm glad the solution was straightforward. I initially looked at the implementation and was confused, as everything looked spot on in terms of implementation. Luckily, I did finally catch on to the different unit types.

    I honestly didn't know what unit types browsers were going to use, so it hadn't occurred to me to optimize for a specific unit type. It's likely that even if 1e-6 was used in float64, the results would still be good enough.

    If you run into issues like this in the future, you could always use 1e-5 to get a little more headroom. Losing precision on really small numbers isn't really an issue; it's only when you have to invert that same value (1 / x) and multiply by it that it becomes a problem later, as then you are using a very large number with loss of precision. That's where the breakdown happens. It's likely that in all practical senses, 1e-6 will be fine, but something to note is that if real-world use pushes things a little too hard into observable issues, relaxing to 1e-5 might be okay.

    👍React with 👍1Reacted by John ARNZEN
67. ### jparnzen commented on Jun 10, 2026

    jparnzen

    on Jun 10, 2026

    More actions

    @jamesnw : thanks for the clarification on the Chromium GMA implementation in color.js! And glad to know it's not a showstopper here--that's what I was hoping for :) Let me or the Firefox team know if you run into any other cases where either Firefox GMA shows weirdness.

    @facelessuser : I'm glad it was a simple one-and-done bug too. Thanks for catching that again. I've been implementing the GMAs separately in my own projects and hadn't considered the precision difference since mine use f64 just like ColorAide, color.js, and the draft assumption. Good to know for future work in Firefox since the CSS code uses f32. And I'll add a note to the raytracing code when I submit some reftests to Firefox hopefully later today.
68. ### romainmenke commented on Jun 11, 2026

    romainmenke

    on Jun 11, 2026

    Member

    More actions

    @jparnzen Super cool to see an implementation! Thank you for working on this 🙇
    Is it correct that gamut mapping in the Firefox Nightly always uses `srgb` as the destination and not `rec2020` (#9449) or the device gamut?

    👍React with 👍1Reacted by John ARNZEN
69. ### jparnzen commented on Jun 11, 2026

    jparnzen

    on Jun 11, 2026

    Last edited by jparnzen

    More actions

    @romainmenke : You are correct. To my understanding, Firefox uses sRGB as the destination display color space, and that's the destination space I pass to the GMAs. I saw in some earlier discussions here that there was mention of using Rec2020 during gamut mapping, but I don't think I saw it mentioned in the GMAs themselves in the drafts. Please correct me if I'm wrong.

    And many thanks! It's been fun getting these implemented, and great to be able use them and OKLCH in the browser without having to go through an extra layer of a library or manual calculation. And very happy to help the team here work through any implementation details to make the spec more bullet-proof.

    BTW, I submitted the fix for the raytracing bugs that were found, and it autolanded in Nightly on 06-09. Not sure if it's gone into the main branch of Nightly yet or not, but should very soon. I'm working on WPT tests for it now. And if it helps you all out, I added initial WPT tests for local MINDE gamut mapping as part of the GMA implementations; I started raytracing WPTs but the patch landed before I could finish them at the time :)
70. ### facelessuser commented on Jun 11, 2026

    facelessuser

    on Jun 11, 2026

    Contributor

    More actions

    > I saw in some earlier discussions here that there was mention of using Rec2020 during gamut mapping, but I don't think I saw it mentioned in the GMAs themselves in the drafts.

    That was for a proposal of gamut mapping to Rec2020 and then clipping to the display gamut instead of gamut mapping directlytly to the display gamut. That is not specifically part of the Raytrace or MINDE algorithm (though they could be used to do that). I believe that sRGB, Display P3, and Rec. 2020 are the only supported display gamuts in CSS.

    I'm not sure if Firefox yet displays colors in the display gamut (by default at least). I know on my Display P3 monitor that only Safari and Chrome show colors in my display's native capability, Firefox has always only clipped everything to sRGB, but maybe there is a setting that would allow it to 🤷🏻.

    👍React with 👍1Reacted by Romain Menke
71. ### romainmenke commented on Jun 13, 2026

    romainmenke

    on Jun 13, 2026

    Last edited by romainmenke

    Member

    More actions

    There is a compromise to be made between wanting to show as many colors as possible on any given device and avoiding clipping. And at the same time another compromise between showing as many colors on any device and having consistency between various devices.

    ## Gamut mapping to `srgb`:

    *as currently implemented in Firefox*

    - avoid clipping entirely on devices that can display all of `srgb`
    - makes it impossible to display wider gamut colors (display-p3 and beyond) when using notations like `oklch`

    This forces authors to pick between wider gamut colors and gradients/color transforms in perceptually uniform color spaces.

    If we assume that most devices can display all or most of `srgb` then this method does give consistency between devices.

    I don't think this is a good compromise. Especially as screens continue to improve and move beyond `srgb`.

    ## Gamut mapping to `display-p3`, `rec2020`, ...:

    *there is a resolution to always gamut map to `rec2020`*

    This has the same issues as gamut mapping to `srgb`. But will result in more clipping while making it possible to also display wide gamut colors.

    Exactly how much clipping or mapping you get depends on the device.

    I think this is marginally better than gamut mapping to `srgb` but that this not what authors want. The unpredictability of when you get clipping and what the outcome of that clipping will be just isn't great.

    ## Gamut mapping to what the device can actually display

    - removes all clipping entirely
    - allows wider gamut colors and will display more of them over time as displays become better

    Given that clipped colors tend have a larger difference from the original than gamut mapped colors it should also make colors more consistent between devices if we always gamut map to what the device is capable of.

    (this last one is my preferred method)

    ---

    @jparnzen Is it possible to add another flag in Firefox to control the destination color space?
    Can this be a toggle between:

    - `srgb`
    - `display-p3`
    - `rec2020`
    - the actual display/device

    This will give better insights on what is the best approach 🙇

    👍React with 👍1Reacted by Robb Beal
72. ### jparnzen commented on Jun 16, 2026

    jparnzen

    on Jun 16, 2026

    More actions

    @romainmenke : as of today, from what I see in the code, Firefox hardcodes queries to get the screen color gamut to return sRGB (in the nsScreen and Screen widget code, for reference).

    I think I may have seen a ticket in bugzilla to add support for P3 and maybe Rec2020, but I'll have to go back and look, and I don't think it's gotten any traction as yet. I will say that as part of my work on the GMAs, the function/method signatures for the GMAs take a destination color gamut, with the anticipation that someone will want to pass something other than sRGB at some point.

    Thanks for the analysis and breakdown of the 3 possible approaches! I will offer that as a designer and dev, I expect that the colors I specify in CSS should display as close as possible to my expectation, especially with lightness. So clipping to sRGB from a wider gamut space wouldn't sit well, unless the difference between clipped and mapped-to-screen-gamut values are within some unnoticeable threshold. Colors with high lightness levels were a big reason I started on the GMA implementations--trying to get colors at 95%-99% lightness (with some sense of chroma or saturation) in OKLCH to use as things like backgrounds or text color on dark backgrounds is problematic without the GMAs. And while I agree with your take and would like the colors mapped to end-display gamuts, at the very least getting them to sRGB for now seems acceptable as that's effectively the baseline for monitors (I still found monitors for sale with less than 98% sRGB coverage when shopping for a new one recently). Just my anecdotal take :)

    👍React with 👍1Reacted by Robb Beal
73. ### LeaVerou commented on Jun 19, 2026

    LeaVerou

    on Jun 19, 2026

    Last edited by LeaVerou

    Member

    More actions

    Btw I just added a benchmark that compares the existing GMAs for both accuracy and speed, using min/max/avg/median error (which is a weighed sum of l, c, h deltas weighing ΔH 8x, ΔL 4x, and ΔC 1x). It also allows customizing the range and granularity of the patches via URL params.

    **I also added a new GMA called OKLCh Cubic**. It is based on the observation that at fixed L and H each linear-P3 channel is exactly a cubic equation in chroma (l' is affine in C, then cubed), so the C boundary is the smallest chroma at which any channel reaches 0 or 1 — found via standard closed form cubic equation solving formulas and optimized further through some observations about the types of equations produced and a lazily populated hue cache (which is not necessary, just an additional optimization).

    Because of this:

    - it is much simpler than the other leading methods (< 150 loc)
    - does not depend on a LUT
    - it is not iterative

    In the benchmark it consistently scores **at the top for all accuracy metrics** (min, max, avg, med, iqm) alongside EdgeSeeker, and seems to be 5-30% faster than EdgeSeeker, both of which are even faster than clip!

    🎉React with 🎉1Reacted by Chris Lilley
74. ### facelessuser commented on Jun 19, 2026

    facelessuser

    on Jun 19, 2026

    Contributor

    More actions

    This is very interesting. But does this only hold true for P3 and not sRGB or Rec. 2020? That would, unfortunately, limit it to P3 only.

    Small note, it seems the algorithm kicks out if `!(C > 0)` and doesn't check lightness at all. This would need to be fixed.

    I do think these benchmarks don't completely tell the whole story. The way it is being tested is highly advantageous to the cubic approach as it bypasses all conversions; it never leaves the OkLCh color space. That doesn't discredit its speed, only that the extreme advantage it is showing comes specifically from never having to convert out of OkLCh. Give it a P3 color to start, and then it must incur the conversion cost, dramatically dropping its performance gain. It's still very fast, but not 30% faster. But, if you are in OkLCh, technically, it would be even faster as it skips the conversions. I think in browsers, we would always be converting to the actual gamut at the end, though, for display.

75. ### facelessuser commented on Jun 19, 2026

    facelessuser

    on Jun 19, 2026

    Last edited by facelessuser

    Contributor

    More actions

    I've updated the algorithms for a fairer comparison. GMAs all return the gamut mapped colors consistently in the origin space. I also fixed the oklch-cubic method so that it actually checks lightness for gamut mapping. color-js/apps#36 (comment).

    OkLCh-cubic is still usually the fastest, but results seem more fair now, instead of each algorithm returning the color in inconsistent color spaces.

76. ### facelessuser commented on Jun 20, 2026

    facelessuser

    on Jun 20, 2026

    Contributor

    More actions

    I implemented the new cubic algorithm on an experimental branch in the ColorAide library to see how it performed in a real-world environment with similar overhead and abstraction for generalization within the library.

    Compared against Ray Trace (as I don't have the LUT method implemented), it was the fastest by far.

    This was processing an image with varying ranges of lightness and hue with maximum saturation in Rec. 2020. We gamut-mapped them to sRGB.

    ```
    ➜  coloraide git:(feature/fit-oklch-cubic) ✗ python3 tools/apply_gamut.py -i test.jpg -o test-map4.jpg --gamut rec2020 --gmap 'raytrace'
    Pixels: 1048576
    > 100%
    Completed in: 7.003060333 sec
    ➜  coloraide git:(feature/fit-oklch-cubic) ✗ python3 tools/apply_gamut.py -i test.jpg -o test-map4.jpg --gamut rec2020 --gmap 'oklch-cubic'
    Pixels: 1048576
    > 100%
    Completed in: 3.657383834 sec
    ```

    I didn't see it overpower clip in my library, and that may be for any number of design reasons, but Ray Trace vs Cubic was the most apples-to-apples comparison when it came to generalized abstraction and overhead. Admittedly, our version of Ray Trace has some extra stuff outside of what's specified in the CSS spec that adds a little more overhead, but even if we were to strip those out, there is no way it could overtake the Cubic approach.

    Generally, it also provided fewer deviations in lightness and hue. While the difference wasn't visibly noticeable, the fact that it can reduce the chroma that fast and more accurately is impressive.
77. ### facelessuser commented on Jun 22, 2026

    facelessuser

    on Jun 22, 2026

    Contributor

    More actions

    After abstracting the OkLCh Cubic algorithm to work for any linear RGB color space, and evaluating it, I do think it is worth considering, as it seems fast and accurate for sRGB, Display P3, and Rec. 2020.

    With or without the additional hue data cache, it is still faster than Ray Trace. If a cache were used, I would probably think having some bounds would make sense, but I think the algorithm is extremely competitive even without the cache. So if keeping a LUT of hue data was not desired, it is still very fast and accurate.

    I do not think it is actually faster than clip, and further, I would state I believe it needs a clip itself at the end of the algorithm, as it can produce some values that do need clipping in some circumstances.

    I found it impressive enough to implement it and release it in ColorAide as an experimental GMA to play with.
78. ### facelessuser commented on Jun 22, 2026

    facelessuser

    on Jun 22, 2026

    Contributor

    More actions

    As a side note, I've issued a PR with some corrections to the Ray Trace algorithm: #14080. It addresses:

    1. It addresses the issue here and now notes values for both 64-bit and 32-bit.
    2. It addresses the issues noted here.
    3. And one other improvement is that it notes optimal values for the distance threshold from the gamut surface. Previously, this was specified as 1e-6, and it has been updated to 1e-12 (for 64-bit) and noted that 1e-6 should be used for 32-bit. This reduces hue deltas in some cases.

    👍React with 👍1Reacted by John ARNZEN
79. ### facelessuser commented on Jun 24, 2026

    facelessuser

    on Jun 24, 2026

    Contributor

    More actions

    Small update to the benchmarks that were posted earlier using ColorAide. The ColorAide version allows swapping out OkLCh for any perceptual color space (as the approach can be used for most other perceptual spaces).

    Here's a fairer comparison with a Ray Trace purpose-built for OkLCh and linear CSS RGB spaces. The Cubic one is still shown to be faster, but the performance is much closer. Now

    ```
    ➜  coloraide git:(main) ✗ python3 tools/benchmark_gma.py -t oklch -m 'raytrace-oklch'
    Colors: 250000
    > 100%
    Completed in: 4.91770125 sec
    ➜  coloraide git:(main) ✗ python3 tools/benchmark_gma.py -t oklch -m 'oklch-cubic'
    Colors: 250000
    > 100%
    Completed in: 4.384709042 sec
    ```

    Now, add the cache, and the Cubic approach pulls further ahead:

    ```
    ➜  coloraide git:(main) ✗ python3 tools/benchmark_gma.py -t oklch -m 'oklch-cubic:{"cache": true}'
    Colors: 250000
    > 100%
    Completed in: 3.021533917 sec
    ```
80. ### ardov commented on Jul 12, 2026

    ardov

    on Jul 12, 2026

    More actions

    I added another LUT-less algorithm based on bracketed Halley method (color-js/apps#44 (comment))

    It is similar to OKLCh cubic but there are a few differences:

    - It uses Halley iterations which seem to work faster (not using expensive acos/cbrt). In Color JS benchmark it's usually performs 10-20% faster than OKLCh cubic.
    - It takes into account the problematic "blue fold" that happens in sRGB and Rec.2020. Algorithms like binary search tend to jump over more vivid blues and return noticeably duller colors. Originally, it was the main reason for me to create the Edge Seeker.

    ---

    Oh and I also wanted to share the quality measuring approach I used for the algorithms.

    The problem with a random out-of-gamut color is that we don't have a ground truth to compare with.
    So I took RGB colors on the surface of the gamut → converted to OKLCh → increased chroma. I was feeding the algorithm with the increased-chroma versions. And then I compared the results with the known original RGB colors to see how well it performed. I did it for all ~320K hexes on the surface of the gamut.

    ❤️React with ❤️3Reacted by Andrey Sitnik, Robb Beal and Gustav Lindqvist
81. ### svgeesus commented on Sep 1, 2026

    svgeesus

    on Sep 1, 2026

    Collaborator

    More actions

    Review welcome on a PR to add Edge Seeker pseudocode (it *seems* correct but I would value other eyes on it):

    - [[css-color-4] Add sample pseudocode for the EdgeSeeker gamut mapping algorithm #14426](https://github.com/w3c/csswg-drafts/pull/14426)

Sign up for free **to join this conversation on GitHub.** Already have an account? Sign in to comment

## Metadata

## Metadata

### Assignees

No one assigned

### Labels

Needs Editscss-color-4Current Work

### Type

No type

### Projects

- CSSWG August 2025 meeting agenda

  Status

  Tuesday Afternoon

  Show more project fields

### Milestone

No milestone

### Relationships

None yet

### Development

No branches or pull requests

## Issue actions

- Open in GitHub Copilot app
