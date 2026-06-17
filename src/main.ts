import { createElement } from './core/createElement'

// Let's manually call createElement
// exactly how TypeScript will call it when we write JSX

const element = createElement(
  'div', // type
  { id: 'app' }, // props
  createElement('h1', null, 'Hello from Mini React!'),
  createElement('p', null, 'We built this ourselves')
)

// Let's see what our Virtual DOM looks like
console.log(JSON.stringify(element, null, 2))
