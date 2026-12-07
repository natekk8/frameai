# Medium

Product Design

UX

Psychology

AI

Startup

# 10 Gestalt Principles We Keep Forgetting About

## And how to apply them to your Product UI/UX

Eugen Eşanu

Nov 21, 2026

--

Listen

Press enter or click to view image in full size

Gestalt principles describe how people group what they see on a screen before they read any of it. And I think we should remind ourselves, especially in the age of AI, how to use them properly in creating software that people want to use.

Now anyone can build or vibe code a product, but very few know what drives a good UI/UX. So we get slop, tons and tons of slop. AI gives generic patterns that are the basics a designer learns when building a dashboard or a product onboarding flow. Things need refinement as we keep building.

There are small principles that never change, and we can reuse them in every product we create. This is for designers, product builders, PMs. Nowadays it’s anyone building a product.

## 1. Proximity: the gap is the message

Press enter or click to view image in full size

Things that sit close together read as one group. It is also the first thing people pick up: in one experiment, grouping by distance was seen much faster than grouping by look.

What we forget is that equal gaps carry no information. A label halfway between two fields belongs to both of them. So check the gaps before the colours and the borders: the space inside a group has to be clearly smaller than the space around it.

In tests with grids of dots, once one gap was about 1.5 times the other, people almost never grouped across the wider one. 1.5 times is where I would start, and a form is not a grid of dots, so go wider when in doubt.

## 2. Similarity: same look, same job

Press enter or click to view image in full size

Things that look alike are read as the same kind of thing. Colour is the strongest of these. In a 1998 study, shared colour grouped shapes strongly and shared shape only weakly, though both could beat distance in some cases. So I count on colour to make a set, and not on a shared outline.

> **What we forget is that a look is a promise about behaviour.**

On 13 January 2018, a warning officer in Hawaii sent a live missile alert during a drill. The FCC’s report says the officer believed the attack was real, so the screen was not the main cause. But it was the last place to catch it. It listed the test alert and the live alert together in one drop-down menu, and it asked the same question for both: **“Are you sure that you want to send this Alert?”** The correction took 38 minutes.

> If two controls do different jobs, make them look different. And don’t let colour carry it alone: WCAG 1.4.1 fails a design where colour is the only signal.

## 3. Common region: a box can beat your spacing

Press enter or click to view image in full size

Draw a border or a background around things and they become one group. This is the card, and it is much younger than Max Wertheimer’s 1923 list. Stephen Palmer named it in 1992 and wrote that it “is capable of overcoming” both proximity and similarity. So when a box and the spacing disagree, the box can win.

What we forget is the cost. A wrong box beats correct spacing, and every extra box is one more thing to read. NN/g warns that borders “can result in busy, cluttered designs” and that full-width boxes can make people think the page has ended.

Material’s rule for cards is one subject per card. IBM’s Carbon says spacing can create sections “without having to use lines or other graphical elements as a divider”. I use a box when spacing can’t do the job, and I don’t put boxes inside boxes.

## 4. Connectedness: a line makes one thing out of two

Press enter or click to view image in full size

Join two things with a line and they read as one unit. Stephen Palmer and Irvin Rock described it in 1994. A review by Joseph Brooks describes patients who can see only one object at a time: join two circles with a bar, and they can see both.

In a product this is the stepper, the timeline, the line down the side of a comment thread. IBM’s Carbon joins the steps of its progress indicator with a line and colours the finished part.

Take the line out and four steps become four separate buttons. What we forget is that a line is a claim. It says these are one thing, in this order. Join only what really is one sequence.

## 5. Continuity: the eye follows the edge

Press enter or click to view image in full size

The eye follows the smoothest path. Dots on a line become a line, and the eye keeps going along it. Wertheimer explained it with our own job: “In designing a pattern, for example, one has a feeling how successive parts should follow one another.”

On a screen that path is alignment. Apple’s guidelines say “people assume that aligned items are related to each other”, and that indented items are read as belonging to the item above. So every edge you line things up on makes a group, wanted or not. What we forget are the small ones, like prices that each start where their label ends. Put them on one edge and they become a column you can add up.

