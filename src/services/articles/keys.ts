import { QueryKey } from "react-query";

export const keyListArticles = (section = ``): QueryKey => [
  `articles`,
  section,
];
export const keyGetArticle = (id): QueryKey => [`articles`, id];
