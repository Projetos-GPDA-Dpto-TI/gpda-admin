export type ModalProps = {
  children?: React.ReactNode;
  isOpen: boolean;
  title?: string | React.ReactNode;
  size?: `sm` | `md` | `lg` | `xl`;
  onClose: () => void;
};
