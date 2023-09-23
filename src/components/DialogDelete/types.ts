export type DialogDeleteProps = {
  text: string;
  item: any;
  show: boolean;
  setShow: (show: boolean) => void;
  api: any;
  message?: string;
  setLoad?: (load: boolean) => void;
  customApi?: any;
};
