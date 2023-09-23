import create, { SetState } from "zustand";
import { State } from "./types";

export const useToast = create<State>((set: SetState<State>) => {
  const setToast = (showToast: boolean) => {
    if (showToast) {
      set(() => ({
        showToast: false,
      }));
      setTimeout(() => {
        set(() => ({
          showToast,
        }));
      }, 100);
    } else {
      set(() => ({
        showToast,
      }));
    }
  };

  const setToastInfo = (info: State["info"]): void => {
    set(() => ({
      info,
    }));
  };

  return {
    showToast: false,
    info: {},
    setToast,
    setToastInfo,
  };
});
