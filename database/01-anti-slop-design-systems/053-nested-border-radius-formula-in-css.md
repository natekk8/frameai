# Nested Border Radius Formula in CSS | Eduardo Calvo López

Using `border-radius` in CSS is a powerful tool for web designers, as it allows you to create rounded borders on elements. However, achieving the perfect border radius, especially when an inner div depends on the radius of an outer div, can be challenging. In this article, we'll explore how to use `border-radius` effectively to achieve a harmonious and attractive appearance.

## What is Border-radius?

`border-radius` is a CSS property that allows you to give rounded borders to elements. It can be applied uniformly to all borders of an element or individually to each corner.

### Basic Border-radius Example

styles.css

```
div {
  width: 100px;
  height: 100px;
  background-color: #f0f0f0;
  border-radius: 15px;
}
```

This CSS code will apply a 15px border radius to a div, rounding its corners.

## The Challenge of the Perfect Border-radius

When we have a div inside another and we want both to have rounded borders that look good together, we need to make sure the border radii are in proportion. If not done correctly, it can result in a visually unbalanced appearance.

## The Perfect Border-radius Formula

To achieve a visually attractive design with nested divs, you can use the following formula:

formula.js

```
{outerBorderRadius} = {innerBorderRadius} + {outerPadding}
```

- **outerBorderRadius**: Border radius of the outer div.
- **innerBorderRadius**: Border radius of the inner div.
- **outerPadding**: Padding space between the outer and inner div.

This formula ensures that the inner div fits perfectly inside the outer div, maintaining a visually pleasing aesthetic.

## Interactive Example

Below, you can interact with a `border-radius` editor that will allow you to adjust the values and see how they change visually.

Inner radius20px

Outer padding10px

Outer radius30px

Drag the sliders: the outer radius is always the inner radius plus the padding.

This component allows you to adjust the border radii of the outer and inner div using sliders. As you change the values, the border radii update automatically, providing a real-time preview of how the nested divs look with different radii.
