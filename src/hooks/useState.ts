import { VNode } from '../types'

// state lives outside components entirely
// plain array indexed by hook call order
// this is why hook order must never change between renders
let stateStore: unknown[] = []
let cursor = 0

// root vnode and container saved here
// needed to re-render from root on every setState call
let rootVNode: VNode | null = null
let rootContainer: HTMLElement | null = null

// called by render() before each render pass
// resets cursor so hooks read from index 0 again
export function resetCursor(): void {
  cursor = 0
}

// render() calls this once so useState knows where to re-render
export function setRootContext(vnode: VNode, container: HTMLElement): void {
  rootVNode = vnode
  rootContainer = container
}

export function useState<T>(initialValue: T): [T, (newValue: T) => void] {
  const index = cursor
  cursor++

  // first render: slot is empty, initialize with default
  if (stateStore[index] === undefined) {
    stateStore[index] = initialValue
  }

  const currentValue = stateStore[index] as T

  const setState = (newValue: T): void => {
    // bail out if value hasn't changed (same as React)
    if (Object.is(stateStore[index], newValue)) return

    stateStore[index] = newValue

    // trigger full re-render from root
    // diffing will make sure only changed nodes update
    if (rootVNode && rootContainer) {
      rerender()
    }
  }

  return [currentValue, setState]
}

// separated so it can be called cleanly after state update
function rerender(): void {
  if (!rootVNode || !rootContainer) return

  // lazy import avoids circular dependency
  // render imports useState, useState imports render
  // dynamic import breaks the cycle
  import('../core/render').then(({ render }) => {
    resetCursor()
    render(rootVNode!, rootContainer!)
  })
}