## 6. Closure: people finish what you started

Press enter or click to view image in full size

We complete shapes. A ring with a gap is still a ring, and half a card at the edge of the screen is still a whole card with the rest of it somewhere to the right. That is why the cut-off card works.

When Baymard tested product galleries, people did not always realise there were more images when the row of thumbnails simply stopped. A last thumbnail cut off at the edge was one of four designs that did well.

What we forget is that it works against us too. A screen that looks complete reads as finished. In an NN/g study, six of eight people did not realise that a page with a full-screen hero could scroll. If there is more, leave something visibly unfinished at the edge.

## 7. Figure and ground: decide what steps back

Press enter or click to view image in full size

Before reading anything, the eye splits a screen into a thing and what is behind it. Edgar Rubin described this in his 1915 thesis in Copenhagen, eight years before Wertheimer’s list. Some of the cues have been measured. A smaller area tends to become the thing. So does a lower one: in the first two experiments of a 2002 study, people saw the region below a border as the one in front 79% and 72% of the time.

A dialog over a dimmed page is this principle doing its job. What we forget is that the ground is a decision too.

> Whatever you push back, people skip.

The FTC’s 2022 report on dark patterns calls it False Hierarchy, with the example of “Keep My Subscription” as a bright orange button and the cancel option as a small, pale grey link. In a study with 3,777 people, putting the price in small grey type at the bottom of the page doubled the share who accepted the offer, from 14.8% to 30.1%.

## 8. Common fate: what moves together belongs together

Press enter or click to view image in full size

Things that move together are a group. Wertheimer called it the factor of uniform destiny, and it is strong. In a 2019 study, 100 people watched four simple shapes, and the ones that moved together grouped more strongly than the ones that sat close together. It also works without travel: in the same study, shapes that grew together or changed brightness together grouped too.

Apple has a name for it in drag and drop: drag flocking, where several dragged items gather into one moving group. What we forget is the opposite case.

We stagger list items because it looks nice. A tracking study found that staggering had “a negligible, or even negative, impact” on following moving dots. One cost the authors point to: it can hide the shared motion that tells you which objects go together. So I move together what belongs together, and keep the stagger for things that are separate.

## 9. Synchrony: what changes together belongs together

Press enter or click to view image in full size

This is the youngest one and the least settled. In 1998 a paper put the whole idea in its title: **“Visual features that vary together over time group together over space”**.

A year later another one showed that a shape can come from timing alone. The big 2012 review of the field still says that both the existence of this kind of grouping and how it works “are currently unclear”. So I take it as a design rule more than as a law.

Design systems already do. Microsoft’s Fluent 2 says of loading placeholders:

> “If a staggered load is unavoidable, make sure the skeleton animations stay in sync.”

Ten grey blocks pulsing out of step look like ten things loading. In step they look like one page. The same goes for the numbers on a dashboard after a filter change: if they are one answer, they should change at the same moment. What we forget is to design the timing at all. It gets whatever the network gives it.

## 10. Prägnanz: order, so people can count

Press enter or click to view image in full size

This is the one above all the others, and the most misused. Kurt Koffka’s version is that what we see “will always be as ‘good’ as the prevailing conditions allow”, and he admits that the word is undefined. The 1938 English translation of Wertheimer notes that the term “cannot be translated”. Lists call it the law of simplicity, and designers hear “remove things”.

Wertheimer says something else:

> “Simplicity does not refer to the properties of individual parts; simplicity is a property of wholes.”

Even a complicated addition, he writes, can make the whole more unified. A heading is an addition. So is a divider.

In one study, groups with a label were searched much more efficiently than the same kind of groups without one. So I ask whether people can see the order of the whole screen. Four avatars of the same size with the same overlap are four people at a glance. The same four in an uneven pile have to be counted.

## If you don’t want to deal with these

Simply ask Claude or ChatGPT to take them into account next time you are working on an important screen. None of the ten wins every time, so test the real screen.
