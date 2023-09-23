import create, { SetState } from "zustand";
import { Post } from "@entities/Post";

import { State } from "./types";

export const usePostItem = create<State>((set: SetState<State>) => {
  const setPostItem = (post: Post) => {
    set(() => ({
      post,
    }));
  };

  const setShowPostItem = (show: boolean) => {
    set(() => ({
      show,
    }));
  };

  return {
    show: false,
    post: null,
    setPostItem,
    setShowPostItem,
  };
});
