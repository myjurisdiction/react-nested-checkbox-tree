import { CheckboxItem, CheckedState } from "./types";

export function deriveChecked(children: CheckboxItem[]): CheckedState {
  if (children.every((child) => child.checked === true)) return true;
  if (children.every((child) => child.checked === false)) return false;
  return "indeterminate";
}

export function normalizeCheckbox(item: CheckboxItem): CheckboxItem {
  const children = item.children?.map(normalizeCheckbox);

  return {
    ...item,
    checked: children?.length ? deriveChecked(children) : item.checked === true,
    ...(children ? { children } : {}),
  };
}

export function setSubtreeChecked(
  item: CheckboxItem,
  checked: boolean,
): CheckboxItem {
  const children = item.children?.map((child) =>
    setSubtreeChecked(child, checked),
  );

  return { ...item, checked, ...(children ? { children } : {}) };
}

export function updateCheckboxes(
  items: CheckboxItem[],
  targetId: number,
  checked: boolean,
): [CheckboxItem[], boolean] {
  let found = false;

  const updated = items.map((item) => {
    if (item.id === targetId) {
      found = true;
      return setSubtreeChecked(item, checked);
    }

    if (!item.children?.length) return item;

    const [children, childFound] = updateCheckboxes(
      item.children,
      targetId,
      checked,
    );

    if (!childFound) return item;

    found = true;
    return { ...item, children, checked: deriveChecked(children) };
  });

  return found ? [updated, true] : [items, false];
}
