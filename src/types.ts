import { ChangeEvent } from "react";

export type CheckedState = boolean | "indeterminate";

export type CheckboxItem = {
  id: number;
  name: string;
  checked?: CheckedState;
  children?: CheckboxItem[];
};

export type CheckBoxProps = {
  item: CheckboxItem;
  onChange: (e: ChangeEvent<HTMLInputElement>, checkBoxId: number) => void;
  isParent?: boolean;
};
