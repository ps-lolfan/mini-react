import { VNode, VNodeChild, Props, ComponentFunction } from '../types'
import { resetCursor, setRootContext } from '../hooks/useState'

function mountProps(dom: HTMLElement, props: Props): void {
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'children') return

    if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase()
      dom.addEventListener(eventName, value as EventListener)
      return
    }

    if (key === 'className') {
      dom.setAttribute('class', value as string)
      return
    }

    if (key === 'htmlFor') {
      dom.setAttribute('for', value as string)
      return
    }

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

export function createDOMNode(vnode: VNodeChild): HTMLElement | Text {
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode))
  }

  if (!vnode || typeof vnode !== 'object') {
    return document.createTextNode('')
  }

  if (typeof vnode.type === 'function') {
    const componentFn = vnode.type as ComponentFunction
    const renderedVNode = componentFn(vnode.props)
    const dom = createDOMNode(renderedVNode)
    vnode.dom = dom as HTMLElement
    return dom
  }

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

export function render(vnode: VNode, container: HTMLElement): void {
  // save context so useState can trigger re-renders
  setRootContext(vnode, container)

  // reset cursor before every render pass
  // ensures hooks read from correct index
  resetCursor()

  container.innerHTML = ''
  const dom = createDOMNode(vnode)
  container.appendChild(dom)
}
