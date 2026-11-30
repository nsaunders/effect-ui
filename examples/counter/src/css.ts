import { createHooksSystem } from "@css-hooks/core"
import type { Html } from "@effect/ui/html"

const { createHooks, mergeStyles } = createHooksSystem<Html.Style>()
export { mergeStyles }
export const { and, on, styleSheet } = createHooks(
  "&:hover",
  "@media (hover: hover)"
)
