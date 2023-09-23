import { AxiosError } from "axios";
import {
  useQuery,
  useMutation,
  UseMutationOptions,
  UseQueryOptions,
} from "react-query";
import parseResponseData from "@global-utils/parseResponseData";
import { apiV1 } from "@global-libs/axios";
import { Post } from "@entities/Post";
import { RawResponse } from "@entities/Response";
import { keyGetPost, keyListPosts } from "./keys";

export const useListPosts = (
  { type = `` },
  sort = ``,
  options?: UseQueryOptions<Partial<Post[]>, AxiosError, Partial<Post[]>>
) => {
  return useQuery(
    keyListPosts(type),
    () =>
      apiV1
        .get<RawResponse<Partial<Post[]>>>(
          `/admin/posts?type=${type}&sort=${sort}`
        )
        .then(parseResponseData),
    options
  );
};

export const useGetPost = (
  id,
  options?: UseQueryOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useQuery(
    keyGetPost(id),
    () =>
      apiV1
        .get<RawResponse<Partial<Post>>>(`/admin/posts/${id}`)
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useCreatePost = (
  options?: UseMutationOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useMutation<Partial<Post>, AxiosError, Partial<Post>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<Post>>>(`/admin/posts`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdatePost = (
  options?: UseMutationOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useMutation<Partial<Post>, AxiosError, Partial<Post>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<Post>>>(`/admin/posts/${data.id}`, data)
        .then(parseResponseData),
    options
  );
};

export const useDeletePost = (
  options?: UseMutationOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useMutation<Partial<Post>, AxiosError, Partial<Post>>(
    (data) =>
      apiV1
        .delete<RawResponse<Partial<Post>>>(`/admin/posts/${data.id}`)
        .then(parseResponseData),
    options
  );
};

export const usePublishPost = (
  options?: UseMutationOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useMutation<Partial<Post>, AxiosError, Partial<Post>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Post>>>(`/admin/posts/${id}/publish`)
        .then(parseResponseData),
    options
  );
};

export const useUnPublishPost = (
  options?: UseMutationOptions<Partial<Post>, AxiosError, Partial<Post>>
) => {
  return useMutation<Partial<Post>, AxiosError, Partial<Post>>(
    (id) =>
      apiV1
        .post<RawResponse<Partial<Post>>>(`/admin/posts/${id}/unpublish`)
        .then(parseResponseData),
    options
  );
};
