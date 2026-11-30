import {
  ChangeEvent,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

type CheckedState = boolean | "indeterminate";

type CheckboxItem = {
  id: number;
  name: string;
  checked?: CheckedState;
  children?: CheckboxItem[];
};

type CheckBoxProps = {
  item: CheckboxItem;
  onChange: (e: ChangeEvent<HTMLInputElement>, checkBoxId: number) => void;
  isParent?: boolean;
};

export default function WrapperCheckBoxes({
  defaultCheckboxData,
}: Readonly<{
  defaultCheckboxData: ReadonlyArray<CheckboxItem>;
}>) {
  const [message, setMessage] = useState("Hello world");
  const [checkBoxState, setCheckBoxState] = useState(() =>
    defaultCheckboxData.map(normalizeCheckbox),
  );

  function deriveChecked(children: CheckboxItem[]): CheckedState {
    if (children.every((child) => child.checked === true)) return true;
    if (children.every((child) => child.checked === false)) return false;
    return "indeterminate";
  }

  function normalizeCheckbox(item: CheckboxItem): CheckboxItem {
    const children = item.children?.map(normalizeCheckbox);

    return {
      ...item,
      checked: children?.length
        ? deriveChecked(children)
        : item.checked === true,
      ...(children ? { children } : {}),
    };
  }

  function setSubtreeChecked(
    item: CheckboxItem,
    checked: boolean,
  ): CheckboxItem {
    const children = item.children?.map((child) =>
      setSubtreeChecked(child, checked),
    );

    return { ...item, checked, ...(children ? { children } : {}) };
  }

  function updateCheckboxes(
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

  const handleOnChange = (
    event: ChangeEvent<HTMLInputElement>,
    checkBoxId: number,
  ) => {
    setCheckBoxState(
      (prev) => updateCheckboxes(prev, checkBoxId, event.target.checked)[0],
    );
  };

  return (
    <div>
      <h1>{message}</h1>
      <RenderCheckBoxes data={checkBoxState} onChange={handleOnChange} />
    </div>
  );
}

const RenderCheckBoxes: React.FC<{
  data: ReadonlyArray<CheckboxItem>;
  onChange: (e: ChangeEvent<HTMLInputElement>, checkBoxId: number) => void;
}> = ({ data, onChange }) => {
  return (
    <ul>
      {data.map((item) => (
        <CheckBox item={item} key={item.id} onChange={onChange} />
      ))}
    </ul>
  );
};

const CheckBox: React.FC<CheckBoxProps> = ({ item, onChange = () => {} }) => {
  const parentRef = useRef<HTMLInputElement>(null);

  const childrenCheckboxes = item.children ?? [];

  useEffect(() => {
    if (parentRef.current && item?.children) {
      const isParentIndeterminate = item.checked === "indeterminate";
      parentRef.current.indeterminate = isParentIndeterminate ? true : false;
    }
  }, [item.checked, item.children]);

  return (
    <>
      {item?.children && (
        <>
          <CheckBoxUI
            ref={parentRef}
            item={item}
            onChange={onChange}
            isParent
          />
          <RenderCheckBoxes data={childrenCheckboxes} onChange={onChange} />
        </>
      )}
      {!item?.children && (
        <CheckBoxUI
          ref={parentRef}
          item={item}
          onChange={onChange}
          isParent={false}
        />
      )}
    </>
  );
};

const CheckBoxUI = forwardRef<HTMLInputElement, CheckBoxProps>(
  ({ item, isParent, onChange }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => {
      return inputRef.current!;
    }, []);

    return (
      <li>
        <input
          ref={inputRef}
          type="checkbox"
          id={`${item.id}`}
          name={`${item.name}`}
          onChange={(e) => onChange(e, item.id)}
          checked={item.checked === true}
        />
        <label htmlFor={`${item.id}`}>{item.name}</label>
      </li>
    );
  },
);
