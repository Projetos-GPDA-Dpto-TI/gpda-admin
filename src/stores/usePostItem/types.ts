import { Post } from "@entities/Post";

export type State = {
  show: boolean;
  post: Post | null;
  setPostItem: (post: Post) => void;
  setShowPostItem: (show: boolean) => void;
};
