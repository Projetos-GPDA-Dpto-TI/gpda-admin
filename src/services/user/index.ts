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
import { User } from "@entities/User";
import { keyListUsers } from "./keys";
import {
  UsernameUpdateProps,
  EmailUpdateProps,
  PasswordUpdateProps,
} from "./types";

export const useUpdateUsername = (
  options?: UseMutationOptions<
    UsernameUpdateProps,
    AxiosError,
    UsernameUpdateProps
  >
) => {
  return useMutation<UsernameUpdateProps, AxiosError, UsernameUpdateProps>(
    (data) =>
      apiV1
        .put<RawResponse<UsernameUpdateProps>>(`/api/users/username`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdateEmail = (
  options?: UseMutationOptions<EmailUpdateProps, AxiosError, EmailUpdateProps>
) => {
  return useMutation<EmailUpdateProps, AxiosError, EmailUpdateProps>(
    (data) =>
      apiV1
        .put<RawResponse<EmailUpdateProps>>(`/api/users/email`, data)
        .then(parseResponseData),
    options
  );
};

export const useUpdatePassword = (
  options?: UseMutationOptions<
    PasswordUpdateProps,
    AxiosError,
    PasswordUpdateProps
  >
) => {
  return useMutation<PasswordUpdateProps, AxiosError, PasswordUpdateProps>(
    (data) =>
      apiV1
        .put<RawResponse<PasswordUpdateProps>>(`/api/users/password`, data)
        .then(parseResponseData),
    options
  );
};

export const useListUsers = (
  options?: UseQueryOptions<Partial<User[]>, AxiosError, Partial<User[]>>
) => {
  return useQuery(
    keyListUsers(),
    () =>
      apiV1
        .get<RawResponse<Partial<User[]>>>(`/admin/users`)
        .then(parseResponseData),
    options
  );
};
