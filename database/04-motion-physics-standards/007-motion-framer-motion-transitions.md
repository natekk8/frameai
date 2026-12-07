# React transitions | Configure Motion animations | Motion for React

A `transition` defines the type of animation used when animating between two values.

```
const transition = {
  duration: 0.8,
  delay: 0.5,
  ease: [0, 0.71, 0.2, 1.01],
}
```

Copy codeCopy code

```
// Motion component
<motion.div
  animate={{ x: 100 }}
  transition={transition}
/>

// animate() function
animate(".box", { x: 100 }, transition)
```

Copy codeCopy code

Video guideOpen video

Transition optionsOpen example

## Setting a transition

`transition` can be set on any animation prop, and that transition will be used when the animation fires.

```
<motion.div
  whileHover={{
    scale: 1.1,
    transition: { duration: 0.2 }
  }}
/>
```

Copy codeCopy code

### Value-specific transitions

When animating multiple values, each value can be animated with a different transition, with `default` handling all other values:

```
// Motion component
<motion.li
  animate={{
    x: 0,
    opacity: 1,
    transition: {
      default: { type: "spring" },
      opacity: { ease: "linear" }
    }
  }}
/>

// animate() function
animate("li", { x: 0, opacity: 1 }, {
  default: { type: "spring" },
  opacity: { ease: "linear" }
})
```

Copy codeCopy code

### Default transitions

It's possible to set default transitions via the `transition` prop. Either for specific `motion` components:

```
<motion.div
  animate={{ x: 100 }}
  transition={{ type: "spring", stiffness: 100 }}
/>
```

Copy codeCopy code

Or for a group of `motion` components via `MotionConfig`:

```
<MotionConfig transition={{ duration: 0.4, ease: "easeInOut" }}>
  <App />
</MotionConfig>
```

Copy codeCopy code

### Inheritance

By default, transitions of higher specificity will replace default transitions. For example:

```
<MotionConfig transition={{ duration: 1, ease: "linear" }}>
  <motion.div
    animate={{ x: 100 }}
    transition={{ ease: "easeInOut" }}
  />
</MotionConfig>
```

Copy codeCopy code

In this above example, `x` will animate with the default `duration` of `0.3`.

By setting `inherit: true`, a transition will inherit values from transitions with lower specificity.

```
<MotionConfig transition={{ duration: 1, ease: "linear" }}>
  <motion.div
    animate={{ x: 100 }}
    transition={{
      inherit: true, // duration 1 now inherited
      ease: "easeInOut"
    }}
  />
</MotionConfig>
```

Copy codeCopy code

This is also true of value-specific transitions:

```
<motion.div
  animate={{ x: 100, opacity: 1 }}
  transition={{
    duration: 1,
    ease: "easeInOut",
    opacity: {
      inherit: true, // inherit 1 second
      ease: "linear"
    }
  }}
/>
```

Copy codeCopy code

## Transition settings

#### `type`

**Default:** Dynamic

`type` decides the type of animation to use. It can be `"tween"`, `"spring"` or `"inertia"`.

**Tween** animations are set with a duration and an easing curve.

**Spring** animations are either physics-based or duration-based.

Physics-based spring animations are set via `stiffness`, `damping` and `mass`, and these incorporate the velocity of any existing gestures or animations for natural feedback.

iOS App StoreOpen example

Duration-based spring animations are set via a `duration` and `bounce`. A `duration` spring always lasts exactly its duration, so it doesn't incorporate velocity, but it's easier to understand, and can also be generated as pure CSS for when you'd rather not ship Motion to the browser.

**Inertia** animations decelerate a value based on its initial velocity, usually used to implement inertial scrolling.

```
<motion.path
  animate={{ pathLength: 1 }}
  transition={{ duration: 2, type: "tween" }}
/>
```

Copy codeCopy code

#### Spring visualiser

### Tween

#### `duration`

**Default:** `0.3` (or `0.8` if multiple keyframes are defined)

The duration of the animation. Can also be used for `"spring"` animations when `bounce` is also set.

```
animate("ul > li", { opacity: 1 }, { duration: 1 })
```

Copy codeCopy code

#### `ease`

The easing function to use with tween animations. Accepts:

- Easing function name. E.g `"linear"`
- An array of four numbers to define a cubic bezier curve. E.g `[.17,.67,.83,.67]`
- A JavaScript easing function, that accepts and returns a value `0`-`1`.

These are the available easing function names:

- `"linear"`
- `"easeIn"`, `"easeOut"`, `"easeInOut"`
- `"circIn"`, `"circOut"`, `"circInOut"`
- `"backIn"`, `"backOut"`, `"backInOut"`
- `"anticipate"`

When animating keyframes, `ease` can optionally be set as an array of easing functions to set different easings between each value:

