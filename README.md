# React Nested Checkbox Tree

A reusable hierarchical checkbox component built with **React and TypeScript**, inspired by the [GreatFrontend](https://www.greatfrontend.com/) coding challenge.

The component renders nested checkboxes in a tree structure and manages selection states across parent-child relationships.

## Features

- **Hierarchical Rendering:** Recursively renders nested checkboxes with multiple levels of depth.
- **Parent-Child Synchronization:** Selecting or deselecting a parent updates all its descendants.
- **Automatic Parent Updates:** Parent selection states are recalculated when child selections change.
- **Indeterminate State:** Supports partially selected parent checkboxes when only some descendants are selected.
- **Recursive State Management:** Handles nested checkbox structures without hardcoding hierarchy levels.
- **TypeScript Support:** Uses strongly typed interfaces for checkbox data and component props.
- **Reusable Components:** Separates checkbox rendering and state management logic.

## Tech Stack

- React
- TypeScript
- JavaScript (ES6+)
- HTML5 & CSS3

## Example Data Structure

```ts
type CheckboxItem = {
  id: number;
  name: string;
  checked: boolean;
  children?: CheckboxItem[];
};

const checkboxData: CheckboxItem[] = [
  {
    id: 1,
    name: "Frontend",
    checked: false,
    children: [
      { id: 2, name: "React", checked: false },
      { id: 3, name: "TypeScript", checked: false },
    ],
  },
  {
    id: 4,
    name: "Backend",
    checked: false,
    children: [
      { id: 5, name: "Node.js", checked: false },
      { id: 6, name: "PostgreSQL", checked: false },
    ],
  },
];
```

## Checkbox Selection Behavior

### 1. Selecting a Parent

When a parent checkbox is selected, all its nested children are automatically selected.

### 2. Deselecting a Parent

When a parent checkbox is deselected, all its descendants are deselected.

### 3. Selecting Individual Children

A parent becomes fully checked when all its children are selected.

### 4. Partial Selection

When only some children are selected, the parent displays an indeterminate state.

### 5. Recursive Updates

Selection changes propagate through the checkbox hierarchy, supporting multiple levels of nested items.

## Key Concepts Practiced

- Recursive React components
- Tree data structures and traversal
- Controlled checkbox inputs
- State immutability
- Parent-child state synchronization
- React hooks (`useState`, `useRef`)
- DOM manipulation using checkbox refs
- TypeScript component typing

## Learning Outcomes

This challenge demonstrates how to build interactive UI components around hierarchical data structures while keeping selection states consistent.

It reinforces important frontend engineering concepts such as recursion, state management, component composition, and handling complex user interactions.

## Challenge Reference

Inspired by the **Nested Checkboxes** problem on [GreatFrontend](https://www.greatfrontend.com/).

## License

MIT
