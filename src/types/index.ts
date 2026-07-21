// Props that a component function receives
export type Props = {
  children?: VNodeChild[]
  [key: string]: unknown
}

export type VNodeChild = VNode | string | number | null | undefined | boolean

// Component function type
// const Button = (props: Props) => VNode
export type ComponentFunction = (props: Props) => VNode

// type can be:
// 'div', 'h1', 'span' etc  → HTML element
// () => VNode              → functional component
export type ElementType = string | ComponentFunction

// Our Virtual DOM node
export interface VNode {
  type: ElementType
  props: Props
  dom?: HTMLElement | Text // reference to real DOM (for diffing later)
}
