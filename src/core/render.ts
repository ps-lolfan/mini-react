import { VNode, VNodeChild, Props } from '../types'

// ─────────────────────────────────────────────
// STEP 1: Handle props (className, events, etc)
// ─────────────────────────────────────────────

function mountProps(dom: HTMLElement, props: Props): void {
  Object.entries(props).forEach(([key, value]) => {
    // Skip children - we handle them separately
    if (key === 'children') return

    // Event listeners: onClick → addEventListener('click')
    // React uses onClick, onMouseEnter etc
    // We detect them by checking if key starts with 'on'
    if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase() // onClick → click
      dom.addEventListener(eventName, value as EventListener)
      return
    }

    // className → class (HTML attribute name is 'class')
    if (key === 'className') {
      dom.setAttribute('class', value as string)
      return
    }

    // htmlFor → for (used in <label htmlFor="input">)
    if (key === 'htmlFor') {
      dom.setAttribute('for', value as string)
      return
    }

    // style object → inline styles
    // React: style={{ color: 'red', fontSize: '16px' }}
    if (key === 'style' && typeof value === 'object') {
      Object.entries(value as Record<string, string>).forEach(
        ([styleProp, styleValue]) => {
          ;(dom.style as unknown as Record<string, string>)[styleProp] =
            styleValue
        }
      )
      return
    }

    // Everything else: id, href, src, type, placeholder etc
    // Set directly as attribute
    dom.setAttribute(key, value as string)
  })
}

// ─────────────────────────────────────────────
// STEP 2: Convert a single VNode → real DOM node
// ─────────────────────────────────────────────

function createDOMNode(vnode: VNodeChild): HTMLElement | Text {
  // Handle text and numbers
  // <p>Hello</p> → children = ['Hello']
  // 'Hello' is a string, not a VNode
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode))
  }

  // Safety check - should not happen but TypeScript wants it
  if (!vnode || typeof vnode !== 'object') {
    return document.createTextNode('')
  }

  // Create real DOM element
  // vnode.type = 'div' → document.createElement('div')
  const dom = document.createElement(vnode.type as string)

  // Apply props to DOM element
  mountProps(dom, vnode.props)

  // Recursively create and append children
  // This is where the tree gets built depth-first
  const children = vnode.props.children ?? []
  children.forEach((child) => {
    if (child === null || child === undefined) return
    const childDOM = createDOMNode(child)
    dom.appendChild(childDOM)
  })

  // Save reference to real DOM node on VNode
  // We'll need this later for diffing
  vnode.dom = dom

  return dom
}

// ─────────────────────────────────────────────
// STEP 3: Main render function
// This is what users will call - just like ReactDOM.render()
// ─────────────────────────────────────────────

export function render(vnode: VNode, container: HTMLElement): void {
  // Clear container first
  container.innerHTML = ''

  // Convert VNode tree to real DOM
  const dom = createDOMNode(vnode)

  // Mount to real DOM
  container.appendChild(dom)

  console.log('Mini React rendered successfully!')
  console.log('VNode tree:', vnode)
  console.log('Real DOM:', dom)
}
