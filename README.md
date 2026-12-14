# [mav-expandable](https://www.npmjs.com/package/mav-expandable)

a lightweight, composable expandable/collapsible component for react

## installation

```bash
npm install mav-expandable
```

**peer dependencies** — make sure react 19 is installed in your project

```bash
npm install react react-dom
```

install from gh instead of npm

```bash
npm install github:xmavv/expandable
```

## requirements

- React 19+
- [Tailwind CSS](https://tailwindcss.com/)

## usage

### basic example

wrap your content in `Expandable`, use `Expandable.Content` to define what stays visible, and `expand` prop to define what appears when expanded, additionally add `Expandable.Chevron` as the toggle

```tsx
import { Expandable } from "mav-expandable";

function App() {
  return (
    <Expandable>
      <Expandable.Content expand={<p>this content is shown when expanded</p>}>
        <div className="flex items-center gap-2">
          <Expandable.Chevron />
          <span>click the chevron to expand</span>
        </div>
      </Expandable.Content>
    </Expandable>
  );
}
```

### start expanded

pass `expanded` prop to open the section by default:

```tsx
<Expandable expanded>
  <Expandable.Content expand={<p>already visible on mount</p>}>
    <Expandable.Chevron />
    <span>Section title</span>
  </Expandable.Content>
</Expandable>
```

### custom toggle with `useExpandable`

you are not limited to `Expandable.Chevron`

use the `useExpandable` hook inside any child component rendered within `Expandable` to build your own toggle

```tsx
import { Expandable, useExpandable } from "mav-expandable";

function CustomToggle() {
  const { isExpanded, onExpand } = useExpandable();

  return (
    <button onClick={() => onExpand((open) => !open)}>
      {isExpanded ? "Collapse" : "Expand"}
    </button>
  );
}

function App() {
  return (
    <Expandable>
      <Expandable.Content expand={<p>extra details go here</p>}>
        <CustomToggle />
        <h3>my section</h3>
      </Expandable.Content>
    </Expandable>
  );
}
```

`useExpandable` must be called within an `Expandable` provider , calling it elsewhere throws an error

what is more as said before, you must use this hook inside a child component of `Expandable` caller 

## API

### `<Expandable>`

root provider that holds expand/collapse state

| prop       | type        | default | description            |
|------------|-------------|---------|------------------------|
| `children` | `ReactNode` | —       | child components       |
| `expanded` | `boolean`   | `false` | initial expanded state |

### `<Expandable.Content>`

renders always-visible `children`, and `expand` component when expanded

| prop          | type           | default | description                                 |
|---------------|----------------|---------|---------------------------------------------|
| `children`    | `ReactNode`    | —       | content shown whether expanded or collapsed |
| `expand`      | `ReactElement` | —       | content rendered only when expanded         |
| `...rest`     | `div` props    | —       | spread onto the wrapper `<div>`             |

### `<Expandable.Chevron>`

built-in toggle button with Lucide chevron icons (`ChevronRight` / `ChevronDown`).

### `useExpandable()`

returns:

| prop         | type                                | description                              |
|--------------|-------------------------------------|------------------------------------------|
| `isExpanded` | `boolean`                           | current expanded state                   |
| `onExpand`   | `Dispatch<SetStateAction<boolean>>` | setter to expand or collapse the section |

## roadmap

planned improvements:

- **chevron animation** — smooth rotation/transition on the chevron toggle

## license

Apache-2.0
