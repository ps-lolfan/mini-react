// This is what JSX elements look like internally
// When you write <div className="app">Hello</div>
// It becomes an object that looks like this

export type ElementType = string | Function

export interface VNode {
  type: ElementType // 'div', 'span', or a component function
  props: Props // { className: 'app', onClick: fn, children: [...] }
  dom?: HTMLElement | Text
}

export type Props = {
  children?: VNodeChild[]
  [key: string]: unknown // any other props like className, onClick, etc
}

export type VNodeChild = VNode | string | number | null | undefined
