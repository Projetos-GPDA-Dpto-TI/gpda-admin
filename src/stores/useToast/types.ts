export type State = {
  showToast: boolean;
  setToast: (bool: boolean) => void;
  info: ToastInfo;
  setToastInfo: (info: ToastInfo) => void;
};

type ToastInfo = {
  id?: string;
  title?: string;
  message?: string;
  positions?: "topCenter" | "topRight" | "bottomRight" | "bottomLeft";
  swipeDirection?: "left" | "right" | "up";
};
