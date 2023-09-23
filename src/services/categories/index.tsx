import { AxiosError } from "axios";
import {
  useMutation,
  UseMutationOptions,
  useQuery,
  UseQueryOptions,
} from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { RawResponse } from "@entities/Response";
import { keyGetCategories, keyListCategories } from "./keys";
import { Category } from "./types";

export const useListCategories = (
  type,
  options?: UseQueryOptions<
    Partial<Category[]>,
    AxiosError,
    Partial<Category[]>
  >
) => {
  return useQuery(
    keyListCategories(type),
    () =>
      apiV1
        .get<RawResponse<Partial<Category[]>>>(`/admin/categories?type=${type}`)
        .then(parseResponseData),
    options
  );
};
export const useGetCategories = (
  id,
  options?: UseQueryOptions<Partial<Category>, AxiosError, Partial<Category>>
) => {
  return useQuery(
    keyGetCategories(id),
    () =>
      apiV1
        .get<RawResponse<Partial<Category>>>(`/admin/categories/${id}`)
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useCreateCategories = (
  options?: UseMutationOptions<Partial<Category>, AxiosError, Partial<Category>>
) => {
  return useMutation<Partial<Category>, AxiosError, Partial<Category>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<Category>>>(`/admin/categories`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateCategories = (
  options?: UseMutationOptions<Partial<Category>, AxiosError, Partial<Category>>
) => {
  return useMutation<Partial<Category>, AxiosError, Partial<Category>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<Category>>>(
          `/admin/categories/${data.id}`,
          data
        )
        .then(parseResponseData),
    options
  );
};

export const useDeleteCategories = (
  options?: UseMutationOptions<Partial<Category>, AxiosError, Partial<Category>>
) => {
  return useMutation<Partial<Category>, AxiosError, Partial<Category>>(
    (id) =>
      apiV1
        .delete<RawResponse<Partial<Category>>>(`/admin/categories/${id}`)
        .then(parseResponseData),
    options
  );
};
