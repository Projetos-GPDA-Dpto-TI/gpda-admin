export type OptionProps = {
  label: string;
  value: string;
};

export type SelectProps = {
  title: string;
  options: OptionProps[];
  isMultiple?: boolean;
};
