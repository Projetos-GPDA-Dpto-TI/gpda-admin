import { QueryKey } from "react-query";

export const keyListCourses = (): QueryKey => [`courses`];
export const keyGetCourses = (id): QueryKey => [`courses`, id];
