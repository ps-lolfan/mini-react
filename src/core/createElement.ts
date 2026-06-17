import { VNode, Props, ElementType, VNodeChild } from '../types'

// This is the MOST important function we build today
// When you write JSX like this:
//
//   <div className="app">
//     <h1>Hello</h1>
//   </div>
//
// TypeScript + our tsconfig converts it to:
//
//   MiniReact.createElement(
//     'div',
//     { className: 'app' },
//     MiniReact.createElement('h1', null, 'Hello')
//   )
//
// So createElement just builds a plain JS object (Virtual DOM node)

export function createElement(
  type: ElementType,
  props: Props | null,
  ...children: VNodeChild[]
): VNode {
  return {
    type,
    props: {
      ...props, // spread all props (className, onClick, etc)
      children: children // attach children
        .flat() // flatten nested arrays
        .filter(
          // remove null/undefined/boolean
          (child) => child !== null && child !== undefined && child !== false
        ),
    },
  }
}
