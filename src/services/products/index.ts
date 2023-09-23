import { AxiosError } from "axios";
import {
  useQuery,
  useMutation,
  UseMutationOptions,
  UseQueryOptions,
} from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { Product } from "@entities/Product";
import { RawResponse } from "@entities/Response";
import { CourseProps } from "@services/courses/types";
import { keyGetProduct, keyListProducts, keyListProductsCourses } from "./keys";

export const useListProducts = (
  options?: UseQueryOptions<Partial<Product[]>, AxiosError, Partial<Product[]>>
) => {
  return useQuery(
    keyListProducts(),
    () =>
      apiV1
        .get<RawResponse<Partial<Product[]>>>(`/admin/products`)
        .then(parseResponseData),
    options
  );
};

export const useGetProduct = (
  id,
  options?: UseQueryOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useQuery(
    keyGetProduct(id),
    () =>
      apiV1
        .get<RawResponse<Partial<Product>>>(`/admin/products/${id}`)
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useCreateProduct = (
  options?: UseMutationOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useMutation<Partial<Product>, AxiosError, Partial<Product>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<Product>>>(`/admin/products`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateProduct = (
  options?: UseMutationOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useMutation<Partial<Product>, AxiosError, Partial<Product>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<Product>>>(`/admin/products/${data.id}`, data)
        .then(parseResponseData),
    options
  );
};

export const useDeleteProduct = (
  options?: UseMutationOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useMutation<Partial<Product>, AxiosError, Partial<Product>>(
    (data) =>
      apiV1
        .delete<RawResponse<Partial<Product>>>(`/admin/products/${data.id}`)
        .then(parseResponseData),
    options
  );
};

export const usePublishProduct = (
  options?: UseMutationOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useMutation<Partial<Product>, AxiosError, Partial<Product>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Product>>>(`/admin/products/${id}/publish`)
        .then(parseResponseData),
    options
  );
};

export const useUnPublishProduct = (
  options?: UseMutationOptions<Partial<Product>, AxiosError, Partial<Product>>
) => {
  return useMutation<Partial<Product>, AxiosError, Partial<Product>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Product>>>(`/admin/products/${id}/unpublish`)
        .then(parseResponseData),
    options
  );
};

export const useListProductCourses = (
  id,
  options?: UseQueryOptions<
    Partial<CourseProps[]>,
    AxiosError,
    Partial<CourseProps[]>
  >
) => {
  return useQuery(
    keyListProductsCourses(id),
    () =>
      apiV1
        .get<RawResponse<Partial<CourseProps[]>>>(
          `/admin/products/${id}/courses`
        )
        .then(parseResponseData),
    options
  );
};
