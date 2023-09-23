import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";

import {
  IconButton,
  StyledContent,
  StyledOverlay,
  StyledTitle,
  Content,
} from "./styles";
import { ModalProps } from "./types";

const Modal = ({
  children,
  isOpen,
  title,
  size = `md`,
  onClose,
}: ModalProps) => {
  return (
    <Dialog.Root open={isOpen}>
      <Dialog.Portal>
        {/* overlay */}
        <StyledOverlay onClick={onClose} />

        {/* content */}
        <StyledContent size={size}>
          <div className="flex items-center justify-between">
            <StyledTitle>{title ?? ``}</StyledTitle>
            <IconButton onClick={onClose}>
              <Cross2Icon width={20} height={20} />
            </IconButton>
          </div>
          <Content>{children}</Content>
        </StyledContent>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Modal;
