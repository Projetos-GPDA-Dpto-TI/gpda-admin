import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./styles";
import { DropdownItemProps, DropdownProps } from "./types";

export const Dropdown = ({
  children,
  content,
  sideOffset = 0,
}: DropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>{children}</DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={sideOffset}>
        {content}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const DropdownItem = ({ children, onClick }: DropdownItemProps) => {
  return <DropdownMenuItem onClick={onClick}>{children}</DropdownMenuItem>;
};

export const DropdownSeparator = () => {
  return <DropdownMenuSeparator />;
};
