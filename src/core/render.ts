import { VNode, VNodeChild, Props, ComponentFunction } from '../types'

// ─────────────────────────────────────────────
// Mount props to real DOM element
// ─────────────────────────────────────────────
function mountProps(dom: HTMLElement, props: Props): void {
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'children') return

    // Event listeners
    if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase()
      dom.addEventListener(eventName, value as EventListener)
      return
    }

    // className → class
    if (key === 'className') {
      dom.setAttribute('class', value as string)
      return
    }

    // htmlFor → for
    if (key === 'htmlFor') {
      dom.setAttribute('for', value as string)
      return
    }

    // style object
    if (key === 'style' && typeof value === 'object') {
      Object.entries(value as Record<string, string>).forEach(
        ([styleProp, styleValue]) => {
          ;(dom.style as unknown as Record<string, string>)[styleProp] =
            styleValue
        }
      )
      return
    }

    dom.setAttribute(key, value as string)
  })
}

// ─────────────────────────────────────────────
// THIS is the big update today
// Now handles both HTML tags AND components
// ─────────────────────────────────────────────
export function createDOMNode(vnode: VNodeChild): HTMLElement | Text {
  // Text nodes
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode))
  }

  // Safety check
  if (!vnode || typeof vnode !== 'object') {
    return document.createTextNode('')
  }

  // ─────────────────────────────────────────
  // NEW: Functional component handling
  // If type is a function → it's a component
  //
  // const Button = (props) => createElement('button', ...)
  // createElement(Button, { color: 'blue' }, 'Click')
  // vnode = { type: Button, props: { color: 'blue' } }
  //
  // We CALL the function with props
  // It RETURNS a VNode (another element)
  // We render THAT VNode recursively
  // ─────────────────────────────────────────
  if (typeof vnode.type === 'function') {
    // Call component function with its props
    // This is exactly what React does internally!
    const componentFn = vnode.type as ComponentFunction
    const renderedVNode = componentFn(vnode.props)

    // Recursively create DOM from what component returned
    const dom = createDOMNode(renderedVNode)

    // Save DOM reference back to original vnode
    vnode.dom = dom as HTMLElement

    return dom
  }

  // ─────────────────────────────────────────
  // HTML element handling (same as before)
  // ─────────────────────────────────────────
  const dom = document.createElement(vnode.type as string)

  mountProps(dom, vnode.props)

  const children = vnode.props.children ?? []
  children.forEach((child) => {
    if (child === null || child === undefined || child === false) return
    const childDOM = createDOMNode(child)
    dom.appendChild(childDOM)
  })

  vnode.dom = dom

  return dom
}

// ─────────────────────────────────────────────
// render() stays the same
// ─────────────────────────────────────────────
export function render(vnode: VNode, container: HTMLElement): void {
  container.innerHTML = ''
  const dom = createDOMNode(vnode)
  container.appendChild(dom)

  console.log('✅ Mini React rendered successfully!')
  console.log('VNode tree:', vnode)
}
