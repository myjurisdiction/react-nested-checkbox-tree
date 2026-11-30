import {
  ChangeEvent,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { CheckboxItem, CheckBoxProps } from "./types";
import { normalizeCheckbox, updateCheckboxes } from "./utils";

export default function WrapperCheckBoxes({
  defaultCheckboxData,
}: Readonly<{
  defaultCheckboxData: ReadonlyArray<CheckboxItem>;
}>) {
  const [message, setMessage] = useState("Hello world");
  const [checkBoxState, setCheckBoxState] = useState(() =>
    defaultCheckboxData.map(normalizeCheckbox),
  );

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
