import { createElement } from './core/createElement'
import { render } from './core/render'
import { useState } from './hooks/useState'
import { Props } from './types'

// ─────────────────────────────────────────
// basic counter - simplest useState demo
// ─────────────────────────────────────────
const Counter = () => {
  const [count, setCount] = useState(0)

  return createElement(
    'div',
    {
      style: {
        padding: '24px',
        borderBottom: '1px solid #e5e7eb',
      },
    },
    createElement('h2', { style: { marginBottom: '12px' } }, 'Counter'),
    createElement(
      'p',
      { style: { fontSize: '48px', fontWeight: 'bold', color: '#2563eb' } },
      String(count)
    ),
    createElement(
      'div',
      { style: { display: 'flex', gap: '8px', marginTop: '12px' } },
      createElement(
        'button',
        {
          onClick: () => setCount(count - 1),
          style: {
            padding: '8px 20px',
            fontSize: '20px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #e5e7eb',
          },
        },
        '-'
      ),
      createElement(
        'button',
        {
          onClick: () => setCount(count + 1),
          style: {
            padding: '8px 20px',
            fontSize: '20px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #e5e7eb',
          },
        },
        '+'
      ),
      createElement(
        'button',
        {
          onClick: () => setCount(0),
          style: {
            padding: '8px 20px',
            fontSize: '14px',
            cursor: 'pointer',
            borderRadius: '4px',
            border: '1px solid #e5e7eb',
            color: '#dc2626',
          },
        },
        'reset'
      )
    )
  )
}

// ─────────────────────────────────────────
// toggle - boolean state
// ─────────────────────────────────────────
const Toggle = () => {
  const [isOn, setIsOn] = useState(false)

  return createElement(
    'div',
    { style: { padding: '24px', borderBottom: '1px solid #e5e7eb' } },
    createElement('h2', { style: { marginBottom: '12px' } }, 'Toggle'),
    createElement(
      'button',
      {
        onClick: () => setIsOn(!isOn),
        style: {
          padding: '10px 24px',
          backgroundColor: isOn ? '#16a34a' : '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          transition: 'background-color 0.2s',
        },
      },
      isOn ? 'ON' : 'OFF'
    )
  )
}

// ─────────────────────────────────────────
// input - string state
// ─────────────────────────────────────────
const NameInput = () => {
  const [name, setName] = useState('')

  return createElement(
    'div',
    { style: { padding: '24px' } },
    createElement('h2', { style: { marginBottom: '12px' } }, 'Input State'),
    createElement('input', {
      type: 'text',
      placeholder: 'Type your name...',
      onInput: (e: Event) => setName((e.target as HTMLInputElement).value),
      style: {
        padding: '8px 12px',
        fontSize: '16px',
        border: '1px solid #e5e7eb',
        borderRadius: '4px',
        marginRight: '12px',
      },
    }),
    createElement(
      'p',
      {
        style: {
          marginTop: '12px',
          fontSize: '18px',
          color: name ? '#2563eb' : '#9ca3af',
        },
      },
      name ? `Hello, ${name}!` : 'Start typing...'
    )
  )
}

// ─────────────────────────────────────────
// root app - multiple stateful components
// each has completely isolated state
// ─────────────────────────────────────────
const App = () =>
  createElement(
    'div',
    {
      style: {
        fontFamily: 'sans-serif',
        maxWidth: '480px',
        margin: '40px auto',
      },
    },
    createElement(
      'h1',
      { style: { padding: '24px', borderBottom: '1px solid #e5e7eb' } },
      'Mini React ⚛️ - useState'
    ),
    createElement(Counter, null),
    createElement(Toggle, null),
    createElement(NameInput, null)
  )

const root = document.getElementById('root')!
render(createElement(App, null), root)