```
<motion.div
  animate={{
    x: [0, 100, 0],
    transition: { ease: ["easeIn", "easeOut"] }
  }}
/>
```

Copy codeCopy code

For immediate visual feedback, you can edit CSS or Motion easing curves directly in your code editor with the Motion AI Kit Extension.

#### `times`

When animating multiple keyframes, `times` can be used to adjust the position of each keyframe throughout the animation.

Each value in `times` is a value between `0` and `1`, representing the start and end of the animation.

```
<motion.div
  animate={{
    x: [0, 100, 0],
    transition: { times: [0, 0.3, 1] }
  }}
/>
```

Copy codeCopy code

There must be the same number of `times` as there are keyframes. Defaults to an array of evenly-spread durations.

Membership

Motion+ unlocks the full animation workflow.

Motion+ adds premium examples, Motion UI and AI Kit for your coding agent.

See Motion+See Motion+

### Spring

#### `bounce`

**Default:** `0.25`

`bounce` determines the "bounciness" of a spring animation. It accepts values from `-1` to `1`.

`0` is no bounce (critically damped), and `1` is extremely bouncy.

Negative values, down to `-1`, make the spring overdamped: it starts quicker, then settles more slowly into its target, with no overshoot. The lower the value, the slower the settle. It still arrives at the same time as a `bounce` of `0`, so a negative `bounce` changes the shape of the motion, not its timing.

```
<motion.div
  animate={{ rotateX: 90 }}
  transition={{ type: "spring", bounce: 0.25 }}
/>
```

Copy codeCopy code

**NOTE**

`bounce` and `duration` will be overridden if `stiffness`, `damping` or `mass` are set.

#### `visualDuration`

If `visualDuration` is set, this will override `duration`.

The visual duration is a time, **set in seconds**, that the animation will take to visually appear to reach its target.

Unlike `duration`, a `visualDuration` spring incorporates the velocity of any animation or gesture it interrupts, like a physics-based spring.

In other words, the bulk of the transition will occur before this time, and the "bouncy bit" will mostly happen after.

This makes it easier to edit a spring, as well as visually coordinate it with other time-based animations.

```
<motion.div
  animate={{ rotateX: 90 }}
  transition={{
    type: "spring",
    visualDuration: 0.5,
    bounce: 0.25
  }}
/>
```

Copy codeCopy code

#### `damping`

**Default:** `10`

Strength of opposing force. If set to 0, spring will oscillate indefinitely.

```
<motion.a
  animate={{ rotate: 180 }}
  transition={{ type: 'spring', damping: 300 }}
/>
```

Copy codeCopy code

#### `mass`

**Default:** `1`

Mass of the moving object. Higher values will result in more lethargic movement.

For layout animations, set `mass: "auto"` to take the mass from the element's size, so bigger elements move with more weight.

```
<motion.feTurbulence
  animate={{ baseFrequency: 0.5 }}
  transition={{ type: "spring", mass: 0.5 }}
/>
```

Copy codeCopy code

#### `stiffness`

**Default:** `1`

Stiffness of the spring. Higher values will create more sudden movement.

```
<motion.section
  animate={{ rotate: 180 }}
  transition={{ type: 'spring', stiffness: 50 }}
/>
```

Copy codeCopy code

#### `velocity`

**Default:** Current value velocity

The initial velocity of the spring.

A spring set with `duration` always lasts exactly its duration, so it starts from rest and ignores `velocity`.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{ type: 'spring', velocity: 2 }}
/>
```

Copy codeCopy code

#### `restSpeed`

**Default:** `0.1`

End animation if absolute speed (in units per second) drops below this value and delta is smaller than `restDelta`.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{ type: 'spring', restSpeed: 0.5 }}
/>
```

Copy codeCopy code

#### `restDelta`

**Default:** `0.01`

End animation if distance is below this value and speed is below `restSpeed`. When animation ends, the spring will end.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{ type: 'spring', restDelta: 0.5 }}
/>
```

Copy codeCopy code

### Inertia

An animation that decelerates a value based on its initial velocity. Optionally, `min` and `max` boundaries can be defined, and inertia will snap to these with a spring animation.

This animation will automatically precalculate a target value, which can be modified with the `modifyTarget` property.

This allows you to add snap-to-grid or similar functionality.

Inertia is also the animation used for `dragTransition`, and can be configured via that prop.

#### `power`

**Default:** `0.8`

A higher power value equals a further calculated target.

```
<motion.div
  drag
  dragTransition={{ power: 0.2 }}
/>
```

Copy codeCopy code

#### `timeConstant`

**Default:** `700`

Adjusting the time constant will change the duration of the deceleration, thereby affecting its feel.

```
<motion.div
  drag
  dragTransition={{ timeConstant: 200 }}
