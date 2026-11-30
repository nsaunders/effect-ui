import { Head, UiSchema } from "@effect/ui"
import { Button } from "@effect/ui-kit"
import { Html, HtmlHead } from "@effect/ui/html"
import { Schema } from "effect"
import { and, mergeStyles, on, styleSheet } from "./css.ts"

export const CounterModel = Schema.Struct({
  count: Schema.Number
})

export const CounterMessage = UiSchema.TaggedEnum({
  ClickedDecrement: {},
  ClickedIncrement: {},
  ClickedReset: {}
})

const typographyStyle = {
  fontFamily:
    "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"",
  lineHeight: "1.5"
} satisfies Html.Style

const buttonStyle = mergeStyles(
  typographyStyle,
  {
    border: "0",
    borderRadius: "0",
    fontSize: "inherit",
    backgroundColor: "black",
    color: "white",
    padding: "0.5rem 1rem",
    transitionProperty:
      "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, translate, scale, rotate, filter, backdrop-filter, display, content-visibility, overlay, pointer-events",
    transitionDuration: "150ms",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
  },
  on(and("&:hover", "@media (hover: hover)"), {
    backgroundColor: "oklch(37.3% 0.034 259.733)"
  })
)

export const Counter = Html.component({
  name: "Counter",
  model: CounterModel,
  message: CounterMessage
}).make({
  init: () => ({ count: 0 }),
  update: {
    ClickedDecrement: ($) => $.evolve({ count: (count) => count - 1 }),
    ClickedIncrement: ($) => $.evolve({ count: (count) => count + 1 }),
    ClickedReset: ($) => $.evolve({ count: 0 })
  },
  head: ({ model }) => [
    Head.title(`Counter: ${model.count}`),
    HtmlHead.link({
      rel: "stylesheet",
      href: `data:text/css,${encodeURIComponent(styleSheet())}`
    })
  ],
  view: (h, model) =>
    h.div.style({
      boxSizing: "border-box",
      minHeight: "100vh",
      backgroundColor: "white",
      display: "grid",
      placeContent: "center",
      justifyItems: "center",
      gap: "1.5rem",
      padding: "1.5rem"
    }).children(
      h.p.style(mergeStyles(typographyStyle, {
        margin: "0",
        fontSize: "3.75rem",
        lineHeight: "1",
        fontWeight: "700",
        color: "oklch(27.8% 0.033 256.848)"
      })).children(
        String(model.count)
      ),
      h.div.style({
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "1rem"
      }).children(
        Button(h, { onPress: CounterMessage.ClickedDecrement() }).style(
          buttonStyle
        ).children("-"),
        Button(h, { onPress: CounterMessage.ClickedReset() }).style(
          buttonStyle
        ).children("Reset"),
        Button(h, { onPress: CounterMessage.ClickedIncrement() }).style(
          buttonStyle
        ).children("+")
      )
    )
})
