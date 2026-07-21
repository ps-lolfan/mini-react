import { createElement } from './core/createElement'
import { render } from './core/render'
import { Props } from './types'

// ─────────────────────────────────────────────
// Functional Components!
// Just functions that take props and return VNodes
// Exactly like React components
// ─────────────────────────────────────────────

// Simple component - no props
const Header = () =>
  createElement(
    'header',
    { style: { borderBottom: '2px solid #2563eb', paddingBottom: '16px' } },
    createElement('h1', { style: { color: '#2563eb' } }, 'Mini React ⚛️'),
    createElement('p', null, 'Built from scratch - Day 3')
  )

// Component with props
// Notice: props.children, props.color etc
const Button = (props: Props) =>
  createElement(
    'button',
    {
      onClick: props.onClick,
      style: {
        padding: '8px 16px',
        backgroundColor: (props.color as string) ?? '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginRight: '8px',
      },
    },
    // props.children works just like React!
    ...(props.children ?? [])
  )

// Component with props - list item
const ListItem = (props: Props) =>
  createElement('li', { style: { marginBottom: '8px' } }, props.label as string)

// Component that uses other components
// This is COMPOSITION - components inside components
const FeatureList = () =>
  createElement(
    'ul',
    { style: { marginTop: '16px' } },
    createElement(ListItem, { label: '✅ createElement works' }),
    createElement(ListItem, { label: '✅ render works' }),
    createElement(ListItem, { label: '✅ functional components work' }),
    createElement(ListItem, { label: '⏳ useState coming next...' })
  )

// Root App component - composes everything together
const App = () =>
  createElement(
    'div',
    { className: 'app', style: { fontFamily: 'sans-serif', padding: '24px' } },

    // Using Header component
    createElement(Header, null),

    // Using Button component with props
    createElement(
      'div',
      { style: { marginTop: '24px' } },
      createElement(
        Button,
        { color: '#2563eb', onClick: () => alert('Primary clicked! 🎉') },
        'Primary Button'
      ),
      createElement(
        Button,
        { color: '#16a34a', onClick: () => alert('Success clicked! 🎉') },
        'Success Button'
      ),
      createElement(
        Button,
        { color: '#dc2626', onClick: () => alert('Danger clicked! 🎉') },
        'Danger Button'
      )
    ),

    // Using FeatureList component
    createElement(FeatureList, null)
  )

// Render root App component
// Notice: we pass App component itself, not App()
// Our render() will CALL it internally
const root = document.getElementById('root')!
render(createElement(App, null), root)