/>
```

Copy codeCopy code

#### `modifyTarget`

A function that receives the automatically-calculated target and returns a new one. Useful for snapping the target to a grid.

```
<motion.div
  drag
  // dragTransition always type: inertia
  dragTransition={{
    power: 0,
    // Snap calculated target to nearest 50 pixels
    modifyTarget: target => Math.round(target / 50) * 50
  }}
/>
```

Copy codeCopy code

#### `min`

Minimum constraint. If set, the value will "bump" against this value (or immediately spring to it if the animation starts as less than this value).

```
<motion.div
  drag
  dragTransition={{ min: 0, max: 100 }}
/>
```

Copy codeCopy code

#### `max`

Maximum constraint. If set, the value will "bump" against this value (or immediately snap to it, if the initial animation value exceeds this value).

```
<motion.div
  drag
  dragTransition={{ min: 0, max: 100 }}
/>
```

Copy codeCopy code

#### `bounceStiffness`

**Default:** `500`

If `min` or `max` is set, this affects the stiffness of the bounce spring. Higher values will create more sudden movement.

```
<motion.div
  drag
  dragTransition={{
    min: 0,
    max: 100,
    bounceStiffness: 100
  }}
/>
```

Copy codeCopy code

#### `bounceDamping`

**Default:** `10`

If `min` or `max` is set, this affects the damping of the bounce spring. If set to `0`, spring will oscillate indefinitely.

```
<motion.div
  drag
  dragTransition={{
    min: 0,
    max: 100,
    bounceStiffness: 100
  }}
/>
```

Copy codeCopy code

Agents

Make your agent a Motion expert.

AI Kit gives Claude Code, Cursor and Codex current Motion docs, performance audits and CSS springs.

See AI KitSee AI Kit

Included in Motion+→

### Orchestration

#### `delay`

**Default:** `0`

Delay the animation by this duration (in seconds).

```
animate(element, { filter: "blur(10px)" }, { delay: 0.3 })
```

Copy codeCopy code

By setting `delay` to a negative value, the animation will start that long into the animation. For instance to start 1 second in, `delay` can be set to -`1`.

#### `repeat`

**Default:** `0`

The number of times to repeat the transition. Set to `Infinity` for perpetual animation.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{ repeat: Infinity, duration: 2 }}
/>
```

Copy codeCopy code

#### `repeatType`

**Default:** `"loop"`

How to repeat the animation. This can be either:

- `loop`: Repeats the animation from the start.
- `reverse`: Alternates between forward and backwards playback.
- `mirror`: Switches animation origin and target on each iteration.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{
    repeat: 1,
    repeatType: "reverse",
    duration: 2
  }}
/>
```

Copy codeCopy code

#### `repeatDelay`

**Default:** `0`

When repeating an animation, `repeatDelay` will set the duration of the time to wait, in seconds, between each repetition.

```
<motion.div
  animate={{ rotate: 180 }}
  transition={{ repeat: Infinity, repeatDelay: 1 }}
/>
```

Copy codeCopy code

#### `when`

**Default:** `false`

With variants, describes when an animation should trigger, relative to that of its children.

- `"beforeChildren"`: Children animations will play after the parent animation finishes.
- `"afterChildren"`: Parent animations will play after the children animations finish.

```
const list = {
  hidden: {
    opacity: 0,
    transition: { when: "afterChildren" }
  }
}

const item = {
  hidden: {
    opacity: 0,
    transition: { duration: 2 }
  }
}

return (
  <motion.ul variants={list} animate="hidden">
    <motion.li variants={item} />
    <motion.li variants={item} />
  </motion.ul>
)
```

Copy codeCopy code

#### `delayChildren`

**Default:** `0`

With variants, setting `delayChildren` on a parent will delay child animations by this duration (in seconds).

```
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0.5
    }
  }
}

const item = {
  hidden: { opacity: 0 },
  show: { opacity: 1 }
}

return (
  <motion.ul
    variants={container}
    initial="hidden"
    animate="show"
  >
    <motion.li variants={item} />
    <motion.li variants={item} />
  </motion.ul>
)
```

Copy codeCopy code

Using the `stagger` function, we can stagger the delay across children.

```
const transition = {
  delayChildren: stagger(0.1)
}
```

Copy codeCopy code

By default, delay will stagger across children from first to last. By using `stagger`'s `from` option, we can stagger from the last child, the center, the edges, a specific index, or in a random order.

```
const transition = {
  delayChildren: stagger(0.1, { from: "last" })
}
```

Copy codeCopy code

Children laid out in a grid can stagger outwards in two dimensions by passing the number of `[columns, rows]` to the `grid` option. See the `stagger` docs for more.

```
const transition = {
  delayChildren: stagger(0.05, { grid: [8, 6], from: "center" })
}
```

Copy codeCopy code

Previous**SVG animation**Next**Gesture animation**
