import { QueryKey } from "react-query";

export const keyGetGroups = (id): QueryKey => [`groups`, id];
export const keyGetGroupItems = (id): QueryKey => [`groupItems`, id];
