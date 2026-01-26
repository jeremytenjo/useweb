# useKeyPress

A React hook for detecting keyboard key presses and key combinations.

## Overview

`useKeyPress` listens for keyboard events and triggers a callback when specific keys or key combinations are pressed. It uses the `event.key` property to identify keys, supporting both single key presses and key combinations.

## Installation

```bash
npm install @useweb/use-key-press
```

## API

### Parameters

- **keys** (string): Space-separated list of keys to listen for. Use `event.key` values (e.g., `'a'`, `'Enter'`, `'shift a'`)
- **onPress** (function): Callback function to execute when the key combination is pressed

### Returns

`void`

## Usage

### Single Key Press

Listen for a single key:

```typescript
import useKeyPress from '@useweb/use-key-press'

function MyComponent() {
  const handleKeyPress = () => {
    console.log('Key pressed!')
  }

  useKeyPress('a', handleKeyPress)

  return <div>Press 'a' to trigger the callback</div>
}
```

### Key Combinations

Listen for key combinations like modifier keys + letter:

```typescript
import useKeyPress from '@useweb/use-key-press'

function MyComponent() {
  const handleKeyPress = () => {
    console.log('Shift + A pressed!')
  }

  useKeyPress('shift a', handleKeyPress)

  return <div>Press 'Shift + A' to trigger the callback</div>
}
```

## Key Reference

Find key codes at [keycode.info](https://keycode.info/)

Common key values:

- Letters: `'a'`, `'b'`, `'c'`, etc.
- Modifiers: `'shift'`, `'control'`, `'alt'`, `'meta'`
- Special keys: `'Enter'`, `'Escape'`, `'Tab'`, `'Backspace'`, `'ArrowUp'`, `'ArrowDown'`, `' '` (space)

## Important Notes

### State Updates

⚠️ **WARNING**: If your `onPress` callback updates React state, you must track that state in both `useRef` and `useState` to keep it up to date. The event listener may not have access to the latest state without this approach.

Example with state management:

```typescript
function MyComponent() {
  const [count, setCount] = useState(0)
  const countRef = useRef(count)

  useEffect(() => {
    countRef.current = count
  }, [count])

  const handleKeyPress = () => {
    const newCount = countRef.current + 1
    setCount(newCount)
  }

  useKeyPress('a', handleKeyPress)

  return <div>Count: {count}</div>
}
```

See the `Carousel` component for a complete working example.

## Browser Compatibility

Works in all modern browsers that support:

- `window.addEventListener` for keyboard events
- `event.key` property

## Notes

- Key names are case-insensitive (internally converted to lowercase)
- The hook attaches event listeners to `window`
- Listeners are automatically cleaned up on component unmount
