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
import { keyGetGroups, keyGetGroupItems } from "./keys";
import { CourseItem, GroupProps } from "./types";

export const useGetGroups = (
  id,
  options?: UseQueryOptions<
    Partial<GroupProps[]>,
    AxiosError,
    Partial<GroupProps[]>
  >
) => {
  return useQuery(
    keyGetGroups(id),
    () =>
      apiV1
        .get<RawResponse<Partial<GroupProps[]>>>(
          `/admin/courses/${id}/course_groups`
        )
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useGetGroupItems = (
  id,
  options?: UseQueryOptions<
    Partial<CourseItem>,
    AxiosError,
    Partial<CourseItem>
  >
) => {
  return useQuery(
    keyGetGroupItems(id),
    () =>
      apiV1
        .get<RawResponse<Partial<CourseItem>>>(
          `/admin/course_groups/${id}/course_items`
        )
        .then(parseResponseData),
    {
      ...options,
      enabled: !!id,
    }
  );
};

export const useCreateGroup = (
  options?: UseMutationOptions<
    Partial<GroupProps>,
    AxiosError,
    Partial<GroupProps>
  >
) => {
  return useMutation<Partial<GroupProps>, AxiosError, Partial<GroupProps>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<GroupProps>>>(`/admin/course_groups`, data)
        .then(parseResponseData),
    options
  );
};

export const useCreateGroupItem = (
  options?: UseMutationOptions<
    Partial<CourseItem>,
    AxiosError,
    Partial<CourseItem>
  >
) => {
  return useMutation<Partial<CourseItem>, AxiosError, Partial<CourseItem>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<CourseItem>>>(`/admin/course_items`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateGroup = (
  options?: UseMutationOptions<
    Partial<GroupProps>,
    AxiosError,
    Partial<GroupProps>
  >
) => {
  return useMutation<Partial<GroupProps>, AxiosError, Partial<GroupProps>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<GroupProps>>>(
          `/admin/course_groups/${data.id}`,
          data
        )
        .then(parseResponseData),
    options
  );
};

export const useUpdateGroupItem = (
  options?: UseMutationOptions<
    Partial<CourseItem>,
    AxiosError,
    Partial<CourseItem>
  >
) => {
  return useMutation<Partial<CourseItem>, AxiosError, Partial<CourseItem>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<CourseItem>>>(
          `/admin/course_items/${data.id}`,
          data
        )
        .then(parseResponseData),
    options
  );
};

export const useDeleteGroup = (
  options?: UseMutationOptions<
    Partial<GroupProps>,
    AxiosError,
    Partial<GroupProps>
  >
) => {
  return useMutation<Partial<GroupProps>, AxiosError, Partial<GroupProps>>(
    (id) =>
      apiV1
        .delete<RawResponse<Partial<GroupProps>>>(`/admin/course_groups/${id}`)
        .then(parseResponseData),
    options
  );
};

export const useDeleteGroupItem = (
  options?: UseMutationOptions<
    Partial<CourseItem>,
    AxiosError,
    Partial<CourseItem>
  >
) => {
  return useMutation<Partial<CourseItem>, AxiosError, Partial<CourseItem>>(
    (id) =>
      apiV1
        .delete<RawResponse<Partial<CourseItem>>>(`/admin/course_items/${id}`)
        .then(parseResponseData),
    options
  );
};
