import { QueryKey } from "react-query";

export const keyListCategories = (type): QueryKey => [`categories`, type];
export const keyGetCategories = (id): QueryKey => [`categories`, id];
