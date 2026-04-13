// src/data/posts.js

const posts = [
  {
    id: 1,
    title: 'Getting Started with React: Components, Props & State',
    author: 'Alex Rivera',
    date: 'March 8, 2025',
    readTime: 6,
    category: 'React Development',
    heroIcon: '⚛️',
    likes: 42,
    tags: ['React', 'JavaScript', 'Frontend'],
    excerpt:
      'An introduction to React core building blocks - components, props, and state - and how they work together to create dynamic UIs.',
    content: [
      'React has fundamentally changed the way we build user interfaces on the web. At its core, React is a JavaScript library for building component-based UIs - where each component is a self-contained, reusable piece of the interface that manages its own logic and appearance.',
      'One of React most powerful concepts is the separation between props and state. Props (short for "properties") are read-only values passed from a parent component down to a child, allowing you to customize and configure your components. State, on the other hand, is local data that a component manages internally - and when state changes, React automatically re-renders the component to reflect the new value.',
      'With the introduction of React Hooks in version 16.8, managing state and side effects in functional components became far more elegant. The useState hook lets you declare a state variable and a setter function in a single line, while useEffect handles things like fetching data, subscriptions, or updating the document title in response to state or prop changes.',
      'As you build more complex applications, you will quickly discover the importance of component composition - breaking down your UI into small, focused components and combining them like building blocks. This makes your code far easier to read, test, and maintain. Combined with a good project structure, React scales beautifully from a simple blog to full enterprise applications.',
    ],
  },
  {
    id: 2,
    title: 'Mastering CSS Grid: From Basics to Real-World Layouts',
    author: 'Jordan Lee',
    date: 'March 15, 2025',
    readTime: 8,
    category: 'CSS & Design',
    heroIcon: '🎨',
    likes: 61,
    tags: ['CSS', 'Grid', 'Layout', 'Frontend'],
    excerpt:
      'CSS Grid is a powerful layout system available in CSS. Learn how to go from simple two-column layouts to complex magazine-style pages.',
    content: [
      'CSS Grid Layout is a 2D layout system that lets you arrange content into rows and columns simultaneously. Unlike Flexbox, which works best along a single axis, Grid gives you full control over both dimensions at once - making it the ideal tool for page-level layout.',
      'Getting started is as easy as adding display: grid to a container. From there, grid-template-columns and grid-template-rows let you define the structure. You can use fixed pixel sizes, flexible fr units, or the handy repeat() and minmax() functions to create responsive tracks that adapt to the available space.',
      'Grid areas are one of the most expressive features: you can name regions of your grid and then assign elements to them using the grid-area property. This approach reads almost like a diagram of your layout, making it easy to visualize and modify the structure at a glance.',
      'When combined with CSS custom properties and media queries, Grid becomes a powerhouse for responsive design. A layout that shifts from a single column on mobile to a rich multi-column magazine grid on desktop can be achieved with surprisingly little code - no JavaScript required.',
    ],
  },
  {
    id: 3,
    title: 'Understanding Async JavaScript: Promises, async/await & Fetch',
    author: 'Sam Chen',
    date: 'March 22, 2025',
    readTime: 7,
    category: 'JavaScript',
    heroIcon: '⚡',
    likes: 38,
    tags: ['JavaScript', 'Async', 'Fetch', 'Web Dev'],
    excerpt:
      'Asynchronous programming can feel tricky at first, but once you understand promises and async/await, writing clean async code becomes second nature.',
    content: [
      'JavaScript is single-threaded, meaning one piece of code runs at a time. Yet we constantly need to wait for things like network requests, timers, file reads. Asynchronous programming is how JavaScript handles these tasks without blocking the main thread and freezing the UI.',
      'Promises were the first big step toward readable async code. A Promise represents a value that may be available now, in the future, or never. You chain .then() for success and .catch() for errors, allowing you to express a sequence of async operations in a relatively linear way.',
      'The async/await syntax, introduced in ES2017, builds directly on Promises but reads almost like synchronous code. Marking a function as async lets you use the await keyword inside it, pausing execution until a Promise resolves. Error handling drops back to familiar try/catch blocks, making the code much easier to reason about.',
      'The Fetch API pairs beautifully with async/await. A single await fetch (URL) initiates a network request, and a second await response.json() parses the body - all in just a few lines of clean, expressive code. Understanding these tools is essential for building any modern web application that communicates with a server.',
    ],
  },
];

export default posts;