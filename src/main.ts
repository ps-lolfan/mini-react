import { createElement } from './core/createElement'
import { render } from './core/render'

// Build our Virtual DOM tree
const app = createElement(
  'div',
  { className: 'app', id: 'main' },

  // Header
  createElement('h1', { style: { color: '#2563eb' } }, 'Mini React ⚛️'),

  // Paragraph
  createElement(
    'p',
    { style: { fontSize: '18px' } },
    'Built from scratch - no React, no magic!'
  ),

  // Button with click event
  createElement(
    'button',
    {
      className: 'btn',
      onClick: () => alert('onClick works! 🎉'),
      style: {
        padding: '8px 16px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      },
    },
    'Click me!'
  ),

  // Nested structure
  createElement(
    'ul',
    null,
    createElement('li', null, '✅ createElement works'),
    createElement('li', null, '✅ render works'),
    createElement('li', null, '⏳ diffing coming next...')
  )
)

// Render to real DOM - just like ReactDOM.render()
const root = document.getElementById('root')!
render(app, root)
