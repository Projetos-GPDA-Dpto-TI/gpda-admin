import { AxiosError } from "axios";
import {
  useQuery,
  useMutation,
  UseMutationOptions,
  UseQueryOptions,
} from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { Article } from "@entities/Article";
import { RawResponse } from "@entities/Response";
import { keyListArticles, keyGetArticle } from "./keys";

export const useListArticles = (
  { section = `` },
  sort = ``,
  options?: UseQueryOptions<Partial<Article[]>, AxiosError, Partial<Article[]>>
) => {
  return useQuery(
    keyListArticles(section),
    () =>
      apiV1
        .get<RawResponse<Partial<Article[]>>>(
          `/admin/articles?section=${section}&sort=${sort}`
        )
        .then(parseResponseData),
    options
  );
};

export const useGetArticle = (
  id,
  options?: UseQueryOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useQuery(
    keyGetArticle(id),
    () =>
      apiV1
        .get<RawResponse<Partial<Article>>>(`/admin/articles/${id}`)
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useCreateArticle = (
  options?: UseMutationOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useMutation<Partial<Article>, AxiosError, Partial<Article>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<Article>>>(`/admin/articles`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateArticle = (
  options?: UseMutationOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useMutation<Partial<Article>, AxiosError, Partial<Article>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<Article>>>(`/admin/articles/${data.id}`, data)
        .then(parseResponseData),
    options
  );
};

export const useDeleteArticle = (
  options?: UseMutationOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useMutation<Partial<Article>, AxiosError, Partial<Article>>(
    (data) =>
      apiV1
        .delete<RawResponse<Partial<Article>>>(`/admin/articles/${data.id}`)
        .then(parseResponseData),
    options
  );
};

export const usePublishArticle = (
  options?: UseMutationOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useMutation<Partial<Article>, AxiosError, Partial<Article>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Article>>>(`/admin/articles/${id}/publish`)
        .then(parseResponseData),
    options
  );
};

export const useUnPublishArticle = (
  options?: UseMutationOptions<Partial<Article>, AxiosError, Partial<Article>>
) => {
  return useMutation<Partial<Article>, AxiosError, Partial<Article>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Article>>>(`/admin/articles/${id}/unpublish`)
        .then(parseResponseData),
    options
  );
};
