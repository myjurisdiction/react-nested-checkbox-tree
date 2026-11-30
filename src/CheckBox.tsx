import { useState } from "react";
import { CheckboxItem } from "./types";
import Checkboxes from "./CheckBoxes";

export const CheckBox: React.FC<{ item: CheckboxItem }> = ({ item }) => {
  const [itemState, setItemState] = useState(item.checked);

  const isParent = item?.children != null;
  const childrenCheckboxes = item.children ?? [];

  return (
    <>
      {!isParent && (
        <li>
          <input type="checkbox" id={`${item.id}`} name={`${item.name}`} />
          <label htmlFor={`${item.id}`}>{item.name}</label>
        </li>
      )}

      {isParent && <Checkboxes defaultCheckboxData={childrenCheckboxes} />}
    </>
  );
};
