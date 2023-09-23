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
import { keyGetCourses, keyListCourses } from "./keys";
import { CourseProps } from "./types";

export const useListCourses = (
  options?: UseQueryOptions<
    Partial<CourseProps[]>,
    AxiosError,
    Partial<CourseProps[]>
  >
) => {
  return useQuery(
    keyListCourses(),
    () =>
      apiV1
        .get<RawResponse<Partial<CourseProps[]>>>(`/admin/courses`)
        .then(parseResponseData),
    options
  );
};
export const useGetCourses = (
  id,
  options?: UseQueryOptions<
    Partial<CourseProps>,
    AxiosError,
    Partial<CourseProps>
  >
) => {
  return useQuery(
    keyGetCourses(id),
    () =>
      apiV1
        .get<RawResponse<Partial<CourseProps>>>(`/admin/courses/${id}`)
        .then(parseResponseData),
    {
      ...options,
      enabled: Boolean(id),
    }
  );
};

export const useCreateCourses = (
  options?: UseMutationOptions<
    Partial<CourseProps>,
    AxiosError,
    Partial<CourseProps>
  >
) => {
  return useMutation<Partial<CourseProps>, AxiosError, Partial<CourseProps>>(
    (data) =>
      apiV1
        .post<RawResponse<Partial<CourseProps>>>(`/admin/courses`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateCourses = (
  options?: UseMutationOptions<
    Partial<CourseProps>,
    AxiosError,
    Partial<CourseProps>
  >
) => {
  return useMutation<Partial<CourseProps>, AxiosError, Partial<CourseProps>>(
    (data) =>
      apiV1
        .put<RawResponse<Partial<CourseProps>>>(
          `/admin/courses/${data.id}`,
          data
        )
        .then(parseResponseData),
    options
  );
};

export const useDeleteCourses = (
  options?: UseMutationOptions<
    Partial<CourseProps>,
    AxiosError,
    Partial<CourseProps>
  >
) => {
  return useMutation<Partial<CourseProps>, AxiosError, Partial<CourseProps>>(
    (id) =>
      apiV1
        .delete<RawResponse<Partial<CourseProps>>>(`/admin/courses/${id}`)
        .then(parseResponseData),
    options
  );
};
