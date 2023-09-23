import { Post } from "@entities/Post";

export type State = {
  show: boolean;
  post: Partial<Post>;
  setPostItem: (post: Partial<Post>) => void;
  setShowPostItem: (show: boolean) => void;
};
