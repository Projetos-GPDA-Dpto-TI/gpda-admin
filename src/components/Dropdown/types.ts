export type DropdownProps = {
  children: React.ReactNode;
  content: React.ReactNode;
  sideOffset?: number;
};

export type DropdownItemProps = {
  children: React.ReactNode;
  onClick?: () => void;
};
