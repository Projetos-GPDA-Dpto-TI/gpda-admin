import { QueryKey } from "react-query";

export const keyListPosts = (type = ``): QueryKey => [`posts`, type];
export const keyGetPost = (id): QueryKey => [`posts`, id];
