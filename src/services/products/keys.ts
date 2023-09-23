import { QueryKey } from "react-query";

export const keyListProducts = (): QueryKey => [`products`];
export const keyGetProduct = (id): QueryKey => [`products`, id];
export const keyListProductsCourses = (id): QueryKey => [
  `products`,
  id,
  `courses`,
];
